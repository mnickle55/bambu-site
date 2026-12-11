# Bambu Money LLC – Website

Static landing page for Bambu Money LLC, an independent app studio. Plain HTML/CSS/JS with no build step, hosted on GitHub Pages.

## Structure

```
index.html        Landing page (apps, about, contact)
privacy.html      Privacy policy + terms (placeholder)
styles.css        All styles (light/dark via prefers-color-scheme)
script.js         Mobile nav toggle + footer year
.nojekyll         (hidden file) tells GitHub Pages to skip Jekyll
assets/           Favicon, app logos (webp), social preview image
```

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

1. Push to the `main` branch.
2. In the GitHub repo, go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
4. The site will be published at `https://mnickle55.github.io/bambu-site/`.

All asset paths are relative, so the site works under the `/bambu-site/` subpath and on a custom domain.

## Custom domain (optional)

1. Add a `CNAME` file at the repo root containing your domain (e.g. `bambu.money`).
2. At your DNS provider, add records pointing to GitHub Pages:
   - Apex domain: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` subdomain: `CNAME` to `mnickle55.github.io`
3. In **Settings → Pages**, enter the domain and enable **Enforce HTTPS**.

## To do

- Replace the `#` App Store link in `index.html` once the app is live.
- To add an app, copy the `<article class="app-panel">` block in `index.html`.
- Write a real privacy policy and terms in `privacy.html`.
