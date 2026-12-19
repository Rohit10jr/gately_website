# How this codebase works

Notes from a full walkthrough of the Gately website (forked from DataLine's frontend and cleaned up, Oct–Dec 2026). Each "Walkthrough" block describes the code **as found**, then an **Outcome** with what changed.

## Big picture
Static React SPA (single-page app): React 18 + TypeScript + Vite + Tailwind + TanStack Router, hosted on Vercel. It's a demo marketing site: forms respond in the browser only and nothing is stored or sent; there's no analytics.

1. **Node (your machine or Vercel's build)**: config files turn `src/` into `dist/`.
2. **Vercel servers**: send `dist/` to visitors (rules in `vercel.json`).
3. **Browser**: downloads and runs the bundle; React builds the page.

- The browser doesn't compile anything; TS → JS, JSX and Tailwind → CSS all happen at build time.
- Compression: minified by Vite at build; gzip/Brotli by Vercel when served.
- Tree-shaking: only imported package code ends up in the bundle.
- `dependencies` = imported by browser code; `devDependencies` = build/dev tools. Vite bundles whatever is imported either way.
- ESLint and knip are not part of the build; they run only locally.

| | `npm run dev` | `npm run build` |
|---|---|---|
| Purpose | Develop with instant reload | Final optimised files |
| Does | Serves `src/` converted on the fly, port 3000 | `tsc` type-check, then Vite bundles into `dist/` |
| Output | Nothing on disk | `dist/` |

## Coverage
Every file has been walked through, in this order: root configs → build output / node_modules → `src` root → routes → components → assets.

| Area | Files | Explained in | Cleaned in |
|---|---|---|---|
| Root configs | vite.config, tsconfig, tailwind, postcss, eslint.config.js, .prettierrc, package.json + lock, vercel.json, Caddyfile, index.html, .gitignore, knip.json | Root files, Key concepts, Packages | PR #1, #2 |
| Tooling folders | dist/, node_modules/ (.bin, .vite, @scopes), .tanstack/ | dist/, node_modules/, TanStack Router | — |
| src root | main, App, routeTree.gen, index.css, vite-env.d.ts | Block 1 | PR #1, #4, #5 |
| Routes | __root, _landing, index, signup, about, contact, faq, pricing, privacy, terms, blog, blog/index, blog.$slug | Block 1 | PR #4 |
| Building blocks | 4 Layouts backgrounds, Logo, Catalyst table/link (removed), ImageWithFallback | Block 2 | PR #5 |
| Shared | Header, Footer, NotFound, EmailSignupForm | Block 2 | PR #5, #6 |
| Home page | Landing, Landing.css (removed), LogoCarousel, WorkflowSection, FeatureComparisonTable + features.json, TestimonialSection, InstallSection | Block 3 | PR #6 |
| Other pages | About, Pricing, Contact + Contact.css, FAQPage, Blog, BlogPost, blogData, GetStarted, Privacy, Terms | Block 4 | PR #7 |
| Assets | src/assets, public/ | dist/ | PR #2 (30 images), favicon |

**Concept index:** routing, `<Link>` vs `<a>`, type-checked links → Block 1 · `createContext`/`useContext`, `useRef`/`useEffect`, `autoAnimate`, `forwardRef` → Block 2 (Catalyst) · event → state → re-render → Block 2 (ImageWithFallback) · `dangerouslySetInnerHTML` → Block 3 · CSS animations, `animation-play-state` → Block 3 (Landing.css, LogoCarousel) · timers, cleanup, updater functions, `key` remount trick, `useCallback` → Block 3 (TestimonialSection) · controlled vs uncontrolled inputs, styling third-party components → Block 4 (Contact) · grid-rows height animation, computed keys → Block 4 (FAQPage) · `motion` animations, Tailwind dynamic-class trap → Block 4 (GetStarted) · annotations / `interface` / `type` / `Record` → TypeScript concepts.

## Root files
| File | One line |
|---|---|
| `README.md` | Stack, scripts, structure, deployment, inspecting components |
| `index.html` | The one HTML page; theme script (sets `class="dark"` before first paint); meta/SEO tags; favicon; loads `src/main.tsx` |
| `vite.config.ts` | Vite settings: port 3000, `host: true` (also reachable from other devices on the network), router plugin, React plugin, aliases via `resolve.tsconfigPaths` |
| `tsconfig.json` | TypeScript rules + the only copy of the `@` / `@components` aliases; also checks `vite.config.ts` |
| `tailwind.config.js` | Files to scan for classes + `darkMode: "class"` + theme colour tokens + custom font / animations (`fade-in`, `logo-scroll`) / blur |
| `postcss.config.js` | Runs Tailwind + autoprefixer over CSS at build |
| `eslint.config.js` | ESLint 10 flat config (standard Vite setup: recommended + TypeScript + hooks + react-refresh) |
| `knip.json` | knip config (adds `docs/scripts/*.mjs` as entry files) |
| `.prettierrc`, `.prettierignore` | Prettier settings (Tailwind class sorting, `endOfLine: auto`) and files it skips |
| `package.json` | Packages + scripts you maintain |
| `package-lock.json` | Exact installed versions; generated; commit it |
| `vercel.json` | Rewrite every URL to `index.html` so `/about` etc. work |
| `Caddyfile` | Same SPA serving for the Caddy web server (self-hosting option); unused, kept |
| `.gitignore` | `node_modules`, `dist`, `.env`, `.tanstack`, … |

## Key concepts
- **Vite**: dev server + bundler. Without its config the build fails (aliases not resolved).
- **Aliases** (`@`, `@components`): import shortcuts. TypeScript reads them from `tsconfig.json`; Vite 8 reads the same with `resolve.tsconfigPaths: true` (before Vite 8 this needed the `vite-tsconfig-paths` plugin).
- **tsconfig parts**: `compilerOptions` = how to check; `include`/`exclude` = which files; `references` = link to another tsconfig (no longer used: `tsconfig.node.json` was merged in).
- **moduleResolution `bundler`**: modern setting; the old `Node` setting couldn't resolve package `exports` like `@tanstack/router-plugin/vite`.
- **Autoprefixer**: adds `-webkit-` etc. prefixes for target browsers (default browserslist).
- **ESLint vs TypeScript**: TS checks types; ESLint checks bug-prone patterns/style.
- **Storybook**: catalogue to view components in isolation (`*.stories.tsx`, port 6006). Storybook 11, see "Storybook" below.
- **Lint options**: (1) in the build: blocks deploys; (2) GitHub Actions CI: recommended; (3) pre-commit hook (husky): fastest, skippable.

## Windows gotcha: `D:\` vs `d:\` (drive-letter case)
Windows treats `D:\02_Personal\…` and `d:\02_Personal\…` as the same folder, but some tools compare paths as plain text and think they differ. VS Code opens this workspace as lowercase `d:\`, so its terminals start there.

| Where it bit us | Symptom | Fix |
|---|---|---|
| `vite-tsconfig-paths` 4.3.2 (build) | `npm run build` from `d:\` failed: "Rollup failed to resolve import @components/…" (file seen as outside the project, aliases skipped) | Upgraded to 6.1.1: builds from `d:\` and `D:\` byte-identical. Since Vite 8 the plugin is gone; the built-in `resolve.tsconfigPaths` also builds from both |
| Vite dev server + inline `<script type="module">` in index.html | Red overlay "No matching HTML proxy module found … index.html?html-proxy" when dev runs from `d:\` | Removed the unused inline `import 'flowbite'` script |
| Claude Code's built-in worktree isolation for agents | Refused: "git resolves its working tree to D:/…" (created as `d:/…`) | Created the worktree manually with an uppercase path outside the repo (`git worktree add -b <branch> D:/…/gately_visitor_ui-blockN <base>`) |

Rule of thumb: if a tool behaves oddly, check whether the path starts `d:` or `D:` (e.g. open the terminal with `cd D:\02_Personal\…`). Vercel (Linux) is never affected.

## Packages and tools (one-liners)
Checked against `package.json` after the Vite 8 / ESLint 10 upgrade and the Storybook setup: 11 dependencies, 24 devDependencies. Every installed package appears below exactly once.

**App code (bundled into the site)**
| Package | What it is / where used |
|---|---|
| `react`, `react-dom` | UI library; `react-dom` mounts it into `#root` (main.tsx) |
| `@tanstack/react-router` | File-based, type-safe routing: `createRouter`, `<Link>`, `Outlet`, `useParams` |
| `@headlessui/react` | Unstyled accessible components; Header's mobile menu `Dialog` / `DialogPanel` |
| `@heroicons/react` | SVG icons from the Tailwind team (most pages) |
| `lucide-react` | Another icon set; only `/signup` (GetStarted) |
| `motion` | Animation library (formerly framer-motion); only `/signup` |
| `react-scroll` | Smooth scroll to a section by id/name; Header's `#hash` effect (blog "On this page", `/#install`) |
| `react-international-phone` | Phone input with country picker; Contact page (flag images load from cdnjs) |

**Build tooling**
| Package | What it is |
|---|---|
| `vite` | Dev server + bundler (`src/` → `dist/`); v8 bundles with Rolldown and reads the tsconfig aliases itself (`resolve.tsconfigPaths`) |
| `@vitejs/plugin-react` | Vite plugin: React Fast Refresh + JSX transform |
| `@tanstack/router-plugin` | Vite plugin that generates `src/routeTree.gen.ts` from `src/routes/` |
| `typescript` | Type checker (`tsc` in `npm run build`); never shipped |
| `tailwindcss` | Utility classes → CSS at build; config in tailwind.config.js |
| `@tailwindcss/forms` | Tailwind plugin: sane default styles for inputs/selects |
| `postcss`, `autoprefixer` | CSS pipeline that runs Tailwind / adds browser prefixes |

**Type definitions (types only, no code)**
| Package | Types for |
|---|---|
| `@types/react`, `@types/react-dom` | React APIs, JSX, `React.ImgHTMLAttributes` etc. |
| `@types/node` | Node built-ins (used by config files / tooling) |
| `@types/react-scroll` | react-scroll (it ships no types itself) |

**Code quality**
| Package | What it is |
|---|---|
| `eslint` | Linter (`npm run lint`, flat config `eslint.config.js`) |
| `@eslint/js` | ESLint's own recommended rules |
| `typescript-eslint` | Lets ESLint read TypeScript/TSX + TypeScript-aware rules (one package; replaced the separate parser and plugin) |
| `globals` | List of browser globals (`window`, `document`) so ESLint knows they exist |
| `eslint-plugin-react-hooks` | Rules of hooks (dependency lists, no hooks in conditions) |
| `eslint-plugin-react-refresh` | Warns when a file's exports would break Fast Refresh |
| `knip` | Finds unused files/exports/dependencies (`npm run knip`, config `knip.json`; low memory: `KNIP_DISABLE_RAW_TRANSFER=1`) |
| `prettier` | Code formatter (`npm run format` / `format:check`, config `.prettierrc`) |
| `prettier-plugin-tailwindcss` | Prettier plugin that sorts Tailwind class names into a standard order |
| `eslint-plugin-storybook` | Storybook's lint rules for `*.stories.tsx` and `.storybook/main.ts` |

**Storybook (component catalogue, never in the site build)**
| Package | What it is |
|---|---|
| `storybook` | Storybook itself: the `storybook dev` / `build` commands, the UI, and `storybook/test` for play functions |
| `@storybook/react-vite` | Framework: renders React stories and builds them with the project's own Vite config |
| `@storybook/addon-themes` | Toolbar light/dark switch; puts the `dark` class on `<html>` (replaces `storybook-tailwind-dark-mode`) |
| `@storybook/addon-docs` | Docs page per component (`tags: ["autodocs"]`) |

**Services, hosting and developer tools (not npm packages)**
| Name | What it is |
|---|---|
| Vercel | Hosting: builds on every push, serves `dist/`, preview deploy per PR (one project; two duplicates were deleted) |
| Caddy | Web server; `Caddyfile` is an unused self-hosting option (kept) |
| GitHub + `gh` CLI | Repo `Rohit10jr/gately_website`; PRs, checks, topics, releases from the terminal |
| rsms.me | Serves the Inter font (index.html) |
| cdnjs.cloudflare.com | Serves the country flag images for Contact's phone input (external request; kept) |
| React Developer Tools | Browser extension: Components tab shows the live component tree (README "Inspecting components") |
| `docs/scripts/route-map.mjs` | Our own script: page → component map → `docs/ROUTE_MAP.md` |

**Removed during the cleanup**
| Name | What it was / why removed | When |
|---|---|---|
| Tauri, Electron (`vite-plugin-electron`) | Desktop-app frameworks (DataLine is a desktop app) | PR #1 |
| Umami | Web analytics; reported to DataLine's account | PR #1 |
| listmonk | Newsletter server; email form posted to DataLine's | PR #1 |
| `@tanstack/react-query` | Server-data caching for DataLine's API; no queries here | PR #1 (setup), PR #2 (package) |
| `@supabase/*` (3) | Hosted auth/database | PR #1 |
| `axios`, `@microsoft/fetch-event-source` | HTTP calls / streaming chat responses | PR #1 |
| `chart.js`, `react-chartjs-2` | Charts of SQL results | PR #1 |
| `prettier-sql`, `prism-react-renderer`, `react-syntax-highlighter` (+ types) | Format/highlight SQL | PR #1 |
| `react-router-dom` | Second router; TanStack Router is used | PR #1 |
| `flowbite-react`, `framer-motion`, `headlessui@0.0.0`, `lodash`, `buffer` | Unused UI lib / old motion name / empty placeholder / utilities | PR #1 |
| `react-ga4`, `react-phone-number-input` | Google Analytics / unused phone input | PR #1 |
| `@vheemstra/vite-plugin-imagemin`, `@tanstack/router-devtools`, `@tanstack/eslint-plugin-query` | Never wired up | PR #1 |
| `postcss-import` | PostCSS plugin; no `@import` used | PR #1 |
| `flowbite` | Tailwind component JS loaded in index.html, never used; caused the `d:` dev overlay | PR #2 |
| `notistack` | Toast provider, never used | PR #2 |
| Catalyst (copied-in Tailwind UI kit) + `clsx`, `@formkit/auto-animate`, `simplebar-react` | Only used by the comparison table | PR #5 |
| ui-avatars.com | External service for the blog author avatar; replaced by a local "GT" badge | PR #7 |
| Storybook 8 packages (9) + `storybook-tailwind-dark-mode` | Only accept Vite ≤ 6; blocked the Vite 8 upgrade. Set up fresh on Storybook 11 (see "Storybook") | Vite 8 PR |
| `vite-tsconfig-paths` | Vite 8 reads tsconfig aliases itself (`resolve.tsconfigPaths: true`); works from `d:\` too | Vite 8 PR |
| `@rollup/rollup-linux-x64-gnu` | Linux Rollup binary for Vercel; Vite 8 uses Rolldown | Vite 8 PR |
| `@typescript-eslint/parser` + `eslint-plugin`, `.eslintrc.cjs` | Replaced by `typescript-eslint` + `eslint.config.js` (ESLint 10) | Vite 8 PR |

## TanStack Router
- File-based routing: each file in `src/routes/` is a route (`index.tsx` = `/`, `_landing/about.tsx` = `/about`).
- `_landing` prefix = layout route with no URL segment.
- Vite plugin generates `src/routeTree.gen.ts` (never edit by hand).
- `.tanstack/tmp/`: plugin's temp folder for writing the route tree safely; gitignored.
- A route file without a `Route` export is skipped with a warning (was the case for the deleted `blog/$slug.tsx` stub).
- `location.hash` has **no** leading `#` (router-core `router.js`: `hash.slice(1)`).

## src root
| File | One line |
|---|---|
| `main.tsx` | Entry: mounts `<App />` into `#root`, imports `index.css`, StrictMode |
| `App.tsx` | Creates the router and renders `<RouterProvider>`; no other providers |
| `routeTree.gen.ts` | Generated route map + route types |
| `index.css` | Tailwind directives, theme colour tokens (light + dark values), page background and scrollbar colour, the background blob animation (`complex-animation`) |
| `vite-env.d.ts` | Vite types (image imports, `import.meta.env`) |

Folders: `routes/` (pages by URL), `components/` (UI), `assets/` (images).

## Walkthrough: Block 1 (startup + routing)

### Load order
`index.html` → `main.tsx` (+ `index.css`) → `App.tsx` (router) → `routeTree.gen.ts` → `__root` → `_landing` → page route → page component.

### main.tsx
- Loaded by `<script type="module" src="./src/main.tsx">` in index.html.
- `import "./index.css"`: side-effect import → global stylesheet.
- `getElementById("root")` + guard → `createRoot(root).render(<App />)`: React controls everything inside `#root`.
- `<React.StrictMode>`: dev-only; renders/effects run twice to expose bugs (so logs can appear twice). No effect in production.

### App.tsx
- `createRouter({ routeTree, scrollRestoration: true })`: one router, created at module level (not per render). `scrollRestoration` restores scroll on Back, top on new pages.
- `declare module … interface Register { router: typeof router }`: types only; makes `<Link to>` and `useParams` check against the real routes.
- `<RouterProvider router={router} />`: renders the route chain matching the URL.

### TanStack Router vs React Router (react-router-dom)
| React Router | TanStack Router |
|---|---|
| `<BrowserRouter>` + `<Routes>` | `createRouter` + `<RouterProvider>` |
| `<Route path element>` in JSX | One file per route in `src/routes/`, collected into `routeTree.gen.ts` |
| `<Outlet />` | `<Outlet />` (same idea) |
| `<Link to>` | `<Link to>`, type-checked |
| `useParams()` | `Route.useParams()`, typed |
| `<ScrollRestoration />` | `scrollRestoration: true` |
| Pathless layout route | File starting with `_` |

### `<Link>` vs `<a href>`
- `<Link to="/about">`: the router swaps the page in place; instant, no reload.
- `<a href="/about">`: full browser reload (re-fetch index.html, React restarts, flash). Not type-checked.
- The site mixed both; internal links were converted to `<Link>` in blocks 2–4 (`mailto:` links stay `<a>`).

### How tsc catches broken links
- Not "tsc compares file names". Two steps: (1) the plugin reads `src/routes/` file names and writes `routeTree.gen.ts`, including a union type of valid URLs; (2) `tsc` checks every `<Link to>` against that union. It **reports** errors (build fails); it doesn't fix them. VS Code autocompletes valid routes.
- Catches: `to="/abuot"`, missing `params` for `/blog/$slug`.
- Can't catch: plain `<a href>`, links inside HTML strings, whether a slug value exists (BlogPost shows "Post not found").
- Rename a route file → plugin regenerates → old `to=` values fail `tsc` until updated.

### routeTree.gen.ts sections
| Lines | What |
|---|---|
| 1–9 | Generated-file headers; `@ts-nocheck` + `eslint-disable` skip checking this file itself |
| 11–23 | Import each route file's `Route` under a unique name (`…RouteImport`) |
| 25–83 | `.update({ id, path, getParentRoute })` per route: adds where it sits in the tree. `id` = unique name (full id joins parents, e.g. `/_landing/terms`); `path` = URL segment relative to parent; `getParentRoute` is a function so parents can be resolved lazily; `as any` skips checks (real types declared below) |
| 85–124 | Three type lookup tables of the same routes: `ByFullPath` (full URL incl. layouts; `/blog` = layout, `/blog/` = list), `ByTo` (link destinations; `/blog` = list), `ById` (unique ids incl. `__root__`, `/_landing`) |
| 125–166 | `FileRouteTypes`: bundles the 3 tables + their keys as string unions (`to`, `fullPaths`, `id`); attached via `._addFileTypes<FileRouteTypes>()` (line 306). The `to` union is what `<Link to>` is checked against |
| 167–171 | `RootRouteChildren`: root's direct children (Index, Landing, Signup) |
| 173–260 | `declare module … FileRoutesByPath`: one entry per route file (id, path, fullPath, parent). Makes each route file's `createFileRoute("…")` string and its `useParams()` typed |
| 262–306 | Assemble the real tree bottom-up and export `routeTree` |

Parents: `rootRouteImport` = `__root.tsx` (top, Outlet + NotFound); `LandingRoute` = `_landing.tsx` (pathless layout: Header + page + Footer via `SiteLayout`); `LandingBlogRoute` = `_landing/blog.tsx` (`/blog` layout). `$slug` = dynamic URL segment. `blog.$slug.tsx`: the dot means "nested under blog" without a folder.

### Route files (13)
- Pattern (9 files): `createFileRoute("<id>")({ component: X })`. Route files only connect a URL to a component; pages live in `components/Landing/`.
- `__root.tsx`: `component: Outlet`, `notFoundComponent: NotFound`.
- `_landing.tsx`: pathless layout; renders `<SiteLayout><Outlet /></SiteLayout>` (as found: no component, grouping only).
- `_landing/blog.tsx`: `component: () => <Outlet />` (redundant but harmless; no component would do the same).
- `_landing/blog/index.tsx`: id ends in `/` = index child of `/blog`.
- `_landing/blog.$slug.tsx`: only route with logic; `Route.useParams()` → `<BlogPost slug={slug} />`; named function `BlogPostRoute` so DevTools shows a readable name.
- As found, Header/Footer were rendered by each page instead of once in `_landing`. Now `SiteLayout` (Layouts) renders them once (see "Layout and backgrounds" below).

### vite-env.d.ts
- `/// <reference types="vite/client" />`: types only. Lets TypeScript accept image/CSS imports (`import x from "./a.png"` → URL string) and `import.meta.env` / `import.meta.hot`. Without it ~20 files fail `tsc`.

### Outcome (PR #1, #4)
- `queryClient.ts`, `env.d.ts`, the `NODE_ENV=local` switch and `Home/Main.tsx` (DataLine's sidebar layout) removed; `App.tsx` is just the router; `__root` renders `Outlet` + `NotFound`.

## Walkthrough: Block 2 (building blocks + shared)

### Layouts backgrounds (decorative only, Tailwind UI patterns)
| Component | Draws | Used |
|---|---|---|
| `BackgroundLayout` | faint 100px grid + few filled squares + blurred animated blob; self-closing | Home hero, Blog, 404 |
| `BackgroundHighlight` | blob only; wrapper | Home ×2 |
| `SquareBackground` | 200px grid + blob; wrapper | Home ("Invite, Check-in…") |
| `SquareBackgroundInverted` | grid only, fades from bottom-right; wrapper | Home (newsletter) |

- `absolute inset-0 -z-10` = behind content; parent `relative isolate` keeps it inside the section.
- `mask-image: radial-gradient(…)` fades the grid; blob = gradient div + `clipPath: polygon` + `blur-3xl` + `opacity-20`; `aria-hidden`.
- SVG pattern ids are page-global, so each component has its own long id.
- **Self-closing vs wrapper:** `BackgroundLayout` only draws `absolute -z-10` layers and relies on its *parent* having `relative isolate` (content is a sibling). The other three render the `relative isolate` div themselves and put `{children}` inside. Wrapper style is safer (self-contained); likely copied from different Tailwind UI templates.
- **Worked by accident:** the blob's motion class `complex-animation` lived in `Landing.css` (home only) yet moved on Blog and 404 too, only because routes aren't code-split. `sm:pt-35` was a no-op (Tailwind's scale jumps 32 → 36). The blob is copied in several files.
- **Now merged** into one `DecorativeBackground` (see "Layout and backgrounds" below).

### Catalyst (`table.tsx` + `link.tsx`)
- Catalyst = Tailwind UI's paid copy-in React kit. DataLine extended the table for SQL results (`autoAnimate`, `SimpleBar`, `maxRows`). Only use here: the home comparison table (10 static rows).
- 6 exports: `Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeader`, `TableCell`.
- `createContext` defines a context + defaults; `<X.Provider value>` supplies values; `useContext(X)` reads the nearest value. `Table` published `{bleed, dense, grid, striped}` once and every cell read it (no prop drilling).
- `clsx(...)` joins class names, skipping false values.
- `useEffect` + `autoAnimate(bodyRef.current, { duration: 300 })`: `useRef` points at the DOM div; the effect runs once after render (a ref never changes); auto-animate animates **direct children** being added/removed. Did nothing here: rows never change, and the div's only child was `<table>` (rows are 3 levels deeper).
- `link.tsx`: Catalyst's placeholder link (plain `<a>` wrapped in Headless UI `DataInteractive`, which adds `data-hover/focus/active`). `forwardRef` passes the parent's `ref` to the `<a>` (needed in React 18). Props type = `{ href: string } & ComponentPropsWithoutRef<'a'>`. Never rendered here.
- `darkMode: "class"` (tailwind.config.js) = apply `dark:` styles only when a parent has class `dark`; `class="dark"` on `<html>` turned that on permanently. Only the table used `dark:`.

### ImageWithFallback
- `<img>` that swaps to a grey placeholder (inline base64 SVG data URI) if loading fails: `onError` → `setDidError(true)` → re-render (event → state → re-render).
- Props typed `React.ImgHTMLAttributes<HTMLImageElement>` = every valid `<img>` attribute; the generic types event handlers' element. `...rest` passes the remaining props through.
- Only used on `/signup` for the bundled `kiosk.webp`. Standard Figma Make helper.

### Header
- Fixed blurred bar (`fixed top-0 z-50 backdrop-blur-sm`); desktop nav at `lg`+, mobile bar + hamburger below.
- Mobile menu: Headless UI `Dialog`; `mobileMenuOpen` state; `onClose` fires on Esc / outside click; the Dialog handles focus trapping.
- `navigation` array feeds both desktop and mobile menus.
- Scroll `useEffect` on `[location]`: if the URL has a `#hash` → wait 100 ms → react-scroll `scroller.scrollTo(id, { duration 500, offset -150 for the fixed header, easing })`. As found it also had `else window.scrollTo(0, 0)`.
- As found: logo and mobile items were `<a>` (full reloads); "Get Started Free" button copied 3×; `Dialog.Panel` (Headless UI v1 syntax).

### Footer
- Link columns (Support / Company / Legal); `aria-labelledby` + sr-only `<h2>`; `role="list"` restores list semantics in Safari when bullets are removed. As found: 3 copied column blocks, `<a>` links, hard-coded year.

### NotFound
- `__root`'s `notFoundComponent`: Header + `BackgroundLayout` section (`overflow-hidden` stops the glow causing sideways scroll) + big "404" + "Page not found" + `<Link>`s home/contact + Footer.
- Soft 404: the Vercel rewrite returns HTTP 200 for unknown URLs (SPA limitation).

### EmailSignupForm
- Props `title`, `description`. `preventDefault` stops browser navigation; `setSubmitted(true)` swaps the form for "Thanks for subscribing!". Nothing stored/sent.
- `type="email"` + `required`: browser validates before `onSubmit`; sr-only label; `autoComplete="email"`.

### Outcome (PR #5)
- Header's `else window.scrollTo(0, 0)` broke the router's Back-button restore (scrollY 0 → 1500 after removing it). The hash branch was kept.
- Hash scroll had never worked: TanStack's `location.hash` has no `#`, so `.substring(1)` cut the first letter. Fixed.
- Blog posts got "On this page" links (`<Link … hash={id} hashScrollIntoView={false} resetScroll={false}>`) so react-scroll does the easing with the header offset. react-scroll finds targets by `id` too.
- Header/Footer links → `<Link>` (mobile menu closes on click); one `GetStartedButton`; `DialogPanel`; Footer columns from one array; year via `new Date().getFullYear()` (not state, so no `useImmer`: it runs in the browser on each load and rolls over by itself).
- Catalyst replaced by a plain table (same look); `clsx`, `@formkit/auto-animate`, `simplebar-react`, the `@catalyst` alias and `darkMode` removed; `complex-animation` moved to `index.css`. JS 657 → 608 KB, CSS 68 → 63 KB.

## Walkthrough: Block 3 (home page)

### Landing.tsx
Order: Header → hero (`BackgroundLayout`, h1, 2 badges, dashboard screenshot) → `LogoCarousel` → feature 1 (`BackgroundHighlight`) → `WorkflowSection` → feature 2 (`SquareBackground`, kiosk) → comparison (`FeatureComparisonTable`) → `TestimonialSection` → `InstallSection` → `EmailSignupForm` + `Footer` (`SquareBackgroundInverted`). Outer `overflow-hidden` stops blobs/wide images causing sideways scroll.

- **CohortData / selectedCohort** (as found): DataLine's A/B test of landing copy (random cohort + Umami tracking). Only one cohort, nothing random → pure indirection.
- **`dangerouslySetInnerHTML={{ __html: str }}`**: sets the element's inner HTML from a string (like `innerHTML`); tags become real elements; skips React's escaping (XSS risk with user input). Used 4× here (+2 in EmailSignupForm); only 2 strings held HTML (`<br>`, an `<a href="/faq">`).
- As found: section titles were `<p>`; hero `width/height` (2432×1442) didn't match the real 1344×545, so the page jumped on load; feature-1 alt text was DataLine's.

### Animations (Landing.css, now in index.css / tailwind.config.js)
- **Blob drift** (`smoothAnimation` / `.complex-animation`): a blurred, faint blue → indigo gradient div moving ±150px and tilting ±6° over 32 s, back to start → seamless loop.
- **`logo-scroll`**: `translateX(0 → -50%)` over 30 s, linear, infinite. Seamless because the logo list is rendered twice; −50% = exactly one copy.

### LogoCarousel
- 7 SVG imports (URL strings) → `logos` → `duplicated = [...logos, ...logos]`; gradient overlays fade the edges (`pointer-events-none`); `brightness-0 invert` makes every logo white; keys `${name}-${index}` (names repeat).
- Pause on hover (as found): `onMouseEnter/Leave` set `e.currentTarget.style.animationPlayState` = `"paused"/"running"` (CSS `animation-play-state`). The browser freezes and resumes from the same point; JS only flips the switch. CSS-only equivalent: `hover:[animation-play-state:paused]`.

### WorkflowSection
- `steps` array → `<h2>` + lazy-loaded illustration (`gately_workflow.webp`, 68 KB; was a 728 KB PNG) + 6 cards (`grid-cols-2 sm:3 lg:6`) with a number badge on the border and `<h3>` titles.
- `<step.icon />`: JSX treats a dotted name as a component, so no `const Icon = step.icon` is needed.

### FeatureComparisonTable + features.json
- JSON imported via `resolveJsonModule`; TS infers `your_product: boolean | string`.
- `renderEntry`: `true` → green check; string → amber label ("Coming soon"); else grey dash. Uses `input === true` because "Coming soon" is truthy.
- Data-driven: edit the JSON, no code change. Key `your_product` is a template leftover (kept).

### TestimonialSection
- State `active` (index) + `paused`; `t = testimonials[active]` drives everything.
- Timer effect on `[paused, active]`: `setInterval` → `setActive(prev => (prev + 1) % length)` (updater avoids stale closures; `%` wraps 2 → 0); cleanup `clearInterval` before every rerun/unmount. Because `active` is a dependency, each change restarts a fresh timer, so clicking a dot gives a full interval.
- `key={active}` on blockquote/figcaption forces a remount so `animate-fade-in` replays on each change.
- Stars: `Array.from({ length: t.stars }).map((_, i) => …)` (`_` = unused param; an index key is fine for static items).
- Dots: one `<button>` per testimonial, `onClick={() => goTo(i)}` (arrow so it isn't called during render), `aria-label`; active dot wider + green; `transition-all` animates width/colour.
- `useCallback(fn, [])` returns the same function object every render; it only matters for memoized children or effect dependencies. Kept (harmless).

### InstallSection
- `highlights` array; card stacked on mobile, row from `lg` with the big `Logo size="lg"`; `<h2>`; one `<Link to="/signup">` CTA; `id="install"` is the `/#install` scroll target.

### Outcome (PR #6, plus `4bfdf24`)
- Copy written as JSX (no cohort data, no `dangerouslySetInnerHTML`); FAQ link via `<Link>`; section titles `<h2>`; hero 1344×545 (no jump); single `id="install"` target.
- Carousel: `animate-logo-scroll` (tailwind.config.js) + CSS hover pause + `motion-reduce:animate-none`; Landing.css deleted.
- Testimonials: pause on keyboard focus, no auto-rotation under reduced motion, decorative quote `aria-hidden`; rotate every 3 s.
- InstallSection text aligns at `lg` like its column.

## Walkthrough: Block 4 (other pages)

### About
- Static: `stats` (3) + `values` (4) arrays, 4 "principle" cards, "Our values", "Our team".
- Stats `<dl>` with `flex-col-reverse`: DOM order label → value (screen readers), visual order value on top. Values: inline `dt`/`dd` read as one sentence.
- As found: main heading `<h2>` (no h1); `lg:grid-cols-4` for 3 stats; 4 copy-pasted cards; indigo icons vs the site's emerald.

### Pricing
- Data: `plans` (Basic $29 / Premium $79 / Enterprise custom), `tableFeatures`, `faqs`. One state `yearly` drives every card's price + "Billed $X / year" (`{a && b && <p/>}`).
- `CellValue`: `=== true` → ✓, `=== false` → −, else the string (TS narrows the last case to `string`). `FaqItem` (as found): its own `open` state per item. Now the shared `Accordion` (see "Shared accordion" below).
- `plan.yearlyPrice!` = non-null assertion.
- As found: self-hosting FAQ answer; trial wording differing from other pages; `<a>` CTAs; no `aria-pressed` / `aria-expanded`; table labels not `<th scope="row">`.

### Contact + Contact.css
- Demo form (`preventDefault` + `submitted`), 2 `mailto:` help cards, shared `fieldCls`. `PhoneInput` (react-international-phone) is controlled (`value`/`onChange`); the other inputs are uncontrolled.
- Contact.css exists because Tailwind can't style a library's internal elements: it overrides via the library's CSS variables + its class names, all scoped under `.gately-phone-wrapper`. Colours are Tailwind grays written as rgb().
- As found: labels not linked to inputs; no `autoComplete`; success text promised a reply though nothing is sent.

### FAQPage
- `interface FAQ` / `FAQSection` describe object shapes (types only); `faqSections: FAQSection[]` makes tsc check all entries.
- `activeSection` (tab) + `openItems` = one open question per category, remembered per tab; the initial value uses a computed key (`{ [faqSections[0].id]: … }`) to open the first question. As found: `Record<string, number | null>` and a `toggleFAQ` doing `{ ...prev, [sectionId]: same ? null : index }`; now `Record<string, number[]>` passed to the shared `Accordion` as `open` / `onOpenChange`.
- Smooth open/close: `grid-rows-[0fr] ↔ [1fr]` + an `overflow-hidden` child (animates to the natural height, which `height: auto` can't). Now inside `Accordion`'s `"plain"` variant.
- As found: content contradicting Pricing (Basic "free", trial, self-hosting, plan-change timing); no tab/accordion ARIA.

### Blog / BlogPost / blogData
- Posts are data: `BlogPost` with `content: BlogContentBlock[]` (paragraph | heading | list), no raw HTML. `getPostBySlug` = `find`.
- Blog: each card is one `<Link to="/blog/$slug" params>`. BlogPost: not-found early return; `headings` via `flatMap` (filter + map in one); `headingId` slugifies; "On this page" nav; blocks rendered by type.
- As found: image map duplicated in 2 files; avatar from ui-avatars.com; bare "Post not found"; no h1 on /blog; `backdrop-blur-xs` (no-op in Tailwind v3).

### GetStarted (/signup)
- Generated by a design-to-code tool (named `App`, light violet theme, lucide icons, `motion`, own logo/footer). Outside `_landing`, so no site Header/Footer.
- State: `isLogin`, `password`, `showPassword`; strength = length/8 %. motion: `initial → animate` entrances, `AnimatePresence mode="wait"` + `key` for signup ↔ login exit/enter, `whileInView` once, infinite float `y: [0, -6, 0]`.
- **Tailwind dynamic-class trap:** the "Weak" label was never red because its class was built at runtime (`replace('bg-', 'text-')`) and Tailwind only generates classes written out in full.
- As found: shadcn tokens (`text-muted-foreground`, `border-border`) that don't exist in this config; dead `href="#"` links; no way back to the site; labels not linked; no reduced motion.
- **Current design (feat/restore-signup-design):** the original split layout is back, because the user preferred it: light `#fafafa` page, intro + features + brands on the left, a white form panel on the right, violet accents, black submit button. It stays light in both themes (no tokens, no `ThemeToggle`). Only the intro comes from the restyle below: `h1` gray-900 with "Not Risks." in emerald-700, paragraph gray-700, `text-4xl sm:text-5xl lg:text-6xl`, and the stagger/rise entrance. Those are the restyle's light-theme values, written as fixed colours so they stay readable when `<html>` has `dark`.
- **Earlier restyle (PR #13, reverted except the intro):** site colour tokens and the emerald accent instead of the fixed violet/grey colours, so it follows light and dark like the other pages. Still standalone (no site Header/Footer): its own top bar with `Logo` linking home and `ThemeToggle`; `DecorativeBackground grid="fine"` plus a static emerald glow (not the animated blob, whose CSS animation ignores reduced motion). Inputs, labels and the card copy Contact (`rounded-lg`, `border-overlay/10`, `bg-surface/70` card); focus rings emerald-600 (light) / emerald-400 (dark).
- **Layout:** one grid. Desktop: intro top left, features + brands bottom left, form card spanning both rows on the right. Mobile: intro, then the form, then features, so the form is no longer ~1000px down.
- **Contrast:** primary button `bg-accent` with white text (emerald-700, 5.5:1) in light and gray-900 text on emerald-400 (9.2:1) in dark; small print uses `muted-foreground` (dark `subtle-foreground`, gray-500, is 3.2–3.7:1 here); strength labels red/amber/emerald-700 in light, -400 in dark. A script checked every visible text element in both themes, in signup, login and all three strength states: lowest 5.25:1 (light), 6.16:1 (dark).
- **Animations (`motion`):** header fades down; intro lines and feature cards rise in with a stagger (`variants` + `staggerChildren`); the card rises in after the intro. Signup ↔ login: the content slides out/in sideways (`AnimatePresence mode="wait"`) while `AutoHeight` (a `ResizeObserver` + animated `height`) resizes the card smoothly instead of jumping. Buttons lift on hover and shrink slightly on press; the eye icon cross-fades; the strength bar animates its width and colour. The kiosk rises into view once, then floats slowly.
- **Reduced motion:** `<MotionConfig reducedMotion="user">` turns off transform animations (slides, rises, the float, hover/press) and keeps opacity fades; `AutoHeight` reads `useReducedMotion()` and resizes instantly.
- Form behaviour unchanged: submit only calls `preventDefault()`, nothing is stored or sent; SSO buttons do nothing; "Forgot password?" still `#`.

### Privacy / Terms
- Plain text. As found: two `<h1>` each ("Effective Date"); spacing via many `<br />`; brand written "gately"; Privacy kept DataLine's "Error Reporting / crash reporting" paragraph.

### Outcome (PR #7, merged `d04bf5e`, plus `6cff683`)
- About: hero `<h1>`; stats `lg:grid-cols-3` (no empty column); principle cards from an array; value icons emerald.
- Contact: labels linked to fields (`useId`, phone via `inputProps`), `autoComplete`; success panel says it's a demo form.
- Blog: each post has an `image` field (no duplicated maps); `/blog` `<h1>`; author is a local "GT" badge (`initials` field, no ui-avatars request); unknown posts get the NotFound-style page.
- Signup: "Weak" label red (full class names), real grey instead of shadcn tokens, Terms/Privacy/FAQ `<Link>`s, site `Logo` (new `nameClassName` prop, default `text-white`) linking home, labels + `autoComplete`, `<MotionConfig reducedMotion="user">`, `App` → `GetStarted`, automatic year. "Forgot password?" still `#` (no page).
- Content consistent with Pricing (Basic $29, 14-day Premium trial for every new account, hosted only, upgrade/downgrade timing); no "self-host"/"on-premise" text left.
- Pricing / FAQ: `<Link>`s, `aria-pressed`, `aria-expanded`, `role="tablist"`/`tab` + `aria-selected`, table `<th scope>`. Privacy: crash-reporting paragraph removed; "Effective Date" `<p>`; "Gately" capitalised.
- `border-r border-white/5` removed from 10 page wrappers.
- FAQ page: `pt-40 lg:-mt-20` → `pt-36`, so the top no longer sits under the fixed header on desktop (label top 80 → 144px vs header bottom 98px); the small "FAQs" label above the heading is then commented out (kept in code).

## TypeScript concepts used in this codebase

### Type annotation vs `interface` vs `type` vs `Record`
| | What it is | Example from this repo | Use it when |
|---|---|---|---|
| **Type annotation** `name: Type` | *Applies* a type to one variable, parameter or return value. Not a definition, just a label. | `const faqSections: FAQSection[] = […]` (FAQPage) · `(props: React.ImgHTMLAttributes<HTMLImageElement>)` (ImageWithFallback) · `(input: boolean \| string)` (renderEntry) | You want TS to check a value against a known type instead of guessing from it |
| **`interface`** | *Defines* a named object shape. Can be extended (`extends`) and re-opened/merged. | `interface FAQ { question: string; answer: string }` · `interface BlogPost {…}` · router's `interface Register` (declaration merging, App.tsx) | Describing object shapes, especially ones others may extend |
| **`type`** alias | *Defines* a name for any type: object shapes **and** unions, primitives, tuples, functions. Can't be re-opened. | `type NavigationItem = { name: string; href: string }` (Header) · `"paragraph" \| "heading" \| "list"` (blog block type) | Unions, combinations, or when you don't need merging. For plain object shapes, `type` and `interface` are interchangeable. |
| **`Record<K, V>`** | A built-in *generic type*: "an object whose keys are `K` and values are `V`", for objects used as lookup tables/dictionaries with keys not known up front. | `useState<Record<string, number[]>>` (FAQPage: category id → open indexes) | Map-like objects with arbitrary keys of one type. For a fixed set of named fields, use an interface/type instead. |

How they combine: an `interface`/`type` *defines* a shape → an *annotation* applies it (`const x: FAQ = …`) → `Record` builds a dictionary of shapes (`Record<string, FAQ>`).

### Related syntax
| Syntax | Meaning | Example |
|---|---|---|
| Generics `<T>` | A type parameter, like a function argument for types | `useState<boolean>(false)`, `Record<K, V>`, `ImgHTMLAttributes<HTMLImageElement>` |
| Union `A \| B` | Either type | `boolean \| string` (features.json cells), `number \| null` |
| Optional field `x?:` | May be missing | `text?: string` (blog blocks) |
| Type inference | No annotation: TS works the type out from the value | `useState(false)` → boolean; JSON imports |
| Narrowing | After a check, TS knows a more specific type | after `=== true` / `=== false`, the rest is `string` (CellValue) |
| `as Type` (assertion) | "Treat this as Type" without checking; compiles away | `e.currentTarget as HTMLDivElement` |
| `value!` (non-null assertion) | "Trust me, not null/undefined" | `find(...)!` (FAQPage) |
| `declare module "pkg" { … }` | Add to a library's types (module augmentation) | `Register` in App.tsx, `FileRoutesByPath` in routeTree.gen.ts |
| `.d.ts` / `/// <reference …>` | Type-only files / pull in a set of types | vite-env.d.ts |

## Layout and backgrounds (feat/layout-and-light-mode)

### SiteLayout (Header + Footer once)
- `components/Layouts/SiteLayout.tsx`: Header, then a `flex min-h-screen flex-col justify-between overflow-hidden bg-background` column holding the page and the Footer. The page's root element is a flex item of that column (`flex-1` fills a short page, as on Blog and the 404 page).
- `routes/_landing.tsx` renders `<SiteLayout><Outlet /></SiteLayout>`, so the nine `_landing` pages (about, blog, blog post, contact, faq, pricing, privacy, terms) no longer import Header/Footer or a page wrapper.
- The 404 page (`NotFound`) is rendered by `__root`, outside `_landing`, so it wraps itself in `SiteLayout`.
- `/` (Landing) keeps its own Header and Footer on purpose: its Footer sits inside the last section's grid background (`DecorativeBackground` fading from the bottom right behind newsletter + Footer), which a shared layout can't reproduce. Moving it would change the look.
- `/signup` stays outside both: no site Header/Footer.
- `overflow-hidden` on the column now applies to every page (before: only Blog and the 404 pages). Privacy/Terms had `h-full` (content overflowed the wrapper; invisible because `<body>` was also gray-900); the layout's `min-h-screen` fixes that, which matters once the background is a theme colour.

### DecorativeBackground (one component for the grid and the glow)
Replaced `BackgroundLayout`, `BackgroundHighlight`, `SquareBackground`, `SquareBackgroundInverted` and the inline glow in About. It draws only absolute `-z-10` layers, so the parent needs `relative isolate` (callers of the old wrapper components now write that div themselves).

| Prop | Values | Was |
|---|---|---|
| `grid` | `"fine"`: 100px cells, white/10 lines · `"coarse"`: 200px cells, white/5 lines · omitted: no grid | BackgroundLayout · SquareBackground(Inverted) |
| `fadeFrom` | `"top-right"` (default) · `"bottom-right"` | mask of SquareBackgroundInverted |
| `blob` | `"hero"`: animated, left of the hero · `"center"`: animated, centred 16rem down · `"top"`: static, top of About (opacity 25) · omitted: none | BackgroundLayout · BackgroundHighlight/SquareBackground · About |

| Used on | Call |
|---|---|
| Home hero, Blog, 404, blog "Post not found" | `<DecorativeBackground grid="fine" blob="hero" />` |
| Home feature 1 + comparison | `<DecorativeBackground blob="center" />` |
| Home "Invite, Check-in…" | `<DecorativeBackground grid="coarse" blob="center" />` |
| Home newsletter + Footer | `<DecorativeBackground grid="coarse" fadeFrom="bottom-right" />` |
| About | `<DecorativeBackground blob="top" />` |

SVG pattern ids come from `useId()` (colons stripped), so instances no longer need hand-written unique ids.

**How "identical" was checked:** a script recorded every leaf element's position, size and computed colours (text, background, border, stroke, fill, mask, filter, opacity) on every page at 1400px and 390px, with animations paused, before and after each step. Tasks 1 and 2 matched exactly, apart from the generated pattern ids and two lazy images that hadn't loaded in the first home-page run. Dark mode after the light-mode change matched too, apart from the new toggle in the desktop Header.

### Shared accordion (Pricing + FAQ)
`components/Layouts/Accordion.tsx` replaced Pricing's `FaqItem` and FAQPage's inline list. Each question is a `<button>` with `aria-expanded` and `aria-controls`; its answer is a `role="region"` with `aria-labelledby` pointing back at the button; ids come from `useId()`. Native buttons give Tab / Enter / Space for free.

| Prop | Values | Pricing | FAQ page |
|---|---|---|---|
| `items` | `{ question, answer }[]` | `faqs` | the active tab's `faqs` |
| `variant` | `"card"`: rounded bordered box, small text, answer appears at once (closed answers get `hidden`) · `"plain"`: divided list, large questions, answer slides open (grid-rows animation, `aria-hidden` when closed) | `"card"` | `"plain"` |
| `multiple` | several answers open at once; default: opening one closes the other | yes | no |
| `open` + `onOpenChange` | open indexes kept by the caller; leave both out and the list keeps its own state, all closed at first | — | per-tab memory, first question open |

- Uncontrolled toggling uses an updater (`setOwnOpen(prev => …)`), so two clicks before a re-render both count (the first version read `open` from the render and lost one of them).
- Items keep index keys: when the FAQ tab changes, the same elements get new text, so an open answer slides shut instead of vanishing (as before).
- Checked identical with the same fingerprint script: `/pricing` and `/faq`, dark and light, 1400px and 390px, initially and after opening/closing items and switching tabs (36 states), apart from the generated ids.
- Neither page had `prefers-reduced-motion` handling before, and none was added.

## Storybook
Storybook 11 (`npm run storybook`, port 6006; `npm run build-storybook` → `storybook-static/`, gitignored). Set up by hand rather than with `npm create storybook`, which adds example stories and an onboarding addon.

| File | What it does |
|---|---|
| `.storybook/main.ts` | Framework `@storybook/react-vite`, stories `src/**/*.stories.@(ts\|tsx)`, addons docs + themes. Reuses `vite.config.ts` (aliases, React plugin) but drops the TanStack Router plugin in `viteFinal`, so Storybook never rewrites `routeTree.gen.ts`. Backgrounds tool off (`index.css` paints the theme background); telemetry off |
| `.storybook/preview.tsx` | Imports `src/index.css`, adds the router and theme decorators, `layout: "fullscreen"` |
| `.storybook/StoryRouter.tsx` | The in-memory router the router decorator wraps each story in |
| `.storybook/preview.css` | Paints each story frame on Docs pages with the theme background (the Docs page itself stays white) |
| `.storybook/storybook.lock` | Written by the Storybook CLI (first version that ran here); committed as it asks, never edited |

- **Theme decorator:** `withThemeByClassName` from `@storybook/addon-themes` puts `dark` (or nothing, for light) on `<html>`, exactly what the site's `index.html` script and `ThemeToggle` do. Toolbar paintbrush button; dark by default. Clicking a story's own `ThemeToggle` also flips the class, but the toolbar doesn't follow it. The addon sets the class in an effect that runs only once Storybook reports the story rendered, which came ~3 s late for `Pricing/Yearly` and `TestimonialSection` (light flash in dark mode), so a tiny decorator also sets it before the story renders.
- **Router decorator:** `<Link>` and `useLocation` (Header) need a TanStack router. Each story renders as the root route of a small router with `createMemoryHistory`, so links get real `href`s; clicking one goes nowhere visible. The router is created once per story and receives the story through React context: the first version built a new router on every render, and after a theme switch that new router never loaded, leaving the canvas empty.
- **Props tables** on Docs pages come from Storybook 11's built-in docgen; no `react-docgen` package needed.
- **Stories** live next to their component (`Logo.stories.tsx` beside `Logo.tsx`), CSF3 with `Meta` / `StoryObj`. Groups: Layouts (Logo, ThemeToggle, DecorativeBackground, Accordion, Header, Footer, SiteLayout), Sections (EmailSignupForm, TestimonialSection, FeatureComparisonTable), Pages (NotFound, Pricing, FAQPage). `EmailSignupForm/Submitted` and `Pricing/Yearly` use play functions (`storybook/test`) to show the state after a click.
- Not given stories: Landing, About, Blog, BlogPost, Contact, GetStarted, Privacy, Terms (whole pages, easier to view in `npm run dev`), and the small home sections (LogoCarousel, WorkflowSection, InstallSection).
- The site build never includes stories: Vite only bundles what `main.tsx` imports (checked: no story text in `dist/`). Tailwind does scan them (`content` covers `src`), so a few story-only classes such as `h-[600px]` land in the site CSS; harmless. `tsc` checks stories and `.storybook/` (both in `tsconfig.json`'s `include`), ESLint lints them with `eslint-plugin-storybook`, knip's Storybook plugin reads `main.ts`.

## Page → component map
- Static map: `node docs/scripts/route-map.mjs` → `docs/ROUTE_MAP.md` (follows imports from each route file). Re-run after adding or moving components.
- Header/Footer for the `_landing` pages now hang off `_landing (pathless layout)` → `SiteLayout` in the map, not off each page; `/` and the 404 page still list them under their own tree.
- `Accordion` (Layouts) appears under both `/pricing` and `/faq`.
- Live tree: React DevTools → Components tab on the dev server (pointer to pick, search, `<>` view source, ⚙ filters to hide router internals, highlight updates).
- With `autoCodeSplitting: true`, the Network tab also shows it: each page's code arrives as its own chunk (`about-<hash>.js`, …) the first time you visit it.

## dist/ (build output)
- Gitignored, regenerated by `npm run build`; this is what Vercel serves.
- `index.html` with the script tag replaced by the built JS/CSS links.
- `assets/index-<hash>.js` (~302 KB, ~98 KB gzipped): React, the router, the Header/Footer and the home page; every other page is its own chunk (`signup-<hash>.js` is the largest, 141 KB, mostly `motion`), loaded on first visit. Before code splitting this one file was ~608 KB.
- `assets/index-<hash>.css` (~49 KB, ~10 KB gzipped): Tailwind + shared CSS; `contact-<hash>.css` (phone input styles) loads only with /contact.
- Images get hashed names; tiny ones are inlined into the JS. `public/` files are copied as is.
- Hash in the filename = content fingerprint → cache forever; a new deploy gets new names.
- Whole site ≈ 0.9 MB (was 2.2 MB); the four large PNGs became WebP (1,278 KB → 165 KB).

## node_modules/
- All installed packages (35 direct, several hundred in total). Gitignored; rebuild with `npm install` / `npm ci`.
- Plain folders (`react/`): one package each; hoisted to the top level so shared deps install once.
- `@scope/` folders (`@tanstack/react-router`): organisation namespace; each package is still independent.
- Platform binaries: only Windows versions locally (`@esbuild/win32-x64`, Rolldown's Windows binding); Vercel's Linux build installs the Linux ones.
- `.bin/`: command launchers (`vite`, `tsc`, `eslint`) used by npm scripts and `npx`.
- `.vite/`: the dev server's pre-bundled dependency cache; dev only, never in `dist/`.
- `.package-lock.json`: npm's record of what's installed here (not the committed lock file).
- Empty scope folders left after an uninstall are harmless; `npm ci` gives a clean tree.

## Decisions
- Demo site: no form stores or sends data; no analytics.
- Domain `https://gately-website.vercel.app`; `support@gately.app` kept.
- Content facts (Pricing is the source of truth): Basic $29/mo · every new account gets a 14-day Premium trial, no card · hosted only · upgrades immediately, downgrades at the end of the billing cycle.
- Dev server keeps `host: true` (open the site from a phone on the same Wi-Fi). Its Vite 5 security holes were closed by upgrading to Vite 8, not by going local-only; `npm audit` = 0.
- Kept on purpose: Caddyfile; home brand logos + placeholder testimonials; signup's fictional brands; react-scroll + hash scrolling; `useCallback` in TestimonialSection; Contact's cdnjs flags; `features.json` key `your_product`.

## Light mode
- **Approach: colour tokens (option B).** Named colours defined once as CSS variables in `src/index.css` (`:root` = light, `.dark` = dark), written as `R G B` channels so Tailwind opacity modifiers work (`bg-surface/50`, `border-overlay/10`), and exposed in `tailwind.config.js` as `rgb(var(--x) / <alpha-value>)`. Components use the tokens; `dark:` pairs only for one-offs.
- **Dark mode = the old look, unchanged** (fingerprint-checked on every page, see "Layout and backgrounds").

| Token | Used for | Light | Dark (= old value) |
|---|---|---|---|
| `background` | page, inputs, mobile menu | `#FAFAF9` (250 250 249) | gray-900 |
| `surface` | cards, table, image placeholder | white | gray-800 |
| `foreground` | headings, main text | gray-900 | white |
| `secondary-foreground` | body copy (was gray-300) | gray-700 | gray-300 |
| `muted-foreground` | secondary text, icons (was gray-400) | gray-600 | gray-400 |
| `subtle-foreground` | small print (was gray-500) | gray-600 | gray-500 |
| `border` | solid borders (was gray-700) | gray-200 | gray-700 |
| `overlay` | faint tints and lines (was `white/5`, `white/10`, …) | gray-900 | white |
| `accent` | emerald text, icons, active states (was emerald-400) | emerald-700 | emerald-400 |
| `accent-hover` | hover of accent links (was emerald-300) | emerald-800 | emerald-300 |

- **Differences from the plan:** accent text is emerald-700, not emerald-600 (emerald-600 is 3.6:1 on `#FAFAF9`, below WCAG AA 4.5:1 for normal text). Light `subtle-foreground` is gray-600, not gray-500 (gray-500 is 4.2–4.4:1 on the tinted cards). The off-white `#FAFAF9` was kept as is.
- **`dark:` pairs** (light first): emerald gradients and hovers on Contact, Pricing and Workflow cards (emerald-50 / emerald-200); FAQ dividers gray-200; comparison-table text zinc-600, "Coming soon" amber-700, dash gray-500; email button gray-900 with white text; Header "Get Started" border gray-300 and hover gray-100; logo-strip heading gray-900; blog author gray-800; Pricing "–20%" emerald-700 (emerald-100 on the selected green button).
- **Switching:** `darkMode: "class"`; a classic (non-module) inline script at the top of `index.html`'s `<head>` sets `class="dark"` from `localStorage.theme`, else from `prefers-color-scheme`, before first paint. `ThemeToggle` (Layouts) is a sun/moon button in the desktop nav and a labelled row in the mobile menu; it saves the choice to `localStorage.theme`. All toggles share one state (`useSyncExternalStore`), and until the visitor picks a theme the page follows the device setting when it changes. `bg-gray-900` was removed from `<html>`/`<body>`; `index.css` sets their background from the `background` token.
- **Images:** unchanged. Dashboard screenshots keep their ring + shadow frame (`ring-overlay/10`, `shadow-xl`/`2xl`). Logo strip `brightness-0 dark:invert`. Grid lines `gray-900/[0.07]` (fine) and `gray-900/5` (coarse), squares `gray-200/30`, blob opacity 10 (15 on About) in light.
- **Contact.css:** the phone input reads `--phone-*` variables, light values on `.gately-phone-wrapper`, dark on `.dark .gately-phone-wrapper` (the old colours).
- **`/signup`** stays light in both themes (the original design, restored; see GetStarted (/signup)).
- **Contrast (light):** all page text passes WCAG AA except white text on the emerald buttons, which is the same in dark mode and older than this change: emerald-600 buttons 3.8:1, emerald-500 ("Most Popular", "Contact Support", the GT avatar) 2.5:1.

## Possible improvements
- Real Open Graph card image in `public/`, then re-add the image meta tags.
- Button contrast: white on emerald-600 is 3.8:1 and on emerald-500 2.5:1 (both themes); emerald-700 buttons would pass AA.
- Blog: discriminated union for content blocks; derive the display date from `datetime`.
- Contact: self-host the flag images.
