# Deployment

The site is set up for GitHub Pages through `.github/workflows/ci.yml`. Pushes and pull requests are only checked. Publishing is a separate, manual step.

## First time

In the repository on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.

## Publish

1. Push to `main`.
2. Open **Actions > CI** and choose **Run workflow** on `main`.

The site is deployed only if every check passes. Its address appears on the finished run, normally <https://getachewabebe.github.io/Portfolio/>.

To publish on every push instead, change both `github.event_name == 'workflow_dispatch'` conditions in the workflow to `github.event_name != 'pull_request'`.

## Other hosts

Run `npm run build` and upload `dist/`. No server configuration or environment variables are needed.
