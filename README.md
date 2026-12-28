## AndroidWithKartik.com

Personal site of **Kartik Setia**, mobile app developer (Android) — an animated "scroll story" built with
**Next.js 16 (App Router)**, **React 19** and **Tailwind CSS v4**.

Pages: Home (journey), Services, Biography, Skills, Activities, Organization, Education, My Work, Travels, Blog.
Also: RSS (`/rss.xml`), sitemap (`/sitemap.xml`), robots (`/robots.txt`), OpenGraph/Twitter images.
Canonical URL: `https://androidwithkartik.com` (set in `src/lib/site.ts`).

### Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Where the content lives

| What | File |
| --- | --- |
| Name, links, SEO defaults | `src/lib/site.ts` |
| Home journey chapters | `src/data/journey.ts` |
| Activities timeline | `src/data/activities.ts` |
| Companies and roles | `src/data/organizations.ts` |
| Apps, open source, LinkedIn notes | `src/data/work.ts` |
| Skills | `src/data/skills.ts` |
| Travel stories and quiz | `src/data/travelStories.ts` |
| Badge wall | `src/components/LanyardWall.tsx` |
| Services pages and FAQs | `src/data/services.ts` |
| Page titles, canonical and share tags | `src/lib/seo.tsx` |
| Blog posts | `content/blog/*.mdx` |

Images: `public/journey` (graded photos), `public/apps` (app icons and screenshots),
`public/travel/stories` (story covers), `public/badges` (conference badges, QR codes blurred), `public/logos`.

`todo` fields in `src/data/journey.ts` are author reminders only — they are not rendered.

### Blog posts (MDX)

Add `content/blog/<slug>.mdx` with frontmatter:

```yaml
title: "Post title"
seoTitle: "Shorter title for Google" # optional, when title is over about 60 characters
description: "One line summary, 100-160 characters"
date: "2026-11-25"
tags: ["android"]
published: true # optional, defaults to true
```

**Scheduling:** give the post a future date with a time, such as `date: "2027-01-05T09:00:00+05:30"`, and deploy once.
Until then it is hidden from the blog, sitemap and RSS and its URL is not found. It then appears by itself, usually
within about 30 minutes, with no further deploy. Link only to posts with an earlier date.

**Images:** add an entry for the slug to `scripts/blog-images/posts.json`, then run
`node scripts/blog-images/make.cjs <slug>`. It draws `public/blog/<slug>/cover.jpg` (used on the blog page, in the post
and as the share image) and `diagram.jpg`, which you place in the post with an `<img>` tag that has `alt`, `width` and `height`.

### Scripts

- `scripts/grade-photos.py` — theme colour grade for photos (`python3 scripts/grade-photos.py <map.txt> <out_dir> <tmp_dir>`)
- `scripts/cutout.swift` — background removal (macOS Vision)
- `scripts/make-brand.py` — logo and favicon assets

### Production build

```bash
npm run build
npm run start
```

### Deploy

The site runs on our own server with PM2 behind a Cloudflare Tunnel (DNS on Cloudflare).

1. Create `.deploy.env` (git-ignored) with the SSH target: `SERVER=user@host`
2. Run:

```bash
./deploy.sh
```

It type-checks, uploads the code (no `node_modules`, `.next`, backups or `.env` files), installs packages when
`package-lock.json` changed, builds on the server, restarts the PM2 app and checks the live URL.

Contact form: put `RESEND_API_KEY` (see `.env.example`) in `.env.local` in the app folder on the server, then deploy.
