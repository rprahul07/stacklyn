import { NetworkVisual } from "./NetworkVisual";

// Above-the-fold content renders fully visible on the server, without entrance animations:
// the hero text is the page's Largest Contentful Paint element, so fading it in after
// JavaScript loads delayed LCP to 5+ seconds on mobile.
export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg grid-bg-fade pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Software development company · Kerala, India · Clients worldwide
          </div>

          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-balance leading-[1.05]">
            Custom Software Development
            <br />
            <span className="text-primary">for Web, Mobile &amp; AI.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Stacklyn builds web applications, mobile apps, ERP and CRM systems, SaaS products,
            e-commerce, and AI automation for startups, growing businesses, and enterprises in any
            industry — fixed-price phases, senior engineers in Kerala, India, and a reply within 24
            hours.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 h-12 text-sm font-medium shadow-glow hover:bg-primary-deep transition-colors"
            >
              Start Your Project
              <span aria-hidden>→</span>
            </a>
            <a
              href="/tools/software-cost-estimator"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 h-12 text-sm font-medium text-foreground hover:bg-surface transition-colors"
            >
              Get a Free Cost Estimate
            </a>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-3 max-w-xl">
            <a
              href="/pricing#packages"
              className="rounded-xl border border-border bg-background px-4 py-3 hover:border-primary/40 transition-colors"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Small business
              </div>
              <div className="mt-1 text-sm font-medium text-foreground">
                Fixed-price packages from $500
              </div>
              <div className="text-xs text-muted-foreground">Websites, online stores, chatbots</div>
            </a>
            <a
              href="/pricing#enterprise"
              className="rounded-xl border border-border bg-background px-4 py-3 hover:border-primary/40 transition-colors"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Enterprise &amp; industrial
              </div>
              <div className="mt-1 text-sm font-medium text-foreground">
                Start with a 2-week discovery
              </div>
              <div className="text-xs text-muted-foreground">
                $1,000, credited in full to your build
              </div>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 max-w-md gap-6 text-sm">
            {[
              ["10+", "Projects"],
              ["100%", "Satisfaction"],
              ["24h", "Response"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-2xl font-semibold tracking-tight text-foreground">{n}</div>
                <div className="text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <NetworkVisual />
        </div>
      </div>
    </section>
  );
}
