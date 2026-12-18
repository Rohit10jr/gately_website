# Gately Website

Marketing site for **Gately**, a privacy-first visitor management system.
Live at https://gately-website.vercel.app.

Built with React 18, TypeScript, Vite, Tailwind CSS and TanStack Router.

This is a demo site: forms (contact, newsletter, sign-up) only respond in the
browser and never store or send data, and there is no analytics.

## Getting started

```powershell
npm install
npm run dev             # http://localhost:3000
```

Optional: set `$env:NODE_ENV="local"` before `npm run dev` to wrap pages in the
`AppLayout` from `src/components/Home/Main.tsx`.

## Scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the dev server                              |
| `npm run build`   | Type-check and build to `dist`                    |
| `npm run preview` | Preview the production build                      |
| `npm run lint`    | Check code with ESLint                            |
| `npm run knip`    | Find unused files, exports and dependencies       |

If `npm run knip` fails with "Array buffer allocation failed" (low memory), run
it with `KNIP_DISABLE_RAW_TRANSFER=1` set.

## Structure

```
src/
  routes/       File-based routes (TanStack Router; routeTree.gen.ts is generated)
  components/   Landing pages, layouts and shared UI
  assets/       Images and SVGs
public/         Files served as-is (favicon)
```

## Deployment

Static SPA. Deployed on Vercel (`vercel.json`); a `Caddyfile` is included for self-hosting.
