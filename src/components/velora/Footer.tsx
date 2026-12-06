import { Logo } from "./Logo";

const services = [
  { label: "Custom Software", href: "/services/custom-software-development" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "ERP & CRM Development", href: "/services/erp-crm-development" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Full Stack Development", href: "/services/full-stack-development" },
  { label: "MERN Stack", href: "/services/mern-development" },
  { label: "Node.js Development", href: "/services/nodejs-development" },
  { label: "React Development", href: "/services/react-development" },
  { label: "Next.js Development", href: "/services/nextjs-development" },
  { label: "AI Development", href: "/services/ai-development" },
  { label: "MVP Development", href: "/services/mvp-development" },
  { label: "Backend Development", href: "/services/backend-development" },
];

const hireDev = [
  { label: "Hire Node.js Developer", href: "/hire-nodejs-developer" },
  { label: "Hire React Developer", href: "/hire-react-developer" },
  { label: "Hire Next.js Developer", href: "/hire-nextjs-developer" },
  { label: "Hire MERN Developer", href: "/hire-mern-developer" },
  { label: "Hire AI Developer", href: "/hire-ai-developer" },
  { label: "Hire Backend Developer", href: "/hire-backend-developer" },
];

const industries = [
  { label: "Oil & Gas Software", href: "/industries/oil-gas-software" },
  { label: "Mining Software", href: "/industries/mining-software" },
  { label: "Construction Software", href: "/industries/construction-software" },
  { label: "EPC & Engineering", href: "/industries/epc-engineering-software" },
  { label: "Manufacturing Software", href: "/industries/manufacturing-software" },
  { label: "Logistics & Supply Chain", href: "/industries/logistics-supply-chain-software" },
  { label: "Marine & Shipping", href: "/industries/marine-shipping-software" },
  { label: "Renewable Energy", href: "/industries/renewable-energy-software" },
  { label: "Facility Management", href: "/industries/facility-management-software" },
  { label: "Field Service Management", href: "/industries/field-service-management-software" },
  { label: "HSE & Compliance", href: "/industries/hse-compliance-software" },
  { label: "Workforce Management", href: "/industries/workforce-management-software" },
  { label: "Healthcare", href: "/industries/healthcare-software" },
  { label: "Fintech & BFSI", href: "/industries/fintech-software" },
  { label: "E-commerce & Retail", href: "/industries/ecommerce-retail-software" },
  { label: "EdTech & Education", href: "/industries/edtech-software" },
  { label: "Insurance", href: "/industries/insurance-software" },
  { label: "Real Estate & PropTech", href: "/industries/proptech-real-estate-software" },
];

const aiAutomation = [
  { label: "AI Chatbot Development", href: "/ai-automation/ai-chatbot-development" },
  { label: "WhatsApp AI Chatbot & Automation", href: "/ai-automation/whatsapp-ai-chatbot" },
  { label: "Malayalam AI Chatbot & Voice Bot", href: "/ai-automation/malayalam-ai-chatbot" },
  { label: "AI Agent Development", href: "/ai-automation/ai-agent-development" },
  { label: "RAG & Private Knowledge Base AI", href: "/ai-automation/rag-knowledge-base-ai" },
  { label: "AI Voice Agents & Call Automation", href: "/ai-automation/ai-voice-agent" },
  { label: "Business Process Automation", href: "/ai-automation/business-process-automation" },
  { label: "n8n, Make & Zapier Automation", href: "/ai-automation/n8n-automation-agency" },
  { label: "Tally & GST Automation", href: "/ai-automation/tally-gst-automation" },
  {
    label: "AI Document Processing & Invoice Automation",
    href: "/ai-automation/invoice-document-ai",
  },
  { label: "CRM & Sales Automation", href: "/ai-automation/crm-sales-automation" },
  { label: "HR & Recruitment Automation", href: "/ai-automation/hr-recruitment-automation" },
];

const markets = [
  { label: "UAE Oil & Gas Software", href: "/markets/oil-gas-software-uae" },
  { label: "Saudi Arabia Oil & Gas Software", href: "/markets/oil-gas-software-saudi-arabia" },
  { label: "Qatar Oil & Gas Software", href: "/markets/oil-gas-software-qatar" },
  { label: "Oman Oil & Gas Software", href: "/markets/oil-gas-software-oman" },
  { label: "ICV Reporting Software (UAE)", href: "/markets/icv-reporting-software-uae" },
  {
    label: "Outsource Oil & Gas Software to India",
    href: "/markets/oil-gas-software-outsourcing-india",
  },
];

const company = [
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/#work" },
  { label: "Technology", href: "/#stack" },
  { label: "Process", href: "/#process" },
  { label: "Blog", href: "/blog" },
  { label: "Cost Estimator", href: "/tools/software-cost-estimator" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="md:col-span-3">
          <a href="/" className="inline-flex items-center" aria-label="Stacklyn home">
            <Logo />
          </a>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Custom software development company in Kerala, India. Building scalable web apps, AI
            solutions, and MVPs for global clients.
          </p>
          <div className="mt-5 flex flex-col gap-1.5 text-sm text-muted-foreground">
            <a href="mailto:projects@stacklyn.in" className="hover:text-primary transition-colors">
              projects@stacklyn.in
            </a>
            <a href="tel:+919544451720" className="hover:text-primary transition-colors">
              Call: +91 95444 51720
            </a>
            <a
              href="https://wa.me/917483652267"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
            >
              WhatsApp: +91 74836 52267
            </a>
          </div>
        </div>

        {/* Services + Hire Developers */}
        <div className="md:col-span-2">
          <a
            href="/services"
            className="text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-primary"
          >
            Services
          </a>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-xs font-semibold uppercase tracking-wider text-foreground">
            Hire Developers
          </div>
          <ul className="mt-4 space-y-2">
            {hireDev.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries */}
        <div className="md:col-span-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Industries
          </div>
          <ul className="mt-4 space-y-2">
            {industries.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* AI & Automation */}
        <div className="md:col-span-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
            AI &amp; Automation
          </div>
          <ul className="mt-4 space-y-2">
            {aiAutomation.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/ai-automation" className="text-sm font-medium text-primary hover:underline">
                All AI solutions →
              </a>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div className="md:col-span-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Company
          </div>
          <ul className="mt-4 space-y-2">
            {company.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-xs font-semibold uppercase tracking-wider text-foreground">
            Global Markets
          </div>
          <ul className="mt-4 space-y-2">
            {markets.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} Stacklyn. All rights reserved. Registered in Kerala, India.
          </div>
          <div className="flex flex-wrap gap-4">
            <span>Kerala, India</span>
            <span>·</span>
            <a href="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <span>·</span>
            <a href="/terms" className="hover:text-primary transition-colors">
              Terms
            </a>
            <span>·</span>
            <a href="/sitemap.xml" className="hover:text-primary transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
