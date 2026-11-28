# ABDH1 — Official Token Website

A fast, responsive single-page website for ABDH1. Built with plain HTML, CSS, and JavaScript—no framework, build step, third-party fonts, or runtime dependencies. Ready to publish with GitHub Pages.

## Included files

- `index.html` — page content, metadata, and structure
- `styles.css` — responsive dark theme and layout
- `script.js` — accessible one-click contract copy with confirmation
- `assets/favicon.svg` — lightweight site icon
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment on pushes to `main`

## Preview locally

From this directory, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Push to a new GitHub repository

Create an **empty** repository on GitHub first (do not initialize it with a README), then run the following from this project directory. Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with your GitHub username and repository name:

```bash
git init
git add .
git commit -m "Create ABDH1 token website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Authenticate when prompted using your configured Git credential manager or GitHub CLI. If this directory is already a Git repository, skip `git init`; inspect `git remote -v` before adding or changing a remote.

## Enable GitHub Pages

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The included workflow deploys on every push to `main`. View progress under the **Actions** tab.
4. When deployment succeeds, GitHub displays the published site URL under **Settings → Pages**. A project site typically uses `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

You can also trigger a deployment manually from **Actions → Deploy to GitHub Pages → Run workflow**.

## Updating the site

Edit the static files and push to `main`:

```bash
git add .
git commit -m "Update ABDH1 website"
git push
```

## Content notes

The MEXC section explicitly says the application is in progress and the listing is not confirmed. The BaseScan, Base, and Clanker links point to their public official destinations. No unverified social/community URLs are invented. Review all token details and links before publishing.
