import { Layout, Code, Monitor, Globe, TrendingUp, ShoppingBag, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Layout,
    title: "Custom Web Design & Positioning",
    description: "Stand out from competitors using generic templates. Clear messaging and custom layouts that earn buyer trust in seconds.",
    tags: ["Clear Positioning", "Custom UI", "Figma Prototypes"]
  },
  {
    icon: Code,
    title: "Fast, Mobile-First Builds",
    description: "Stop losing impatient mobile visitors to slow load times. Engineered for sub-second performance and rock-solid uptime.",
    tags: ["Sub-Second Load", "Reliable Uptime", "Mobile-First"]
  },
  {
    icon: Monitor,
    title: "Client Portals & Booking Flows",
    description: "Replace messy email threads with clean client portals, appointment schedulers, and automated onboarding.",
    tags: ["Client Portals", "Workflow Automation", "Clear Dashboards"]
  },
  {
    icon: Globe,
    title: "Search-Ready Structure & SEO",
    description: "Built with clean semantic markup and strong Core Web Vitals so buyers searching on Google actually find you.",
    tags: ["Google Visibility", "Rich Snippets", "Organic Inbound"]
  },
  {
    icon: TrendingUp,
    title: "Lead Capture & Inquiry Routing",
    description: "No more buried contact forms. Direct WhatsApp routing, clear CTAs, and frictionless quote requests that turn clicks into leads.",
    tags: ["Lead Capture", "1-Click WhatsApp", "Zero Friction"]
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce & Storefronts",
    description: "Fast mobile browsing, straightforward catalog management, and smooth checkout flows that don't drop buyers at payment.",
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
              <span className="display-accent">growing businesses.</span>
            </h2>
            <p className="body-lg mt-3.5">
              Whether you&apos;re launching from scratch or replacing a site that isn&apos;t converting, every build is focused on speed, clarity, and lead capture.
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
