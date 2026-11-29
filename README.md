## AndroidWithKartik.com

Personal site of **Kartik Setia**, Senior Android Engineer — an animated "scroll story" built with
**Next.js 16 (App Router)**, **React 19** and **Tailwind CSS v4**.

Pages: Home (journey), Biography, Skills, Activities, Organization, Education, My Work, Travels, Blog.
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
| Blog posts | `content/blog/*.mdx` |

Images: `public/journey` (graded photos), `public/apps` (app icons and screenshots),
`public/travel/stories` (story covers), `public/badges` (conference badges, QR codes blurred), `public/logos`.

`todo` fields in `src/data/journey.ts` are author reminders only — they are not rendered.

### Blog posts (MDX)

Add `content/blog/<slug>.mdx` with frontmatter:

```yaml
title: "Post title"
description: "One line summary"
date: "2026-11-25"
tags: ["android"]
published: true # optional, defaults to true
```

### Scripts

- `scripts/grade-photos.py` — theme colour grade for photos (`python3 scripts/grade-photos.py <map.txt> <out_dir> <tmp_dir>`)
- `scripts/cutout.swift` — background removal (macOS Vision)
- `scripts/make-brand.py` — logo and favicon assets

### Production build

```bash
npm run build
npm run start
```

### Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository (framework preset: **Next.js**, build command `npm run build`).
3. Project → Domains → add `androidwithkartik.com` and `www.androidwithkartik.com`, then set the DNS records Vercel shows at your domain registrar.
4. After it is live, submit `https://androidwithkartik.com/sitemap.xml` in Google Search Console.
