import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/velora/Nav";
import { Footer } from "@/components/velora/Footer";
import { FAQ } from "@/components/velora/FAQ";
import { SchemaMarkup } from "@/components/velora/SchemaMarkup";
import { trackLead } from "@/lib/analytics";

const BASE_URL = "https://stacklyn.in";
const PAGE_URL = `${BASE_URL}/pricing`;
const PAGE_TITLE = "Pricing — Websites from $500, Custom Software & Enterprise | Stacklyn";
const PAGE_DESCRIPTION =
  "Fixed-price websites and chatbots from $500, custom web and mobile apps from $2,500, and enterprise platforms that start with a $1,000 two-week discovery sprint, credited in full to the build.";

const usd = (value: number) => `$${value.toLocaleString("en-US")}`;
const whatsapp = (text: string) => `https://wa.me/917483652267?text=${encodeURIComponent(text)}`;

const PACKAGES = [
  {
    name: "Starter Website",
    price: 500,
    time: "2 weeks",
    features: [
      "Up to 5 pages, mobile-friendly",
      "Contact form and WhatsApp button",
      "Basic on-page SEO and Google Analytics",
      "2 rounds of revisions",
    ],
  },
  {
    name: "Business Website or Online Store",
    price: 1000,
    time: "3 weeks",
    features: [
      "Up to 12 pages, or a Shopify or WooCommerce store",
      "Up to 50 products with online payments",
      "Basic on-page SEO and Google Analytics",
      "2 rounds of revisions",
    ],
  },
  {
    name: "Chatbot or Automation",
    price: 750,
    time: "2 weeks",
    features: [
      "A WhatsApp or website chatbot that answers from your documents",
      "Or one business workflow automated end to end",
      "Setup, testing, and a short handover guide",
      "AI and messaging usage billed at provider rates",
    ],
  },
];

const CUSTOM = [
  ["UI/UX design for an app or MVP", 1000],
  ["Web app, portal or dashboard", 2500],
  ["MVP or first version of a SaaS product", 2500],
  ["Custom e-commerce website", 2500],
  ["Custom AI integration or agent", 2500],
  ["Mobile app (iOS and Android)", 4000],
  ["ERP or CRM module", 4000],
] as const;

const DISCOVERY_DELIVERABLES = [
  "Workshops with your team to map the workflows",
  "A requirements document and user flows",
  "A clickable prototype of the key screens",
  "An architecture and integration plan",
  "A fixed-price proposal, split into phases",
];

const TERMS = [
  {
    title: "Fixed price in writing",
    text: "Scope, deliverables, and deadline are agreed in writing before work starts. No surprise invoices.",
  },
  {
    title: "Pay in stages",
    text: "Packages: 50% upfront and 50% at launch. Larger projects: per milestone, each paid after a demo.",
  },
  {
    title: "30 days of free bug fixes",
    text: "Anything that doesn't work as agreed is fixed free of charge for 30 days after launch.",
  },
  {
    title: "You own the code",
    text: "Your code lives in your GitHub from day one, and all rights transfer to you on final payment.",
  },
  {
    title: "NDA on request",
    text: "We sign a non-disclosure agreement before the first call if you want one.",
  },
  {
    title: "Weekly demos",
    text: "You see progress every week on a test link, not only at the end.",
  },
  {
    title: "International payments",
    text: "Pay in USD, EUR, or GBP by PayPal, Wise, or bank transfer.",
  },
  {
    title: "Hours that overlap yours",
    text: "Kerala afternoons overlap UK and European mornings; Kerala evenings overlap US East Coast mornings.",
  },
];

const faqs = [
  {
    q: "Why do you charge for discovery on larger projects?",
    a: "A fixed price for a large system is only honest after real analysis. In two weeks we map your workflows, design the key screens, and plan the architecture, so the fixed-price proposal that follows is accurate. The $1,000 fee is credited in full to the build if you go ahead.",
  },
  {
    q: "What happens if we don't continue after discovery?",
    a: "You keep everything we produced — the requirements document, the clickable prototype, and the architecture plan — and you can use it with any team.",
  },
  {
    q: "What is not included in a package?",
    a: "The domain name, hosting, paid themes or plugins, and copywriting are not included, and AI model or WhatsApp messaging usage is billed separately at provider rates. We recommend hosting options before you start.",
  },
  {
    q: "Can we start with a package and grow later?",
    a: "Yes. Many clients start with a website or a single automation, then add custom features in fixed-price phases once the first version is proving its value.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work with clients worldwide, in English, with written fixed-price proposals, payment in USD, EUR, or GBP, weekly demos, and working hours that overlap the UK, Europe, and the US East Coast.",
  },
  {
    q: "How do I get an exact price?",
    a: "Use the cost estimator for a quick range, or send your requirements on WhatsApp or through the contact form. Packages are priced as listed; for custom builds you get a written fixed-price quote within 48 hours.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: { "@id": `${BASE_URL}/#website` },
      about: { "@id": `${BASE_URL}/#organization` },
      inLanguage: "en",
      dateModified: "2026-12-06",
    },
    {
      "@type": "OfferCatalog",
      "@id": `${PAGE_URL}#catalog`,
      name: "Stacklyn fixed-price offers",
      url: PAGE_URL,
      itemListElement: [
        ...PACKAGES.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: String(p.price),
          priceCurrency: "USD",
          seller: { "@id": `${BASE_URL}/#organization` },
          itemOffered: { "@type": "Service", name: p.name },
        })),
        {
          "@type": "Offer",
          name: "Discovery sprint (2 weeks)",
          price: "1000",
          priceCurrency: "USD",
          seller: { "@id": `${BASE_URL}/#organization` },
          itemOffered: { "@type": "Service", name: "Software discovery sprint" },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Pricing", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      {
        name: "keywords",
        content:
          "software development pricing, website development cost, fixed price website package, app development cost India, custom software development cost, discovery phase cost, hire developers India cost",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:title", content: "Pricing | Stacklyn" },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: `${BASE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: PricingPage,
});

const check = (
  <span className="text-primary" aria-hidden>
    ✓
  </span>
);

function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      <SchemaMarkup schema={schema} />
      <Nav />

      <main className="pt-32 pb-8 md:pt-40">
        <div className="mx-auto max-w-6xl px-6">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs text-muted-foreground">
              <li>
                <a href="/" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li className="opacity-40">/</li>
              <li className="text-foreground font-medium">Pricing</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
            Clear prices, from a $500 website to enterprise platforms
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Three ways to work with us: fixed-price packages for small, well-defined projects,
            starting prices for custom builds, and a low-risk paid discovery for large and
            industrial systems. All prices are in US dollars.
          </p>

          <div className="mt-12 grid lg:grid-cols-3 gap-6 items-start">
            {/* Level 1: packages */}
            <section
              id="packages"
              className="scroll-mt-28 rounded-2xl border border-border bg-background p-7"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                1 · Small businesses
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Fixed-price packages</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                For small businesses and startups with a clear, well-defined project.
              </p>
              <div className="mt-6 space-y-4">
                {PACKAGES.map((p) => (
                  <div key={p.name} className="rounded-xl border border-border p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-medium text-foreground">{p.name}</h3>
                      <div className="shrink-0 text-lg font-semibold">{usd(p.price)}</div>
                    </div>
                    <div className="text-xs text-muted-foreground">Delivered in {p.time}</div>
                    <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          {check}
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={whatsapp(`Hi Stacklyn, I'd like the ${p.name} package (${usd(p.price)}).`)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackLead("pricing")}
                      className="mt-4 inline-flex text-sm font-medium text-primary hover:underline underline-offset-4"
                    >
                      Start this package →
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* Level 2: custom builds */}
            <section
              id="custom"
              className="scroll-mt-28 rounded-2xl border border-border bg-background p-7"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                2 · Growing companies
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Custom builds</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Software built around your own process. The final price is fixed in a written
                proposal before work starts.
              </p>
              <ul className="mt-6 divide-y divide-border text-sm">
                {CUSTOM.map(([label, price]) => (
                  <li key={label} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-foreground">{label}</span>
                    <span className="shrink-0 font-medium">from {usd(price)}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/tools/software-cost-estimator"
                className="mt-6 flex w-full items-center justify-center rounded-full bg-foreground text-background px-6 h-11 text-sm font-medium hover:bg-navy transition-colors"
              >
                Get an instant estimate
              </a>
              <a
                href="/#contact"
                className="mt-3 flex w-full items-center justify-center rounded-full border border-border bg-background px-6 h-11 text-sm font-medium hover:bg-surface transition-colors"
              >
                Send your requirements
              </a>
            </section>

            {/* Level 3: enterprise and industrial */}
            <section
              id="enterprise"
              className="scroll-mt-28 rounded-2xl border border-primary/30 bg-primary/5 p-7"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                3 · Enterprise &amp; industrial
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Start with a 2-week discovery
              </h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                For enterprises and industrial operators — oil and gas, HSE, healthcare, logistics,
                manufacturing, and Gulf projects.
              </p>
              <div className="mt-6 rounded-xl border border-primary/30 bg-background p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-medium text-foreground">Paid discovery sprint</h3>
                  <div className="shrink-0 text-lg font-semibold">$1,000</div>
                </div>
                <div className="text-xs text-muted-foreground">
                  2 weeks · credited in full to the build
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {DISCOVERY_DELIVERABLES.map((d) => (
                    <li key={d} className="flex gap-2">
                      {check}
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  You keep everything, even if you don&apos;t continue with us.
                </p>
              </div>
              <ul className="mt-4 divide-y divide-border text-sm">
                <li className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-foreground">Pilot: one module, one site</span>
                  <span className="shrink-0 font-medium">from $6,000</span>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-foreground">Full platform</span>
                  <span className="shrink-0 font-medium">fixed-price phases</span>
                </li>
              </ul>
              <a
                href={whatsapp("Hi Stacklyn, I'd like to book a 2-week discovery sprint for our project.")}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackLead("pricing")}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 h-11 text-sm font-medium hover:bg-primary-deep transition-colors"
              >
                Book a discovery sprint <span aria-hidden>→</span>
              </a>
              <a
                href="/#contact"
                className="mt-3 flex w-full items-center justify-center rounded-full border border-border bg-background px-6 h-11 text-sm font-medium hover:bg-surface transition-colors"
              >
                Send a detailed brief
              </a>
            </section>
          </div>

          {/* Developer rates */}
          <section className="mt-16 grid md:grid-cols-2 gap-6" aria-label="Developer rates">
            <div className="rounded-2xl border border-border p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Dedicated developer
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight">from $2,400/month</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                A senior engineer working on your product, part-time or full-time. AI engineers from
                $3,500/month.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Senior consulting
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight">$65–95/hour</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Architecture reviews, code audits, and technical advice. AI consulting $95–140/hour.
              </p>
            </div>
          </section>

          {/* Terms */}
          <section className="mt-20">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              How we work
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Terms that protect you
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
              The same terms apply to a $500 website and to a multi-phase platform.
            </p>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TERMS.map((t) => (
                <div key={t.title} className="rounded-xl border border-border bg-background p-5">
                  <h3 className="font-medium text-foreground">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <FAQ items={faqs} title="Pricing — Frequently Asked Questions" includeSchema={false} />
      </main>

      <Footer />
    </div>
  );
}
