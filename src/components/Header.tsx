import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteContent } from "@/data/content";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#top');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 140;
      const navItems = siteContent.navigation;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.querySelector(navItems[i].href);
        if (section && (section as HTMLElement).offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].href);
          return;
        }
      }
      if (window.scrollY < 100) {
        setActiveSection('#top');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 mx-auto transition-[max-width,transform,border-radius,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        scrolled
          ? "translate-y-3 max-w-[900px] w-[calc(100%-2rem)] rounded-2xl border border-[#e3e8e6]/90 bg-[#f7f8f7]/90 backdrop-blur-xl shadow-lg"
          : "translate-y-0 max-w-[1440px] w-full rounded-none border-b border-transparent bg-[#f7f8f7]/60 backdrop-blur-md"
      )}
      role="banner"
      aria-label="Site navigation"
    >
      <div
        className={cn(
          "max-w-[1180px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled ? "h-[60px]" : "h-[72px]"
        )}
      >
        {/* Brand */}
        <a 
          href="#top" 
          className="font-extrabold text-lg sm:text-xl tracking-[-0.045em] inline-flex items-center gap-1.5 text-[#0b1720] hover:opacity-85 transition-opacity"
          aria-label="Mayank Pandey home"
        >
          <span>mayankpandey</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav 
          className="hidden md:flex items-center gap-7 text-[13px] text-[#58656a]" 
          role="navigation" 
          aria-label="Main navigation"
        >
          {siteContent.navigation.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-2 font-medium transition-colors hover:text-[#0b1720]",
                  isActive && "text-[#0b1720] font-semibold"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
                {isActive && (
                  <span 
                    className="absolute left-1/2 -bottom-1 w-[5px] h-[5px] rounded-full bg-[#08b982] -translate-x-1/2" 
                    aria-hidden="true" 
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="btn btn-dark text-xs sm:text-[13px] !min-h-[42px] px-5 hidden sm:inline-flex"
          >
            <span>Let's Talk</span>
            <ArrowRight size={14} className="stroke-[2.2]" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#0b1720] hover:bg-[#e8faf3] transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#e3e8e6] bg-[#ffffff] px-6 py-5 shadow-md animate-fade-in">
          <nav className="flex flex-col gap-3.5">
            {siteContent.navigation.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-sm font-semibold py-2 px-3 rounded-lg transition-colors",
                  activeSection === link.href
                    ? "bg-[#e8faf3] text-[#087a5c]"
                    : "text-[#58656a] hover:bg-[#f0f4f2] hover:text-[#0b1720]"
                )}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#e3e8e6] mt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-dark w-full justify-center !min-h-[44px]"
              >
                <span>Let's Talk</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
