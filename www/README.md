# www

The homepage at [fresh.opengl.tech](https://fresh.opengl.tech), a SvelteKit
site prerendered to static files. The shell is everything outside this folder.

```sh
cd www
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in build/
```

It needs Node 22.17 or newer. The version badge is the latest release: CI
passes it in as `FRESH_VERSION`, a local build falls back to the newest `v*`
tag, and the page asks GitHub for the latest release when it loads, so a new
release shows without a redeploy. Every push to master that touches `www/`
deploys it to GitHub Pages from `.github/workflows/www.yml`.
