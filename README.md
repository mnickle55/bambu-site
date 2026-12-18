# Bambu Money LLC – Website

Static landing page for Bambu Money LLC, an independent app studio. Plain HTML/CSS/JS with no build step, hosted on GitHub Pages.

## Structure

```
index.html                         Landing page (apps, about, contact)
gtfo-your-phone/                   GTFO Your Phone app page
gtfo-your-phone/privacy/           Privacy policy
gtfo-your-phone/terms/             Terms of use
styles.css                         All styles (light/dark via prefers-color-scheme)
script.js                          Mobile nav toggle + footer year
.nojekyll                          (hidden file) tells GitHub Pages to skip Jekyll
assets/                            Favicon, app logos (webp), social preview image
```

## Preview locally

```sh
npm install
npm run dev
```

Then open http://localhost:8000. Nodemon restarts the server when files change, and the browser live-reloads automatically.

## To do

- Replace the `#` App Store link in `index.html` once the app is live.
- To add an app, copy the `<article class="app-panel">` block in `index.html`.
