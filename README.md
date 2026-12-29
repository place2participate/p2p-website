# Place 2 Participate website

The static website for Place 2 Participate, built with React, TypeScript, and
Vite.

## Development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The build output is written to `dist/`. It contains the static HTML, CSS, and
JavaScript files to publish; no server-side runtime is needed. To test the
production build locally, run `npm run preview` and open the URL Vite prints
(usually `http://localhost:4173`). Do not open `dist/index.html` directly with
`file://`; browsers restrict loading JavaScript modules that way.

For GitHub Pages, publish the **contents** of `dist/` as the site. Vite is
configured to use relative asset URLs so the built files also work when served
from a project subpath, such as a repository's GitHub Pages URL.

### GitHub Pages setup

In the repository, open **Settings → Pages → Build and deployment** and set
**Source** to **GitHub Actions**. The `Deploy React Website` workflow builds the
app and deploys `dist/`. Do not select **Deploy from a branch**: that serves the
unbuilt root `index.html`, whose TypeScript entry point cannot run directly in
the browser.

GitHub may still show its automatically managed `pages-build-deployment`
workflow in the Actions list. The repository workflow to run is
**Deploy React Website**.

The page components are in `src/App.tsx`; the site-wide stylesheet is
`styles.css`.
