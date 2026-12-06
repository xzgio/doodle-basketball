# Doodle Basketball Discord (fan community)

A static site for a **fan-run** Doodle Basketball Discord server and its community tournaments. It is not affiliated with or endorsed by the Doodle Basketball developers, Doodle Sports, or Roblox Corporation.

No build step. Upload the files as they are.

## URLs already set

| What | Value | Where it lives |
| --- | --- | --- |
| Site | `https://xzgio.github.io/doodle-basketball` | `config.js`, `index.html` (canonical, Open Graph, Twitter, JSON-LD), `404.html`, `robots.txt`, `sitemap.xml` |
| Discord invite | `https://discord.gg/vHRevrCv4a` | Buttons and answer text in `index.html` and `404.html`, plus `config.js` |
| Roblox game | `https://www.roblox.com/games/70792765211718/Doodle-Basketball` | Play links in `index.html` and `config.js` |
| Doodle Sports group | `https://www.roblox.com/communities/600553610` | Factual links in `index.html` |

`config.js` is the runtime config. The Play button hides if `ROBLOX_GAME_URL` is empty. Crawlers do not run JavaScript, so the same site URL is repeated in the HTML head, `robots.txt`, and `sitemap.xml`. If the host ever changes, search the project for `https://xzgio.github.io/doodle-basketball` and replace every copy. Do not add a trailing slash to `SITE_URL` in `config.js`.

Asset paths in `index.html` are relative (`css/styles.css`, `assets/...`) so the site works on a GitHub Pages project URL.

## Edit community features

In `index.html`, edit the list under the heading **What else is in the Doodle Basketball Discord?** The HTML comment `Edit community features in this list.` marks it. Keep the visible answer paragraph in sync with the matching `FAQPage` answer if you change that summary sentence.

## Edit questions and answers

Visible questions are the `h2` headings and the FAQ `h3` headings. Each direct answer is the following `p` with class `answer`.

The `FAQPage` JSON-LD in the page head must match those questions and answers **word for word** (link text counts; the tags do not). If you change a question or answer on the page, change the same string in the JSON-LD block.

Do not add review stars, player counts, member counts, or an `Event` block. Tournament copy has no dates and no prizes.

## GitHub Pages

The intended host is [https://xzgio.github.io/doodle-basketball/](https://xzgio.github.io/doodle-basketball/) from `github.com/xzgio/doodle-basketball`, branch `main`, folder `/` (root).

1. Put these files at the root of branch `main` (a `.nojekyll` file is already included so Jekyll will not rewrite the site).
2. In the repo, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait until the Pages site shows `https://xzgio.github.io/doodle-basketball/`.

## Cloudflare Pages

1. Create a new Pages project and upload this folder, or connect a Git repo that contains these files at the root.
2. Framework preset: **None**. Build command: empty. Output directory: `/` if you upload the folder itself.
3. Deploy. If the public URL is not `https://xzgio.github.io/doodle-basketball`, replace that site URL everywhere listed above, including `sitemap.xml` and the `Sitemap:` line in `robots.txt`.

## Netlify (drag and drop)

1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag this folder (the files, not a parent zip of extra docs) onto the drop zone. Include `index.html` at the top level of the drop.
3. Netlify publishes it. A custom domain or the Netlify subdomain will differ from the GitHub Pages URL. Update `SITE_URL` and the absolute URLs if you stay on Netlify.

`404.html` is included for GitHub Pages and Netlify.

## Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add a property with the URL prefix `https://xzgio.github.io/doodle-basketball/`.
3. Verify the site (HTML file upload or the DNS record you control).
4. Open **Sitemaps**, submit `sitemap.xml`, and confirm the full address `https://xzgio.github.io/doodle-basketball/sitemap.xml`.

## IndexNow

Key file: `366a69ed8e4ba9b835d46d1f52296a76.txt` (the file body is the key).

After the live site is actually serving that file, you can notify IndexNow with one request:

```text
https://api.indexnow.org/indexnow?url=https://xzgio.github.io/doodle-basketball/&key=366a69ed8e4ba9b835d46d1f52296a76
```

IndexNow must be able to read `https://xzgio.github.io/doodle-basketball/366a69ed8e4ba9b835d46d1f52296a76.txt` and see the same key. Do not send that request until the Pages deploy is live.

## Fonts and art

Headings use Patrick Hand and body text uses Nunito (SIL Open Font License 1.1). Game art, the server mark, the favicon, and the Open Graph image are generated from files supplied for this site.
