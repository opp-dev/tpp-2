# The Product Papers

A personal blog about product design work at Orbit Labs. Built with Next.js 16 (App Router, Cache Components) and React 19. Content lives in Sanity, and the site deploys to Vercel.

## Pages

| URL | What it shows | Edited in Studio under |
| --- | --- | --- |
| `/` | Intro ("what to expect"), latest 6 articles, invitation to work with me | Site settings |
| `/about` | Description, portrait, CV, talks, publications | About page |
| `/blog` | Searchable archive of all articles, with a category filter (`/blog?q=…&category=…`) | Articles, Categories |
| `/blog/<slug>` | Full article: title, date, categories, cover image, body with images/drawings/graphs/videos, related articles | Articles |
| `/impressum`, `/datenschutz` | Legal pages | Impressum, Datenschutz |
| `/studio` | Sanity Studio (the CMS editor) | – |

Navigation (Blog, About) is at the top. The footer has your links plus Impressum and Datenschutz.

**Related articles:** choose up to 3 per article. If you choose none, the site shows the 3 newest articles that share a category.

**Scheduling:** articles with a future "Published at" date stay hidden until that date (once the cache refreshes, within an hour).

## Project structure

```
sanity.config.ts            Studio configuration (mounted at /studio)
src/sanity/schemaTypes/     Content model: post, category, siteSettings, aboutPage, legalPage
src/sanity/lib/queries.ts   GROQ queries and TypeScript types
src/sanity/lib/fetch.ts     Cached fetch helper ("use cache" + cache tag)
src/app/(site)/             Public pages (share the header/footer layout)
src/app/studio/             Embedded Studio route
src/app/api/revalidate/     Webhook endpoint that refreshes content after publishing
src/components/             UI components
src/app/globals.css         Bare structural styles; no visual design yet
```

## First-time setup

### 1. Create the Sanity project

1. Go to [sanity.io/manage](https://www.sanity.io/manage) and create a project. Keep the dataset name `production`.
2. Copy the **Project ID**.
3. In the project, go to **API → CORS origins** and add:
   - `http://localhost:3000` (tick **Allow credentials**)
   - your Vercel URL(s), e.g. `https://theproductpapers.vercel.app` and your custom domain (tick **Allow credentials**)

### 2. Run locally

```bash
cp .env.example .env.local   # then fill in NEXT_PUBLIC_SANITY_PROJECT_ID
npm install
npm run dev
```

Open http://localhost:3000 for the site and http://localhost:3000/studio for the editor. In the Studio, fill in **Site settings**, **About page**, **Impressum** and **Datenschutz**, then write your first article.

Without a project ID, the site still builds and runs. It shows empty states, and `/studio` explains what's missing.

### 3. Push to GitHub

```bash
git remote add origin git@github.com:<your-account>/<repo>.git
git push -u origin main
```

### 4. Deploy to Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repo. The framework is detected as Next.js automatically.
2. Under **Environment Variables**, add the variables from `.env.example`:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET` (`production`)
   - `NEXT_PUBLIC_SANITY_API_VERSION` (`2026-12-01`)
   - `SANITY_REVALIDATE_SECRET`: a long random string (e.g. `openssl rand -hex 32`)
   - `NEXT_PUBLIC_SITE_URL`: optional, your final domain (e.g. `https://theproductpapers.com`)
3. Deploy. Every push to `main` deploys again, and pull requests get preview deployments.

### 5. Publishing updates (Sanity webhook)

Pages are cached. To show published changes within seconds, without a redeploy:

1. Open [sanity.io/manage](https://www.sanity.io/manage), select the project, then go to **API → Webhooks → Create webhook**.
2. Fill in:
   - **URL:** `https://<your-domain>/api/revalidate`
   - **Dataset:** `production`
   - **Trigger on:** Create, Update, Delete
   - **Filter:** leave empty
   - **Projection:** `{_type}`
   - **HTTP method:** POST
   - **Secret:** the same value as `SANITY_REVALIDATE_SECRET`
3. Save.

Without the webhook, changes still appear, but only after up to an hour.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run lint`: ESLint

## Notes

- Search runs in the browser over titles, excerpts and categories. It does not search the full article text. That keeps the page light; full-text search can be added later (e.g. via GROQ `match` on the server) if the archive grows large.
- The 50 newest articles are prerendered at build time. Others are rendered on their first visit and then cached.
- Images come from Sanity's image CDN and are resized and converted to modern formats automatically.
