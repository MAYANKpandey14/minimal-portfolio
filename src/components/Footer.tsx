import { siteContent } from "@/data/content";

const Footer = () => {
  return (
    <footer className="pt-16 sm:pt-20 pb-10 border-t border-[#e3e8e6] bg-[#f7f8f7]" role="contentinfo">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_0.8fr_0.8fr] gap-10 sm:gap-12 pb-12">
          {/* Brand Column */}
          <div>
            <a 
              href="#top" 
              className="font-extrabold text-base tracking-[-0.045em] inline-flex items-center gap-1.5 text-[#0b1720] hover:opacity-85 transition-opacity"
              aria-label="Mayank Pandey home"
            >
              <span>mayankpandey</span>
              <span className="brand-dot" aria-hidden="true" />
            </a>
            <p className="small text-[#58656a] mt-3.5 max-w-[360px] leading-relaxed">
              Developer, web designer, and digital builder. Engineered for high performance, deep client trust, and measurable business revenue.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#08b982]" />
              <span className="text-xs font-semibold text-[#087a5c]">Available for select client projects</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <div className="eyebrow mb-3.5">Quick Links</div>
            <div className="flex flex-col gap-2.5">
              {siteContent.navigation.map((link) => (
                <a 
                  key={link.href}
                  href={link.href}
                  className="text-xs sm:text-[13px] text-[#58656a] hover:text-[#0b1720] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect Column */}
          <div>
            <div className="eyebrow mb-3.5">Let's Connect</div>
            <div className="flex flex-col gap-2.5">
              <a 
                href={siteContent.social.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs sm:text-[13px] text-[#58656a] hover:text-[#087a5c] transition-colors"
              >
                LinkedIn Profile →
              </a>
              <a 
                href={siteContent.social.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs sm:text-[13px] text-[#58656a] hover:text-[#087a5c] transition-colors"
              >
                GitHub Code →
              </a>
              <a 
                href={siteContent.social.whatsapp} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs sm:text-[13px] text-[#58656a] hover:text-[#087a5c] transition-colors"
              >
                WhatsApp Chat →
              </a>
              <a 
                href={`mailto:${siteContent.personal.email}`}
                className="text-xs sm:text-[13px] text-[#58656a] hover:text-[#087a5c] transition-colors"
              >
                {siteContent.personal.email}
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Legal Bar */}
        <div className="pt-6 border-t border-[#e3e8e6] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#7d898d]">
          <span>© {new Date().getFullYear()} Mayank Pandey. Built with the Visual Design System v1.0</span>
          <span>High-Converting Websites &amp; Scalable React Applications</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
