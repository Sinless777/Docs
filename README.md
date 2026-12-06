# SinLess Industries public docs

Live site: [docs.sinlessindustries.com](https://docs.sinlessindustries.com/)

`index.html` is the site source. It is plain HTML and CSS with no build step. The live site serves the reviewed copy from a local static origin through a dedicated Cloudflare Tunnel, not GitHub Pages.

## Publish a change

1. Edit `index.html`, preview it in a browser, and commit it to `main`.
2. Review the exact commit for anything not intended for public release.
3. Deploy `index.html` from that commit to the public static origin. Deploy only that file, not the Git checkout or private runbooks.
4. Check that the public site serves the new revision. If needed, redeploy the previous reviewed revision.

Pushing to GitHub does not deploy automatically. Keep passwords, private network details, and operational recovery notes out of this public repository.
