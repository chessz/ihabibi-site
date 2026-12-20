# ihabibi (H.A.B.I.B.I — Household OS) conventions

Marketing-site design system for a UK household-finance product. Warm, editorial, calm: serif display headings, teal accents, warm off-white pages.

## Setup

No provider or wrapper is required — components are self-contained. Pages sit on the `warm-50` off-white (`bg-warm-50`, `#FAF9F7`) with Inter as the default body font; fonts (Fraunces, Inter, JetBrains Mono) load automatically via a Google Fonts `@import` in `styles.css`. `Header` is sticky and transparent until scroll — place it directly on the page background, first. `Footer` (dark `slate-950`) closes every page.

## Styling idiom: Tailwind utilities + site component classes

Style with Tailwind classes. **Use only the custom palette below — generic Tailwind colors (red/blue/gray…) are not in the compiled stylesheet and will silently not resolve.** The custom families ship complete for `bg-*`, `text-*`, `border-*`, `ring-*`, `from-*`, `to-*`, incl. `hover:`/`focus-visible:` variants.

- **brand** (teal, the accent): `brand-50`…`brand-900`. Primary actions `bg-brand-700` → `hover:bg-brand-800`; tints `brand-50`/`brand-100` for highlighted surfaces.
- **warm** (neutrals): `warm-50` page bg, `warm-100` hover fills, `warm-200` borders, `warm-400`/`warm-500` secondary text, `warm-700`/`warm-800` headings/emphasis.
- **amber** (`amber`, `amber-light`, `amber-dark`): sparing "attention" accent.
- **sage** (`sage`, `sage-light`, `sage-dark`): positive/savings notes, checkmarks.
- **slate** (`slate-900`, `slate-950`): dark section backgrounds only.

Type: `font-serif` (Fraunces) for display headings, `font-sans` (Inter) for everything else, `font-mono` (JetBrains Mono) for figures/code. Layout: content column is `mx-auto max-w-content px-6 sm:px-8 lg:px-10` (1200px — or just use `Container`); vertical rhythm between sections is `pt-section pb-section` with a `section-divider` line between white/warm alternating sections; card corners `rounded-2xl` or `rounded-card`.

Prefer the site's composed classes over rebuilding them from utilities:

| Family | Classes |
|---|---|
| Buttons | `btn-primary`, `btn-primary-white` (on dark), `btn-secondary` (outline), `btn-secondary-light` (outline on dark), `btn-ghost` (nav) |
| Kickers (small caps labels) | `kicker-teal`, `kicker-amber`, `kicker-muted`, `kicker-light` (on dark) |
| Headings | `heading-lg` (hero), `heading` (section), `heading-lg-light`/`heading-light` (on dark) |
| Body | `subhead` (lede), `body-text`, `subhead-light`/`body-text-light` (on dark) |
| Cards | `card-light` (white), `card-highlight` (teal tint), `card-stat` (warm tint) |
| Status badges | `status-live`, `status-building`, `status-planned` |
| Texture | `grain-overlay` (noise on dark heroes; needs `relative` parent) |

## Where the truth lives

Read `styles.css` (it `@import`s the compiled component stylesheet with every class above) before inventing styles. Each component's API is its `.d.ts`; usage and composition examples are in its `.prompt.md`. Components: `Container`, `Header`, `Footer`, `PricingSection`.

## Idiomatic section

```jsx
import { Container } from "ihabibi-site";

<section className="bg-white pt-section pb-section">
  <div className="section-divider" />
  <Container>
    <div className="mx-auto max-w-2xl text-center">
      <p className="kicker-teal mb-4">Why H.A.B.I.B.I</p>
      <h2 className="heading">One dashboard for the whole household</h2>
      <p className="subhead mt-5">Bills, renewals, and energy benchmarks in one place.</p>
    </div>
    <div className="mt-12 grid gap-6 sm:grid-cols-3">
      <div className="card-light">
        <p className="kicker-muted">Track</p>
        <p className="mt-2 text-[15px] font-medium text-warm-800">Bills &amp; subscriptions</p>
        <p className="mt-2 text-[14px] leading-relaxed text-warm-500">Every recurring cost, with renewal dates.</p>
      </div>
    </div>
    <div className="mt-10 text-center">
      <a className="btn-primary" href="#">Create free account</a>
    </div>
  </Container>
</section>
```
