# NOVA Landing Page

A responsive SaaS landing page built with React, TypeScript, Vite and Tailwind CSS.

## Run locally

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

The included GitHub Actions workflow deploys the site automatically whenever code is pushed to `main`.

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Upload/commit the project files to the `main` branch. The workflow will build and publish the site.

The Vite base path is configured for the repository name `nova-landing`.
