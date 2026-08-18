# Cloudflare Deployment

## Recommended Project Type

Use **Cloudflare Workers with OpenNext** for this frontend.

Do **not** deploy this app as a static Cloudflare Pages export:

- it has dynamic App Router routes such as `/articles/[slug]`, `/authors/[slug]`, `/category/[slug]`, `/projects/[slug]`, and `/reports/[slug]`
- it has a server route handler at `app/api/submissions/route.ts`
- it reads Strapi content on the server with Next.js `fetch(..., { next: { revalidate: 300 } })`

This project keeps `CMS_PROVIDER=mock` available for fallback and supports `CMS_PROVIDER=strapi` for production.

## Files Relevant To Cloudflare

- `package.json`
- `next.config.ts`
- `wrangler.jsonc`
- `.env.example`

## Required Environment Variables

Set these in Cloudflare Workers for the production environment:

```env
CMS_PROVIDER=strapi
STRAPI_API_URL=https://your-strapi-production-url
STRAPI_API_TOKEN=
NEXT_PUBLIC_SITE_URL=https://your-public-site-url
```

For this project, the Strapi production base URL is:

```env
STRAPI_API_URL=https://strapi-cloud-template-blog-97a735293a-production.up.railway.app
```

Notes:

- `CMS_PROVIDER=strapi` enables the real CMS.
- `STRAPI_API_URL` must be the public Strapi base URL, not an admin URL.
- `STRAPI_API_TOKEN` must be created in Strapi and stored only in Cloudflare Worker environment variables or secrets.
- `NEXT_PUBLIC_SITE_URL` must be your public frontend URL, for example `https://your-site.example.com`.

## Where To Put `STRAPI_API_TOKEN`

Do not commit the token.

Put it in Cloudflare:

1. Open your Worker in Cloudflare.
2. Go to **Settings** -> **Variables and Secrets**.
3. Add `STRAPI_API_TOKEN` there.
4. Add the other environment variables in the same place.

Because `wrangler.jsonc` uses `"keep_vars": true`, dashboard variables remain the source of truth during deploys.

## Cloudflare Config In This Repo

This repo uses `wrangler.jsonc` with:

- `main`: `.open-next/worker.js`
- `assets.directory`: `.open-next/assets`
- `compatibility_flags`: `nodejs_compat`, `global_fetch_strictly_public`
- a self-service binding for `WORKER_SELF_REFERENCE`

The worker name is currently:

```text
proptech-syria-frontend
```

If you want a different Worker name, update both:

- `wrangler.jsonc -> name`
- `wrangler.jsonc -> services[0].service`

## Exact Build And Deploy Settings

### Option A: Deploy from local CLI

1. Authenticate with Cloudflare:

```bash
npx wrangler login
```

2. Set production variables and secret in Cloudflare.

3. Deploy:

```bash
npm run deploy
```

This runs:

```bash
opennextjs-cloudflare build && opennextjs-cloudflare deploy
```

### Option B: Deploy from Cloudflare Git integration

Use **Workers**, not **Pages**.

Set:

- Project type: `Workers`
- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Output directory: not used manually; OpenNext deploys the generated `.open-next` worker bundle

If the UI asks for a Wrangler config file, use the repo root `wrangler.jsonc`.

## Local Verification Commands

TypeScript check:

```bash
npx tsc --noEmit
```

Next.js build:

```bash
npm run build
```

Local Cloudflare preview of the production bundle:

```bash
npm run preview
```

## Post-Deploy Checks

After deployment, verify:

1. The homepage loads on the Cloudflare domain.
2. Dynamic content pages resolve correctly:
   - `/articles/<slug>`
   - `/authors/<slug>`
   - `/category/<slug>`
   - `/projects/<slug>`
   - `/reports/<slug>`
3. `/submit` loads.
4. Posting to `/api/submissions` succeeds.
5. `/rss.xml`, `/sitemap.xml`, `robots.txt`, and `/llms.txt` return valid responses.
6. The site renders correctly with:
   - `CMS_PROVIDER=strapi`
   - `STRAPI_API_URL=https://strapi-cloud-template-blog-97a735293a-production.up.railway.app`
7. `STRAPI_API_TOKEN` is present in Cloudflare and not exposed client-side.
