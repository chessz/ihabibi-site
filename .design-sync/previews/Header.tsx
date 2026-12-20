import { Header } from 'ihabibi-site';

// Site-wide sticky header: logo, main nav, sign-in + primary CTA. No props —
// scroll/backdrop states are runtime-only. Shown over the page background it
// sits on (warm-50), with content below so the transparent state reads.
export const Default = () => (
  <div className="min-h-[220px] bg-warm-50">
    <Header />
    <div className="mx-auto max-w-content px-6 pt-10 sm:px-8 lg:px-10">
      <p className="kicker-teal mb-3">Household OS</p>
      <h1 className="heading-lg max-w-3xl">
        Stop overpaying on the house you love.
      </h1>
    </div>
  </div>
);
