# ConnectedVan Documentation

Official documentation site for the **ConnectedVan** open-source smart van, RV, and boat ecosystem — hosted at [connected-van.com](https://connected-van.com).

Built with [Docusaurus 3](https://docusaurus.io/).

## Local Development

```bash
npm ci
npm start
```

Starts a local development server with live reload.

## Production Build

```bash
npm run build
```

Generates the static site into `build/` and validates all internal links (`onBrokenLinks: 'throw'`).

## Deployment

Pushing to `main` automatically builds and publishes the site via GitHub Actions (`.github/workflows/deploy.yml`). The custom domain (`connected-van.com`) is preserved via `static/CNAME`.
