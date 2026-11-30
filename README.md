# Wang Feng personal site

Bilingual, buildless portfolio for GitHub Pages.

- English default: `/index.html`
- Chinese: `/zh/index.html`
- English compatibility route: `/en/index.html`
- Shared styles and interactions: `/styles.css`, `/sections.css`, `/theme.css`, `/polish.css`, `/script.js`, `/theme.js`
- Local-time palette: light from 07:00 to 17:59, dark from 18:00 to 06:59
- Selected architecture atlas: `/architecture/` and `/en/architecture/`
- Public URL: `https://nobody0726.github.io/`

## Local preview

From this directory:

```sh
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/` for English and `http://127.0.0.1:8765/zh/` for Chinese.

The site is intentionally static and has no build dependencies. GitHub Pages publishes the `main` branch root. Contact details on this public site are limited to email.

## Before the 2026-11-30 visual update

The annotated tag `backup-before-taste-2026-11-30` points to the last published version before the Taste Skill review. It is also pushed to GitHub. To restore that appearance without rewriting history, revert the visual update commit on `main` and push the revert. The tag remains available to inspect or recover individual files.
