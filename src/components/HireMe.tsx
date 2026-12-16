import { Search, Layout, Code, Rocket, ArrowRight } from 'lucide-react';

const timelineSteps = [
  {
    week: "Week 01",
    phase: "Discovery & Strategy",
    icon: Search,
    description: "We pinpoint your ideal customer, audit competitors, and architect the high-converting offer structure."
  },
  {
    week: "Week 02",
    phase: "Design & Copy Flow",
    icon: Layout,
    description: "Interactive visual designs crafted to establish market prestige, overcome customer objections, and drive action."
  },
  {
    week: "Week 03",
    phase: "Build & Integration",
    icon: Code,
    description: "Fast, reliable build with 1-click inquiry routing (WhatsApp, forms, calendars) and sub-second page speeds."
  },
  {
    week: "Week 04",
    phase: "Launch & Go-Live",
    icon: Rocket,
    description: "Domain setup, Google search verification, and a recorded video walk-through so you are ready to take clients."
  }
];

const HireMe = () => {
  return (
    <section id="hire-me" className="py-16 sm:py-24 relative" aria-labelledby="hire-heading">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Head */}
        <div className="max-w-[760px] mb-12 sm:mb-16">
          <div className="eyebrow mb-2.5">02 · Process &amp; Workflow</div>
          <h2 id="hire-heading" className="section-title text-[#0b1720]">
            A predictable 4-week path from kickoff to{' '}
            <span className="display-accent">revenue.</span>
          </h2>
          <p className="body-lg mt-3.5">
            Transparent milestones, direct communication, and a focused sprint with zero agency bureaucracy or missed deadlines.
          </p>
        </div>

        {/* 4-Week Project Timeline + Editorial Scribble Accent (Design System Core Standard) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
          {/* Vertical Timeline Rail */}
          <div className="surface surface-pad">
            <div className="eyebrow mb-2">4-Week Structured Sprint</div>
            <h3 className="card-title text-xl text-[#0b1720] mb-6">
              How we take your project from kickoff to launch.
            </h3>

            <div className="timeline-rail">
              {timelineSteps.map((step, sIdx) => {
                const Icon = step.icon;
                return (
                  <div key={sIdx} className="timeline-event">
                    <div className="timeline-node">
                      <Icon size={16} />
                    </div>
                    <div className="p-4 rounded-xl border border-[#e3e8e6] bg-[#f7f8f7]">
                      <div className="flex items-center justify-between text-xs font-bold text-[#7d898d]">
                        <span className="text-[#087a5c] uppercase tracking-wider">{step.week}</span>
                        <span className="text-[#0b1720] font-extrabold">{step.phase}</span>
                      </div>
                      <p className="small text-[#58656a] mt-1.5 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editorial Philosophy Surface */}
          <div className="surface surface-tinted surface-pad flex flex-col justify-between h-full min-h-[460px] relative overflow-hidden">
            <div>
              {/* Header with single purposeful editorial annotation */}
              <div className="flex items-center justify-between mb-4">
                <div className="eyebrow">Editorial Philosophy</div>
                <div className="hidden sm:inline-flex items-center gap-1.5 text-[#087a5c] pointer-events-none select-none">
                  <span className="scribble-word text-xl">systems &gt; pages</span>
                  <svg className="scribble-svg w-[36px] h-[18px]" viewBox="0 0 80 40" aria-hidden="true">
                    <path d="M 6 20 C 26 14, 52 14, 72 20 M 60 12 L 72 20 L 60 28" />
                  </svg>
                </div>
              </div>

              <div className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-[#0b1720] leading-[1.1]">
                Design it clean.<br />
                Build it{' '}
                <span className="scribble-wrap text-[#087a5c]">
                  properly.
                  <svg className="scribble-underline" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 12c18 5 32-3 47 1 18 4 30 1 49-4" />
                  </svg>
                </span>
              </div>

              <p className="body text-sm mt-5 text-[#58656a] leading-relaxed">
                A good website is not just a digital business card. It is your best salesperson, working 24/7 with zero downtime to position your brand with prestige and convert inbound traffic.
              </p>

              <div className="mt-8 space-y-3 pt-6 border-t border-[#08b982]/20">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#087a5c]">
                  <span className="scribble-word text-lg">make it useful</span>
                  <span className="text-[#7d898d] font-normal">· zero filler, focus on clarity</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#087a5c]">
                  <span className="scribble-word text-lg">ship on time</span>
                  <span className="text-[#7d898d] font-normal">· weekly milestones with recorded demo reviews</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#08b982]/20">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold text-[#087a5c]">
                  Direct senior execution · Zero agency bloat
                </span>
                <a href="#contact" className="btn btn-dark w-full sm:w-auto justify-center">
                  <span>Start your project now</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HireMe;
