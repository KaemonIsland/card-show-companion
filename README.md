# Card Show Companion

Mobile-first, local-first trading card offer calculator for card shows. Initial inventory is bundled in the repository; selections, prices edited on-device, and completed transactions remain in browser local storage.

## Hosting: GitHub Pages

Merge the MVP into main, then open Settings → Pages in this repository. Under Build and deployment, choose Deploy from a branch, main, /(root), and Save. Enable HTTPS if available. The intended URL is https://kaemonisland.github.io/card-show-companion/.

No build or third-party hosting is necessary. The .nojekyll marker disables Jekyll processing. All app assets and the service worker use relative paths to support the repository subpath.

## Local development

Run `python -m http.server 8000` from the repository root and open http://localhost:8000.

See [USAGE.md](USAGE.md) for the smoke-test checklist. If you previously initialized the app with an older CSV, saved inventory is not overwritten automatically; use Reset to bundled inventory only before recording real transactions, as reset deletes local history.

