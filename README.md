# Gately Website

[![CI](https://github.com/Rohit10jr/gately_website/actions/workflows/ci.yml/badge.svg)](https://github.com/Rohit10jr/gately_website/actions/workflows/ci.yml)

Marketing site for **Gately**, a privacy-first visitor management system.
Live at https://gately-website.vercel.app.

Built with React 18, TypeScript, Vite, Tailwind CSS and TanStack Router.
Light and dark theme: it follows the device setting until the visitor picks one
with the toggle in the header (colour tokens in `src/index.css`).

This is a demo site: forms (contact, newsletter, sign-up) only respond in the
browser and never store or send data, and there is no analytics.

## Getting started

```powershell
npm install
npm run dev             # http://localhost:3000
```

## Scripts

| Command                   | Description                                             |
| ------------------------- | ------------------------------------------------------- |
| `npm run dev`             | Start the dev server                                    |
| `npm run build`           | Type-check and build to `dist`                          |
| `npm run preview`         | Preview the production build                            |
| `npm run lint`            | Check code with ESLint                                  |
| `npm run knip`            | Find unused files, exports and dependencies             |
| `npm run format`          | Format all files with Prettier (sorts Tailwind classes) |
| `npm run format:check`    | Report files that aren't formatted                      |
| `npm run storybook`       | Start Storybook on http://localhost:6006                |
| `npm run build-storybook` | Build a static Storybook to `storybook-static`          |

If `npm run knip` fails with "Array buffer allocation failed" (low memory), run
it with `KNIP_DISABLE_RAW_TRANSFER=1` set.

To map which components each page uses, run `node docs/scripts/route-map.mjs`.
It writes the map to `docs/ROUTE_MAP.md`.

## Storybook

Storybook shows components on their own, outside the site's pages:

```powershell
npm run storybook       # http://localhost:6006
```

Switch between the light and dark theme with the paintbrush button in the
toolbar (dark by default). Stories live next to their component as
`*.stories.tsx`; the setup is in `.storybook/`.

## Inspecting components

With the React Developer Tools extension, run `npm run dev`, open the page and
use the **Components** tab in Chrome DevTools (F12). Production builds minify
component names, so use the dev server.

- **Find the component behind something on screen:** click the pointer icon at
  the top-left of the Components tab, then click anything on the page.
- **Search:** type a name like `Logo` to find every place it's rendered.
- **Jump to the code:** select a component and click the `<>` (view source) icon.
- **Hide router clutter:** ⚙ → Components → "Hide components where…", add a name
  filter such as `Match|Outlet|Transitioner`.
- **See what re-renders:** ⚙ → General → "Highlight updates when components
  render", then type in the Contact form and watch which parts flash.

## Structure

```
src/
  routes/       File-based routes (TanStack Router; routeTree.gen.ts is generated)
  components/   Landing pages, layouts and shared UI
  assets/       Images and SVGs
public/         Files served as-is (favicon)
.storybook/     Storybook config (stories sit next to their components)
docs/           Codebase walkthrough (EXPLANATIONS.md), page → component map (ROUTE_MAP.md)
```

## Deployment

Static SPA. Deployed on Vercel (`vercel.json`); a `Caddyfile` is included for self-hosting.
