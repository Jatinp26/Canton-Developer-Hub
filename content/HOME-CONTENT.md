# Editing the Developer Hub Home page

Everything on the Home page that people write by hand lives here, in the `content` folder of the `page` branch. The `main` branch is only for `tools.json` and stays as it is.

To change something, edit a file in this folder on GitHub (switch the branch picker to `page`) and commit or merge it. Vercel redeploys the site on every commit to `page`, so the change is live in about a minute.

| What you want to change | File |
|---|---|
| Highlighted apps and infrastructure | `home.json` → `featured` |
| A blog post or the quarterly Developer Tooling Report | a new `.md` file in `blog/` |
| Event photos next to the Events section | `home.json` → `moments` |
| Infographics | `home.json` → `infographics` |
| Images used by any of the above | `images/` (create it the first time you add one) |

Everything else on Home updates itself: the newest tools come from `tools.json`, the latest CIP from cip-announce, Dev Fund proposals from the `canton-dev-fund` repo, videos from YouTube, and events from the `Dev-events` repo.

A section with nothing in it is hidden, so an empty list never shows an empty box.

---

## Write a blog post

1. On GitHub, switch to the `page` branch, open `content/blog/` and click **Add file → Create new file**.
2. Name the file `YYYY-MM-DD-short-title.md`, for example `2026-12-15-q4-developer-tooling-report.md`. The name becomes the post's address: `dev-hub.canton.foundation/blog?post=2026-12-15-q4-developer-tooling-report`.
3. Copy everything from `_template.md` into it, fill in the fields at the top, and write the post below them in Markdown.
4. Commit to a new branch and open a pull request into `page`, or commit straight to `page` if you maintain the repo.

The fields at the top:

| Field | Required | What it does |
|---|---|---|
| `title` | yes | Post title |
| `date` | yes | `YYYY-MM-DD`. Newest posts show first. |
| `kind` | no | Small label above the title: `Blog`, `Report`, `Guide`. Defaults to `Blog`. |
| `author` | no | Shown under the title |
| `summary` | no | One or two sentences for the blog list |
| `cover` | no | Image at the top of the post, e.g. `images/blog/q4-report.png` |
| `link` | no | If set, the post links out to this URL instead of opening on the hub. Use it for something published elsewhere, like a forum post. |
| `draft` | no | `true` keeps the post off the site. Remove the line to publish. |

The three newest posts show in **From the DevRel desk** on Home. All posts are at `/blog`.

**Images in a post:** upload them to `content/images/blog/` and reference them as `![Description](../images/blog/file.png)`.

**The quarterly Developer Tooling Report** is a regular post with `kind: Report`, for example `2027-01-10-developer-tooling-report-q4-2026.md`.

Files whose names start with `_` (like `_template.md`) are never published.

---

## Highlight an app

Add an entry to the `featured` list in `home.json`. Cards show in the order you list them.

```json
{
  "featured": [
    {
      "kind": "App",
      "name": "Project name",
      "maker": "Team or company",
      "desc": "One sentence on what it does and who it's for.",
      "link": "https://project-website.com"
    }
  ]
}
```

| Field | Required | Notes |
|---|---|---|
| `name` | yes | |
| `link` | yes | Where the card goes |
| `kind` | no | Small label: `App` or `Infra`. Defaults to `App`. |
| `maker` | no | Shown as "by …" |
| `desc` | no | Keep it to one sentence |

**What qualifies:** live on Canton MainNet (or a public TestNet app with real users), with a public site. Pick three to six at a time and rotate them each quarter, so the section stays fresh. Anyone can suggest a project by opening an issue or a pull request that adds an entry here.

---

## Add event photos

Upload photos to `content/images/moments/` (JPG, about 1600 px wide, under 500 KB), then add them to `moments`:

```json
"moments": [
  {
    "title": "Canton Forum, Singapore",
    "caption": "Builders and institutions at the ArtScience Museum.",
    "image": "images/moments/forum-singapore.jpg",
    "alt": "Audience at the Canton Forum",
    "link": "https://luma.com/4l2n6bjl"
  }
]
```

`title` and `image` are required. With more than one photo, the card gets previous and next arrows.

---

## Add an infographic

Upload the image to `content/images/infographics/`, then:

```json
"infographics": [
  { "title": "Canton vs Ethereum, side by side", "image": "images/infographics/canton-vs-ethereum.png", "link": "" }
]
```

`link` is optional. Without it, the card opens the full-size image.

---

## Checking your change

- `home.json` must stay valid JSON. Watch for a missing comma between entries or a trailing comma after the last one. GitHub shows a red mark in the file view when it can't parse the file.
- Each commit to `page` triggers a Vercel deploy. If a change doesn't show after a couple of minutes, check the deploy status on the commit (the tick or cross next to it).
- New blog posts are found through GitHub's public API, which allows each visitor 60 requests an hour. If it's ever unavailable, the DevRel desk column on Home hides itself and `/blog` asks visitors to refresh.
