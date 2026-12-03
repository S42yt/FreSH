# www

The homepage at [fresh.opengl.tech](https://fresh.opengl.tech), a SvelteKit
site prerendered to static files. The shell is everything outside this folder.

Every Markdown file in the repository is a page on the site: `docs/bash.md`
is `/docs/bash`, `blog/README.md` is `/blog`. They are read at build time,
so a doc changes on the site when it changes on master. The sidebar follows
the sections of `docs/README.md`.

```sh
cd www
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in build/
```

It needs Node 22.17 or newer. The version badge is the latest release: CI
passes it in as `FRESH_VERSION`, a local build falls back to the newest `v*`
tag, and the page asks GitHub for the latest release when it loads, so a new
release shows without a redeploy. Every push to master that touches `www/`,
and every push that touches a Markdown file deploys it to GitHub Pages from `.github/workflows/www.yml`.
