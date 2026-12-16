import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section 
      id="top" 
      className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 overflow-hidden" 
      aria-labelledby="hero-title"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className="max-w-[880px] mx-auto text-center">
          
          {/* Eyebrow Label: "built to convert" shifted right with hand-drawn arrow */}
          <div className="flex items-center justify-center mb-3 text-[#087a5c] pointer-events-none select-none">
            <div className="inline-flex items-center gap-1.5 ml-36 sm:ml-56">
              <svg className="scribble-svg w-[44px] h-[28px] -scale-x-100" viewBox="0 0 70 45" aria-hidden="true">
                <path d="M 8 10 C 26 8, 44 18, 60 36 M 48 33 L 60 36 L 56 24" />
              </svg>
              <span className="scribble-word text-xl">built to convert</span>
            </div>
          </div>

          {/* Main Display Headline with Signature Serif Italic Accent & Hand-Drawn Underline */}
          <h1 
            id="hero-title"
            className="text-[#0b1720] text-[clamp(44px,6.4vw,82px)] font-extrabold leading-[1.03] tracking-[-0.055em] mt-1 mb-6"
          >
            I design &amp; build websites that move{' '}
            <span className="display-accent">businesses</span>{' '}
            <span className="scribble-wrap">
              forward.
              <svg className="scribble-underline" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 12c18 5 32-3 47 1 18 4 30 1 49-4" />
              </svg>
            </span>
          </h1>

          {/* Supporting Copy Focused 100% on Client Business Outcome */}
          <p className="body-lg text-[#58656a] max-w-[660px] mx-auto leading-relaxed text-base sm:text-lg">
            If your current website looks like a template, loads slowly on mobile, or fails to bring in inquiries, I fix it. I partner with founders to build fast, credible websites that turn visitors into booked calls and quotes.
          </p>

          {/* Direct Conversion Actions with Tasteful Marginalia */}
          <div className="relative inline-flex flex-wrap items-center justify-center gap-4 mt-8 sm:mt-10">
            {/* Primary CTA annotation arrow */}
            <div className="hidden lg:flex items-center gap-1.5 absolute -left-28 -top-6 pointer-events-none select-none text-[#087a5c]">
              <span className="scribble-word text-xl">let&apos;s talk</span>
              <svg className="scribble-svg w-[48px] h-[30px]" viewBox="0 0 70 45" aria-hidden="true">
                <path d="M 8 10 C 26 8, 44 18, 60 36 M 48 33 L 60 36 L 56 24" />
              </svg>
            </div>

            <a 
              href="#contact" 
              className="btn btn-dark text-sm px-7 py-3 shadow-md group"
            >
              <span>Start a project</span>
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a 
              href="#projects" 
              className="btn btn-light text-sm px-7 py-3"
            >
              <span>View selected work</span>
            </a>

            {/* Secondary CTA annotation note */}
            <div className="hidden lg:flex items-center gap-0.5 absolute -right-36 -bottom-5 pointer-events-none select-none text-[#087a5c]">
              <svg className="scribble-svg w-[38px] h-[54px]" viewBox="0 0 80 40" aria-hidden="true">
                <path d="M 8 10 C 26 8, 44 18, 60 36 M 48 33 L 60 36 L 56 24" />
              </svg>
              <span className="scribble-word text-lg translate-y-3">see live results</span>
            </div>
          </div>

          {/* Authentic Meta Bar */}
          <div className="mt-14 pt-8 border-t border-[#e3e8e6] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-[13px] text-[#7d898d]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#08b982]" />
              <span className="text-[#58656a] font-medium">Available for new client projects</span>
            </div>
            <span className="hidden sm:inline text-[#d1dad6]">·</span>
            <span className="text-[#58656a] font-medium">Based in India, working worldwide</span>
            <span className="hidden sm:inline text-[#d1dad6]">·</span>
            <span className="text-[#58656a] font-medium">20+ production websites shipped</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
