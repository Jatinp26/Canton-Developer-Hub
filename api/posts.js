// Lists blog posts from content/blog/*.md (front matter only).
// Reads the files deployed with the site, so it works on any repo, fork or branch.
// vercel.json bundles content/blog into this function via "includeFiles".
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

function frontMatter(text) {
  const m = text.match(/^\uFEFF?---\s*\r?\n([\s\S]*?)\r?\n---/);
  const meta = {};
  if (!m) return meta;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (kv) meta[kv[1].toLowerCase()] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return meta;
}

export default async function handler(req, res) {
  const dir = path.join(process.cwd(), "content", "blog");
  let names;
  try {
    names = (await readdir(dir)).filter(n => /\.md$/i.test(n) && !n.startsWith("_"));
  } catch (e) {
    console.error(`[posts] cannot read ${dir}: ${e.message}`);
    return res.status(200).json({ posts: [] });
  }
  const posts = [];
  for (const name of names) {
    try {
      const meta = frontMatter(await readFile(path.join(dir, name), "utf8"));
      if (!meta.title || meta.draft === "true") continue;
      const { title, date, kind, author, summary, cover, link } = meta;
      posts.push({ slug: name.replace(/\.md$/i, ""), title, date, kind, author, summary, cover, link });
    } catch (e) {
      console.warn(`[posts] skipped ${name}: ${e.message}`);
    }
  }
  posts.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || a.slug.localeCompare(b.slug));
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=600");
  return res.status(200).json({ posts });
}