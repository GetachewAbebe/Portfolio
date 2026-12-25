# Deployment

The site is published to GitHub Pages at <https://getachewabebe.github.io/Portfolio/> by `.github/workflows/ci.yml`.

## Publish a change

```bash
git add -A
git commit -m "Describe the change"
git push
```

Every push to `main` runs the checks and, if they all pass, publishes the site. It takes about two minutes. If a check fails, the live site stays as it was.

Pull requests are checked but not published, so their deploy job shows as skipped.

To publish again without a change, open **Actions > CI** and choose **Run workflow** on `main`.

## Setting up a new repository

In the repository on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**. This is already done for this one.

## Other hosts

Run `npm run build` and upload `dist/`. No server configuration or environment variables are needed.
