# SinLess Industries public docs

Live at [docs.sinlessindustries.com](https://docs.sinlessindustries.com/).

Pages are Markdown under `src/content/docs/`. Use Node.js 24 LTS and run:

```sh
npm ci
npm run dev
npm run build
```

Publish only the reviewed `dist/` output from a pinned commit to the public static origin behind Cloudflare Tunnel. A push does not deploy automatically. Keep private runbooks, addresses, and credentials out of this repository.
