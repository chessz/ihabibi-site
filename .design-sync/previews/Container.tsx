import { Container } from 'ihabibi-site';

// Layout primitive: centers content at max-w-content (1200px) with responsive
// horizontal padding — every section on the site wraps its content in this.
export const SectionContent = () => (
  <div className="bg-warm-50 py-10">
    <Container>
      <p className="kicker-teal mb-4">Why H.A.B.I.B.I</p>
      <h2 className="heading">One dashboard for the whole household</h2>
      <p className="subhead mt-5 max-w-2xl">
        Bills, renewals, and energy benchmarks in one place — so you stop
        overpaying and never miss a deadline.
      </p>
    </Container>
  </div>
);

export const CardGrid = () => (
  <div className="bg-white py-10">
    <Container>
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="card-light">
          <p className="kicker-muted">Track</p>
          <p className="mt-2 text-[15px] font-medium text-warm-800">Bills &amp; subscriptions</p>
          <p className="mt-2 text-[14px] leading-relaxed text-warm-500">
            Every recurring cost in one list, with renewal dates.
          </p>
        </div>
        <div className="card-highlight">
          <p className="kicker-teal">Compare</p>
          <p className="mt-2 text-[15px] font-medium text-warm-800">Energy benchmarks</p>
          <p className="mt-2 text-[14px] leading-relaxed text-warm-500">
            See whether your electricity still looks fair for your region.
          </p>
        </div>
        <div className="card-stat">
          <p className="kicker-amber">Save</p>
          <p className="mt-2 text-[15px] font-medium text-warm-800">Renewal reminders</p>
          <p className="mt-2 text-[14px] leading-relaxed text-warm-500">
            Get nudged before contracts auto-renew at a worse rate.
          </p>
        </div>
      </div>
    </Container>
  </div>
);
