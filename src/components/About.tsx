import { Sparkles, Code2, ShieldCheck, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 relative" aria-labelledby="about-heading">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[720px]">
            <div className="eyebrow mb-2.5">04 · Craft &amp; Partnership Model</div>
            <h2 id="about-heading" className="section-title text-[#0b1720]">
              Built with purpose. Engineered for{' '}
              <span className="display-accent">measurable growth.</span>
            </h2>
            <p className="body-lg mt-3.5">
              I partner directly with business owners, founders, and growing companies to build high-converting websites that stand out and scale customer revenue.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e8faf3] text-[#087a5c] text-xs font-bold self-start md:self-end">
            <span className="w-2 h-2 rounded-full bg-[#08b982] animate-pulse" />
            <span>High-Precision Standard</span>
          </div>
        </div>

        {/* High-Density Metric Strip (from Design System Atlas) */}
        <div className="metric-strip mb-12">
          <div className="metric-strip-item">
            <span className="metric-strip-value">20+</span>
            <div className="small text-[#58656a] mt-1 font-medium">Projects Delivered</div>
          </div>
          <div className="metric-strip-item">
            <span className="metric-strip-value">3+</span>
            <div className="small text-[#58656a] mt-1 font-medium">Years Engineering Craft</div>
          </div>
          <div className="metric-strip-item">
            <span className="metric-strip-value text-[#087a5c]">99/100</span>
            <div className="small text-[#58656a] mt-1 font-medium">Average Core Web Vitals</div>
          </div>
          <div className="metric-strip-item">
            <span className="metric-strip-value text-[#08b982]">Sub-Sec</span>
            <div className="small text-[#58656a] mt-1 font-medium">Global CDN Page Loads</div>
          </div>
        </div>

        {/* 3 Pillar Cards + Dark Proof Module (Design System Standard) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pillar 1 */}
          <article className="surface component-card flex flex-col justify-between group">
            <div>
              <div className="icon-box mb-5 group-hover:scale-105 group-hover:bg-[#08b982]/20 transition-all">
                <Sparkles size={20} className="stroke-[2.2]" />
              </div>
              <h3 className="card-title text-[#0b1720] group-hover:text-[#087a5c] transition-colors">Digital Brand Authority</h3>
              <p className="body text-sm mt-2.5">
                Custom visual layouts that instantly convey market dominance, institutional credibility, and high-end brand prestige.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#e3e8e6] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#087a5c]">Bespoke Identity</span>
              <span className="text-xs text-[#7d898d]">Figma → Live Code</span>
            </div>
          </article>

          {/* Pillar 2 */}
          <article className="surface component-card flex flex-col justify-between group">
            <div>
              <div className="icon-box mb-5 group-hover:scale-105 group-hover:bg-[#08b982]/20 transition-all">
                <Code2 size={20} className="stroke-[2.2]" />
              </div>
              <h3 className="card-title text-[#0b1720] group-hover:text-[#087a5c] transition-colors">Conversion-First Engineering</h3>
              <p className="body text-sm mt-2.5">
                Every layout, headline, and button is positioned with one goal: reducing customer hesitation and maximizing qualified quotation inquiries.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#e3e8e6] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#087a5c]">Frictionless Flow</span>
              <span className="text-xs text-[#7d898d]">1-Click Routing</span>
            </div>
          </article>

          {/* Pillar 3: Dark Proof Module (from Design System Atlas) */}
          <article className="surface-dark surface-pad flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="eyebrow text-white/50 mb-2">Commercial Proof</div>
              <div className="text-4xl sm:text-5xl font-extrabold tracking-[-0.05em] text-white mt-1">
                99%+
              </div>
              <div className="text-white/70 text-xs mt-1.5 font-medium">
                Speed score &amp; Lighthouse performance across production client builds
              </div>
              <div className="divider my-5 bg-white/10" />
              <p className="small text-white/65 leading-relaxed">
                Fast websites convert better. By optimizing assets, bundle sizes, and server responses, your site captures visitors before they bounce.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#41dfa9]">
              <ShieldCheck size={16} />
              <span>Conversion-First Optimization</span>
            </div>
          </article>
        </div>

        {/* Partnership Standards Row */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#e3e8e6] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#7d898d]">
            Direct Partnership Standards:
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              'Direct Founder Access',
              'Zero Agency Bureaucracy',
              'Sub-Second Page Loads',
              'Mobile-First Layouts',
              'Clear 4-Week Delivery',
              'Post-Launch Warranty'
            ].map((standard) => (
              <span 
                key={standard} 
                className="px-3 py-1 rounded-full text-xs font-semibold bg-[#f0f4f2] text-[#0b1720] border border-[#e3e8e6]"
              >
                {standard}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
