# Pidoxy Website

Emmanuel Idoko's personal portfolio for software engineering, medical-AI research and teaching.

**[Live website](https://www.pidoxy.com)** · [Research](https://www.pidoxy.com/research) · [Engineering](https://www.pidoxy.com/engineering) · [Speaking](https://www.pidoxy.com/speaking)

## What this repository contains

- Research summaries and individual paper pages with publication context and source links.
- Engineering case studies explaining workflows, technical decisions and individual versus team contributions.
- About, speaking and teaching pages, plus a Cloudinary-backed Moments gallery.
- Responsive layouts, light and dark themes, reduced-motion support and keyboard-accessible navigation.
- Search metadata, structured data, generated discovery files and social previews.

The current site uses **Next.js 16**, **React 19**, the **Pages Router**, CSS and TypeScript/JavaScript. Analytics integrations include Vercel Analytics and Speed Insights, with optional Google Analytics and Microsoft Clarity.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/pidoxy/Pidoxy-Website.git
cd Pidoxy-Website
git switch v2
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm start
```

The build runs `scripts/generate-seo-files.mjs` before compiling the site. `npm start` serves the completed production build.

## Source map

| Path | Purpose |
| --- | --- |
| `pages/` | Page routes, application shell and page metadata |
| `components/` | Reusable interface components |
| `data/` | Portfolio content and structured records |
| `lib/` | Shared helpers, including gallery loading |
| `styles/` | Site styles |
| `public/` | Static assets and discovery files |
| `scripts/` | SEO generation, gallery upload and indexing tools |
| `design/` | Design and content research notes |

## Optional configuration

Core content is stored in the repository. Cloudinary supplies gallery images, with local fallback handling in `lib/gallery.js`.

Set environment values in an untracked `.env.local`:

- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` — gallery cloud name.
- `CLOUDINARY_GALLERY_TAG` and `CLOUDINARY_BASE_FOLDER` — gallery selection and organisation.
- `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` — server-side Cloudinary Admin API access.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — optional Google Analytics measurement ID.
- `NEXT_PUBLIC_CLARITY_PROJECT_ID` — optional Microsoft Clarity project ID.

Keep API secrets server-side. The gallery upload script has its own configuration documented in `scripts/upload-gallery.mjs`.

## Publishing

The site is deployed on Vercel. Configure the project's production branch and environment values there; a push to a connected production branch can trigger a deployment. Preview substantive changes before publishing.

## Credits

Created and maintained by [Emmanuel Idoko](https://www.pidoxy.com). Project pages credit collaborators and distinguish personal work from team contributions. Development includes AI-assisted implementation and review; Git history records co-authorship where applicable.

The public source supports inspection of the implementation. Photographs, personal materials and third-party assets retain their respective ownership.
