# SaaS Landing

A SaaS landing page template with a product mockup, pricing with a monthly and yearly toggle, testimonials, FAQ, a waitlist signup and a small MDX blog, built as a fully static Next.js site.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-saas-landing)

## What's included

- Hero with headline, waitlist signup and a product dashboard drawn in HTML, CSS and SVG (no screenshots to replace)
- Customer logo strip (fictional wordmarks)
- Features grid with icons, and a three-step "How it works"
- Pricing table with a monthly and yearly toggle
- Testimonials (fictional), FAQ built on native `<details>` (works without JavaScript)
- Waitlist form in the hero and again at the bottom, posting to any form service, with an email fallback
- Footer with link columns
- Blog at `/blog` with two MDX posts, dates, authors and reading times
- SEO: page titles and descriptions, Open Graph and Twitter tags, a generated social image, `sitemap.xml`, `robots.txt` and a favicon
- Static output (`out/`), so it needs no server and never sleeps
- Responsive down to 360px, keyboard friendly, respects reduced motion

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in out/
pnpm preview    # serve out/ locally
```

## Make it yours

- **All page text:** `src/content/site.ts` holds the name, navigation, hero, logos, features, steps, pricing plans, testimonials, FAQ, waitlist copy, footer links and the list of blog posts.
- **Blog posts:** add an entry to `posts` in `site.ts`, then write the post as `src/content/blog/<slug>.mdx`.
- **Waitlist form:** set `NEXT_PUBLIC_FORM_ENDPOINT` to a form endpoint from Formspree, Basin, a Supabase function or similar. The form sends `email` and `source` (`hero` or `footer`) as form data. With nothing set, it shows a friendly note with your email address instead.
- **Site address:** set `NEXT_PUBLIC_SITE_URL` (or `url` in `site.ts`) so the sitemap, robots.txt and social previews use your domain.
- **Logo:** `src/components/Logo.tsx` and `src/app/icon.svg`.
- **Product mockup:** `src/components/ProductMock.tsx`. Swap it for a real screenshot (`<img>` with alt text) when you have one.
- **Colours:** the palette (`forest`, `lime`, `mint`, `cream` and friends) is in the `@theme` block at the top of `src/app/globals.css`.
- **Fonts:** Bricolage Grotesque, Geist and Geist Mono, loaded with `next/font` in `src/app/layout.tsx`.
- **Legal links:** the Privacy and Terms links in the footer point nowhere yet; add your pages and update `footer` in `site.ts`.
- **Social image:** `src/app/og.png/route.tsx` draws it from your headline at build time.

Copy `.env.example` to `.env.local` for local development.

## Deploy

Click the button above, or push your own copy to GitHub and connect it in the Cloudzyro console. Set `NEXT_PUBLIC_FORM_ENDPOINT` and `NEXT_PUBLIC_SITE_URL` as environment variables before building. The build output is the static `out/` folder.

## Stack

- Next.js 16 (App Router, `output: "export"`)
- React 19
- Tailwind CSS 4
- MDX via `@next/mdx`
- TypeScript

## License

MIT, see [LICENSE](./LICENSE).
