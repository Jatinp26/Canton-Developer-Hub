// The most recent developer event that has already happened (from the Dev-events feed),
// enriched with details from its Luma page: cover image, description, venue, hosts.
const FEED = "https://raw.githubusercontent.com/canton-network-devs/Dev-events/refs/heads/main/events.json";
const LUMA_HOSTS = /^(www\.)?(luma\.com|lu\.ma)$/i;

function parseLoose(text) {
  try { return JSON.parse(text); }
  catch (e) { return JSON.parse(text.replace(/,\s*([\]}])/g, "$1")); } // tolerate trailing commas
}
function decode(s) {
  return String(s || "")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").trim();
}
function meta(html, prop) {
  const a = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']*)["']`, "i"));
  const b = html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${prop}["']`, "i"));
  return decode((a || b || [])[1]);
}
function jsonLdEvent(html) {
  const blocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, raw] of blocks) {
    try {
      const data = JSON.parse(raw);
      const list = Array.isArray(data) ? data : data["@graph"] || [data];
      const ev = list.find(x => x && /Event$/.test(String(x["@type"])));
      if (ev) return ev;
    } catch (e) {}
  }
  return null;
}
function firstImage(img) {
  if (!img) return "";
  if (Array.isArray(img)) return firstImage(img[0]);
  return typeof img === "string" ? img : img.url || "";
}
async function fromLuma(link) {
  let u;
  try { u = new URL(link); } catch (e) { return {}; }
  if (!LUMA_HOSTS.test(u.hostname)) return {};
  const r = await fetch(u.href, { headers: { "User-Agent": "Mozilla/5.0 (compatible; CantonDevHub/1.0)", "Accept": "text/html" } });
  if (!r.ok) throw new Error(`Luma HTTP ${r.status}`);
  const html = await r.text();
  const ld = jsonLdEvent(html) || {};
  const loc = ld.location || {};
  const addr = loc.address || {};
  const place = [loc.name, typeof addr === "string" ? addr : [addr.addressLocality, addr.addressCountry && (addr.addressCountry.name || addr.addressCountry)].filter(Boolean).join(", ")]
    .filter(Boolean).join(", ");
  const organizers = [].concat(ld.organizer || []).map(o => o && o.name).filter(Boolean);
  const guests = (html.match(/"guest_count"\s*:\s*(\d+)/) || [])[1];
  return {
    title: decode(ld.name) || meta(html, "og:title"),
    description: decode(ld.description) || meta(html, "og:description") || meta(html, "description"),
    image: firstImage(ld.image) || meta(html, "og:image"),
    start: ld.startDate || "",
    end: ld.endDate || "",
    location: place,
    hosts: organizers.slice(0, 4),
    guests: guests ? Number(guests) : null,
  };
}

export default async function handler(req, res) {
  let events;
  try {
    const r = await fetch(FEED + "?t=" + Date.now());
    if (!r.ok) throw new Error(`feed HTTP ${r.status}`);
    events = (parseLoose(await r.text()).events || []).filter(e => e && e.title && e.start);
  } catch (e) {
    console.error(`[event] feed: ${e.message}`);
    return res.status(502).json({ error: "Could not load events", event: null });
  }
  const now = Date.now();
  const past = events.filter(e => new Date(e.start) <= now).sort((a, b) => new Date(b.start) - new Date(a.start));
  const upcoming = events.filter(e => new Date(e.start) > now).sort((a, b) => new Date(a.start) - new Date(b.start));
  const pick = past[0] || upcoming[0];
  if (!pick) return res.status(200).json({ event: null });

  let luma = {};
  try { luma = await fromLuma(pick.link); }
  catch (e) { console.warn(`[event] luma: ${e.message}`); }

  const event = {
    title: pick.title || luma.title,
    start: pick.start || luma.start,
    end: pick.end || luma.end || "",
    timezone: pick.timezone || "",
    location: pick.location || luma.location || (pick.format === "virtual" ? "Online" : ""),
    type: pick.type || "",
    organizer: pick.organizer || "",
    link: pick.link || "",
    description: luma.description || pick.description || "",
    image: luma.image || pick.image || "",
    hosts: luma.hosts || [],
    guests: luma.guests ?? null,
    past: new Date(pick.start) <= now,
  };
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  return res.status(200).json({ event });
}