import { Layout, Code, Monitor, Globe, TrendingUp, ShoppingBag, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Layout,
    title: "Bespoke Web Design & Branding",
    description: "Unique visual layouts that elevate your business above competitors, project immediate institutional trust, and justify premium pricing.",
    tags: ["Brand Authority", "Visual Prestige", "Figma Prototypes"]
  },
  {
    icon: Code,
    title: "High-Performance Web Platforms",
    description: "Lightning-fast web platforms engineered to load in under a second so impatient visitors never bounce to your rivals.",
    tags: ["Sub-Second Load", "Reliable Uptime", "Mobile-First"]
  },
  {
    icon: Monitor,
    title: "Client Portals & Internal Tools",
    description: "Clean, intuitive dashboards and client portals that streamline customer onboarding, appointments, and daily business operations.",
    tags: ["Client Portals", "Workflow Automation", "Clear Dashboards"]
  },
  {
    icon: Globe,
    title: "Google Ranking & SEO Visibility",
    description: "Engineered with structured schema and high Core Web Vitals to help your business rank at the top of Google searches and capture organic buyers.",
    tags: ["Google Top Ranks", "Rich Snippets", "Organic Inbound"]
  },
  {
    icon: TrendingUp,
    title: "Conversion Rate Optimization (CRO)",
    description: "Strategic call-to-action paths, frictionless form flows, and 1-click WhatsApp routing that reliably turn clicks into qualified inquiries.",
    tags: ["Lead Capture", "1-Click WhatsApp", "Zero Friction"]
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce & Digital Storefronts",
    description: "Frictionless online buying experiences with rapid mobile checkout, secure payment gateways, and straightforward catalog management.",
    tags: ["Fast Checkout", "Secure Payments", "Mobile Sales"]
  }
];

const Skills = () => {
  return (
    <section id="services" className="py-16 sm:py-24 relative" aria-labelledby="services-heading">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[700px]">
            <div className="eyebrow mb-2.5">03 · Services &amp; Capabilities</div>
            <h2 id="services-heading" className="section-title text-[#0b1720]">
              What I build for{' '}
              <span className="display-accent">ambitious businesses.</span>
            </h2>
            <p className="body-lg mt-3.5">
              From standalone high-converting marketing websites to complex web applications, every build is crafted to deliver measurable business outcomes.
            </p>
          </div>
          
          <a href="#contact" className="btn btn-dark text-xs sm:text-[13px] self-start md:self-end">
            <span>Discuss your project</span>
            <ArrowRight size={14} />
          </a>
        </div>

        {/* 6-Card Services Grid with Component Card Standard (Radial Corner Glow + Exact Geometry) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article 
                key={index}
                className="surface component-card flex flex-col justify-between group"
              >
                <div>
                  <div className="icon-box mb-5 group-hover:scale-105 group-hover:bg-[#08b982]/20 transition-all">
                    <Icon size={20} className="stroke-[2.2]" />
                  </div>
                  
                  <h3 className="card-title text-[#0b1720] group-hover:text-[#087a5c] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="body text-sm mt-2.5 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#e3e8e6]">
                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {service.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#f0f4f2] text-[#58656a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#087a5c] group-hover:text-[#08b982] transition-colors"
                  >
                    <span>Request estimate</span>
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
