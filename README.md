# Strata studio website

A multi-page React site (Vite + React Router). Its layout, type, spacing, radii, shadows and motion follow the reference design. The brand, palette and copy are new.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build
```

## Pages

| Route | Page |
|---|---|
| `/` | Home: every section of the original one-page design |
| `/homes`, `/homes/:slug` | Homes index and 6 home detail pages |
| `/studio` | Numbers, manifesto, team, reviews |
| `/services` | Services, interactive axonometric, materials |
| `/process` | 5-step timeline and FAQ |
| `/estimate` | Live cost estimator |
| `/journal`, `/journal/:slug` | Journal archive and 6 articles |
| `/contact` | Site walk request form and contact details |
| `/privacy`, `/terms` | Legal pages |

## Where to change things

- **Copy, names, homes, articles, prices:** `src/data/site.js`
- **Colours and fonts:** `src/tokens.css` (CSS custom properties)
- **The ported reference stylesheet:** `src/site.css`
- **Styles for the inner pages:** `src/pages.css`
- **Media:** `public/media/`. Fonts are self-hosted in `public/fonts/`.

The forms (site walk request and newsletter) check the fields and show a confirmation in the browser, but they send nothing anywhere yet. Connect them to your form service or API before launch.
Deep links need an SPA fallback on the host. `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included.
