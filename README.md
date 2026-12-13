# Zyad Wael: pixel portfolio (Nuxt 4)

A static, server-rendered portfolio built with Nuxt 4, Vue 3 and TypeScript. All content is pre-rendered into plain HTML, so search engines read it without running JavaScript. Fonts are self-hosted.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public
npm run preview    # serve the generated site
```

Requires Node 20 or newer.

## Edit your content

Everything you read on the page lives in one typed file: `app/data/portfolio.ts` (experience, projects, skills, certificates, links).
Page title, description and social-card text live in `app/composables/useSeo.ts`.
Colors, layout and animation timing live in `app/assets/css/main.css`.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository on the `main` branch.
2. In the repository go to Settings, then Pages, and set Source to **GitHub Actions**.
3. Push again (or run the workflow from the Actions tab). The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

The workflow works out the URL for you:

| Repository | Site URL |
| --- | --- |
| `<username>.github.io` | `https://<username>.github.io/` |
| any other name | `https://<username>.github.io/<repo>/` |
| custom domain | add a repository variable `SITE_URL` (for example `https://zyadwael.dev`) |

For a custom domain also add a `public/CNAME` file containing the domain.

To build locally for a specific address, set the same two variables:

```bash
NUXT_PUBLIC_SITE_URL=https://example.com NUXT_APP_BASE_URL=/ npm run generate
```

`siteUrl` in `nuxt.config.ts` is the fallback. Canonical links, social cards, `robots.txt`, `sitemap.xml` and structured data all use it, so keep it correct.

## SEO checklist

Already done: unique title and description, canonical URL, Open Graph and Twitter cards (`public/og-image.png`), JSON-LD `Person` and `WebSite` data, semantic headings, `robots.txt`, `sitemap.xml`, favicon set, `lang="en"`, real text content in the HTML.

After the first deploy:

1. Open [Google Search Console](https://search.google.com/search-console), add your site, and submit `sitemap.xml`.
2. Use "URL inspection" then "Request indexing" for the home page.
3. Link to the site from your GitHub profile, LinkedIn and YouTube channel. Inbound links are the biggest factor in a personal site showing up for your name.
4. Check the preview card with a social debugger after sharing the link once.

Search engines may take days or weeks to list a new site.

## Structure

```
app/
  app.vue                  page shell
  assets/css/main.css      all styles
  components/              one component per section, plus PixelAvatar, PixelSprite, CursorTrail
  composables/             useSeo, useScrollSpy, useSpriteBackground, useCursorTrail
  data/                    portfolio content, sprite bitmaps, avatar grid
server/routes/             robots.txt and sitemap.xml
public/                    favicons, og-image.png, .nojekyll
```

Canvas effects (drifting sprites, cursor pixels, the avatar) start after the page loads, only run while visible, and switch off or stand still when the visitor prefers reduced motion.
