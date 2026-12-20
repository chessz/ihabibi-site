# design-sync notes — ihabibi-site

- This is a Next.js marketing site, not a packaged library: there is no dist. The bundle entry is `.design-sync/entry.tsx` — pass `--entry .design-sync/entry.tsx` to every `package-build.mjs`/`resync.mjs` run. The site's components are **default** exports, so the entry re-exports them as named exports (`export *` from a synth entry would export nothing). A new component in `src/components/` needs a line in `entry.tsx` AND a `componentSrcMap` entry in config.json.
- `.design-sync/process-shim.ts` must stay the **first** import of `entry.tsx`: the browser has no `process` (pricing-plans.ts and Next client modules read `process.env` at module scope), and `next/image` reads `process.env.__NEXT_IMAGE_OPTS` — the shim supplies it with `unoptimized: true`, matching next.config.js.
- CSS is compiled by `cfg.buildCmd` using `.design-sync/tailwind.ds.js` (NOT the repo's tailwind.config.js, which stays untouched): it safelists the full brand/warm/amber/sage utility surface and scans `.design-sync/css-manifest.txt`, which force-emits every `@layer components` class from globals.css. Without this, Tailwind JIT ships only classes the site's pages happen to use and the design agent's vocabulary silently misses.
- `css-manifest.txt` prose is scanned as class candidates — never name a broken/excluded class in its text, even in a comment.
- `.design-sync/fonts.css` is prepended by buildCmd: the Tailwind CLI drops globals.css's Google Fonts `@import` (it sits after `@tailwind base`). `[FONT_REMOTE]` for Fraunces/Inter/JetBrains Mono (+ fallback families DM Sans, Lora, Playfair Display, IBM Plex Mono) is the expected, correct warn.
- `logo.png` must be copied into the bundle after every build (`cp public/logo.png ds-bundle/logo.png`) — Header/Footer render it via root-absolute `/logo.png`, and it's in the upload plan writes (extra path beyond the standard glob set).
- Playwright: system cache has chromium-1228, which matches the latest playwright (installed in `.ds-sync/`).
- Full-width sections (Header, Footer, PricingSection) use `cardMode: column`; PricingSection needs the tall `1280x2400` viewport or the capture crops after the first plan card.

## Repo bug found during sync (surface to the site owners)

- `bg-white/8`, `border-white/8`, `hover:bg-white/8` (globals.css `.btn-ghost-light`/`.card-dark`/`.btn-ghost-light`; Footer.tsx borders) are **invalid Tailwind opacity values** — `8` isn't in the opacity scale, so they silently no-op on the live site too. Fix to `/10` or `/[0.08]`. Until fixed, `btn-ghost-light` and `card-dark` are excluded from css-manifest.txt (they hard-error under `@apply` when force-emitted) and are deliberately absent from conventions.md.

## Known render warns

- `[FONT_REMOTE]` — the seven families listed above; fonts load from Google Fonts at runtime. Expected on every sync.

## Re-sync risks

- PricingSection's preview content comes from `FALLBACK_PLANS` in `src/lib/pricing-plans.ts` at static render, but in the live DS pane the component may fetch real plans from app.ihabibi.uk — plan/price drift between backend and fallback shows up as card content changing between environments. Benign, but re-grade against the fallback.
- `tailwind.ds.js` safelist patterns enumerate the theme families (brand/warm/amber/sage/slate) — a new color family added to tailwind.config.js needs a matching safelist entry or its utilities won't ship.
- New `@layer components` classes in globals.css need adding to `css-manifest.txt` or they won't ship.
- Google Fonts load remotely — an offline/blocked-network render falls back to system fonts; that's environmental, not a regression.
- The build assumed node v20 + npm ci; converter deps live in `.ds-sync/` (gitignored, re-stage + `npm i esbuild ts-morph @types/react playwright` on a fresh clone).
