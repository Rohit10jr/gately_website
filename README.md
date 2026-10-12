# Gately Website

Marketing site for **Gately**, a privacy-first visitor management system.

Built with React 18, TypeScript, Vite, Tailwind CSS and TanStack Router.

## Getting started

```powershell
npm install
$env:NODE_ENV="local"   # optional: local layout, disables analytics
npm run dev             # http://localhost:3000
```

## Scripts

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the dev server           |
| `npm run build`   | Type-check and build to `dist` |
| `npm run preview` | Preview the production build   |

## Structure

```
src/
  routes/       File-based routes (TanStack Router; routeTree.gen.ts is generated)
  components/   Landing pages, layouts and shared UI
  assets/       Images and SVGs
```

## Deployment

Static SPA. Deployed on Vercel (`vercel.json`); a `Caddyfile` is included for self-hosting.
