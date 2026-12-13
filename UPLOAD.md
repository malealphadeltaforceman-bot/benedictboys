# Upload the site to GitHub Pages

The site is a **flat directory** — no subdirectories — so the GitHub website “Upload files” button will not drop a directory. That matches how the gnARly site was published.

Suggested repository name: `benedictboys`  
Account already in use: `malealphadeltaforceman-bot`  
Intended public URL: `https://malealphadeltaforceman-bot.github.io/benedictboys/`

## Steps
1. Extract `benedict_boys_site.zip` (or copy every file out of the `site/` directory).
2. On GitHub, create a public repository named `benedictboys` (or use one you already made).
3. Repository → **Add file** → **Upload files**.
4. Select **all** files in the extracted directory (no nested directories). Commit.
5. Settings → Pages → Source: **Deploy from a branch**, branch `main` (or `root`). Wait a minute.
6. Confirm `https://malealphadeltaforceman-bot.github.io/benedictboys/` loads, and that `styles.css`, `cover-1400.jpg`, and `app.js` are not 404s.
7. On a phone, reload twice, or clear website data for `github.io`, as you did for gnARly.

Do not add a `CNAME` file until `thebenedictboys.com` is registered and funded. After that, GitHub Pages can serve the custom domain, and the canonical / OG URLs in each HTML file should be search-replaced.

The Japanese toggle is already on every page. Treat the Japanese as a draft until a native speaker reviews it.
