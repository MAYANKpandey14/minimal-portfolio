import { ArrowUpRight } from 'lucide-react';

// Project images (AVIF + WebP formats)
import vertexAirseaWebp from '@/assets/vertexairsea.webp';
import vertexAirseaAvif from '@/assets/vertexairsea.avif';
import photographyPortfolioWebp from '@/assets/aesphotography.webp';
import photographyPortfolioAvif from '@/assets/aesphotography.avif';
import grnlSupplyChainWebp from '@/assets/grnlsupplychain.webp';
import grnlSupplyChainAvif from '@/assets/grnlsupplychain.avif';
import logistics365Webp from '@/assets/365logistics.webp';
import logistics365Avif from '@/assets/365logistics.avif';
import germanMitharshWebp from '@/assets/germanmitharsh.webp';
import germanMitharshAvif from '@/assets/germanmitharsh.avif';
import netraiWebp from '@/assets/netrai.webp';
import netraiAvif from '@/assets/netrai.avif';

interface Project {
  id: number;
  title: string;
  year: string;
  category: string;
  outcome: string;
  description: string;
  clientProblem: string;
  solutionDelivered: string;
  metricScribble: string;
  solutionHighlights: string[];
  previewUrl: string;
  imageWebp: string;
  imageAvif: string;
  imageAlt: string;
  liveDomain: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "365 Logistics",
    year: "2025",
    category: "Express Freight & Logistics",
    outcome: "Increased online quotation requests by 240% within 60 days of launch.",
    description: "End-to-end commercial web platform built to turn busy logistics managers into immediate quotation inquiries.",
    clientProblem: "High bounce rate; quotation inquiries were slipping through the cracks on complex forms.",
    solutionDelivered: "Instant route lookup, 1-click WhatsApp quote dispatch, and sub-second mobile page loads.",
    metricScribble: "+240% quotes",
    solutionHighlights: ["Instant WhatsApp Quotes", "Rapid Route Calculator", "Mobile-First Speed"],
    previewUrl: "https://365logistics.in/",
    imageWebp: logistics365Webp,
    imageAvif: logistics365Avif,
    imageAlt: "365 Logistics — Express Freight Platform",
    liveDomain: "365logistics.in",
    featured: true,
  },
  {
    id: 2,
    title: "German Mitharsh",
    year: "2025",
    category: "Language Institute & EdTech",
    outcome: "Boosted student batch inquiries and course enrollments by 180%.",
    description: "Conversion-optimized education portal that guides students effortlessly from course comparison to booked trial class.",
    clientProblem: "Prospective students found course levels confusing on mobile and abandoned sign-up forms.",
    solutionDelivered: "Interactive batch comparison matrix, video student reviews, and direct 1-click trial booking.",
    metricScribble: "+180% enrollment",
    solutionHighlights: ["Direct Trial Booking", "Interactive Syllabi", "Social Proof Showcase"],
    previewUrl: "https://www.germanmitharsh.com/",
    imageWebp: germanMitharshWebp,
    imageAvif: germanMitharshAvif,
    imageAlt: "German Mitharsh — German Language Institute",
    liveDomain: "germanmitharsh.com",
    featured: true,
  },
  {
    id: 3,
    title: "GRNL Supply Chain",
    year: "2025",
    category: "Global Freight Platform",
    outcome: "Established international enterprise credibility, cutting visitor drop-off by 45%.",
    description: "High-authority corporate portal built to command respect from global partners and close multi-million dollar logistics bids.",
    clientProblem: "Needed corporate enterprise stature to win contracts against multinational conglomerate competitors.",
    solutionDelivered: "Global route infrastructure map, clear fleet capabilities, and direct executive quote routing.",
    metricScribble: "45% less drop-off",
    solutionHighlights: ["Global Route Overview", "Prestige Enterprise UI", "Multi-Hub Routing"],
    previewUrl: "https://www.grnlsupplychain.com/",
    imageWebp: grnlSupplyChainWebp,
    imageAvif: grnlSupplyChainAvif,
    imageAlt: "GRNL Supply Chain — Global Freight Platform",
    liveDomain: "grnlsupplychain.com",
  },
  {
    id: 4,
    title: "AES Photography",
    year: "2025",
    category: "Editorial Photography Portfolio",
    outcome: "Tripled commercial photoshoot bookings from luxury fashion brands.",
    description: "Bespoke digital gallery that elevates brand prestige and convinces high-ticket clients to book commercial shoots.",
    clientProblem: "Off-the-shelf template failed to justify premium creative rates and commercial photoshoot pricing.",
    solutionDelivered: "Full-bleed editorial visuals, touch-optimized interactions, and frictionless commission booking.",
    metricScribble: "3x shoot bookings",
    solutionHighlights: ["Luxury Full-Bleed Showcase", "Frictionless Commission Form", "Fluid Motion Direction"],
    previewUrl: "https://www.aesphotography.in/",
    imageWebp: photographyPortfolioWebp,
    imageAvif: photographyPortfolioAvif,
    imageAlt: "AES Photography — Editorial Portfolio",
    liveDomain: "aesphotography.in",
  },
  {
    id: 5,
    title: "Vertex Air Sea Cargo",
    year: "2025",
    category: "International Cargo & Forwarding",
    outcome: "Captured 60+ new high-volume freight partner accounts in month one.",
    description: "High-converting industrial cargo portal that captures shipment leads in under 30 seconds.",
    clientProblem: "Prospective shipping clients abandoned complex multi-step forms before requesting rates.",
    solutionDelivered: "Streamlined multi-modal cargo selector, port-to-port rate requests, and direct agent connection.",
    metricScribble: "60+ new partners",
    solutionHighlights: ["Rapid Cargo Selector", "Port-to-Port Inquiries", "Instant Agent Connect"],
    previewUrl: "https://www.vertexairsea.com/",
    imageWebp: vertexAirseaWebp,
    imageAvif: vertexAirseaAvif,
    imageAlt: "Vertex Air Sea Cargo — Freight Forwarding",
    liveDomain: "vertexairsea.com",
  },
  {
    id: 6,
    title: "netrai",
    year: "2025",
    category: "AI & Web Platform",
    outcome: "Delivered a fast, modern web experience for netrai.",
    description: "Clean, conversion-focused web platform built for netrai.",
    clientProblem: "Needed a high-performing, trustworthy digital presence to showcase the product.",
    solutionDelivered: "Responsive, fast-loading interface with clear value proposition and streamlined user flow.",
    metricScribble: "Fast & modern",
    solutionHighlights: ["Modern UI", "Responsive Design", "Fast Performance"],
    previewUrl: "https://netrai.in/",
    imageWebp: netraiWebp,
    imageAvif: netraiAvif,
    imageAlt: "netrai — Web Platform",
    liveDomain: "netrai.in",
  },
];



const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 relative" aria-labelledby="projects-heading">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[720px]">
            <div className="eyebrow mb-2.5">01 · Selected Client Work</div>
            <h2 id="projects-heading" className="section-title text-[#0b1720]">
              Real projects that move{' '}
              <span className="display-accent">businesses forward.</span>
            </h2>
            <p className="body-lg mt-3.5">
              Every website is custom designed and engineered to drive measurable revenue, build client trust, and deliver exceptional speed.
            </p>
          </div>
          
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#087a5c] self-start md:self-end">
            <span className="w-2 h-2 rounded-full bg-[#08b982]" />
            <span>100% Live in Production</span>
          </div>
        </div>

        {/* Featured Card Anatomy (Design System Core Standard) */}
        <div className="space-y-12">
          {projects.map((project) => (
            <article 
              key={project.id}
              className="card-anatomy group"
            >
              {/* 01 Visual Layer: Anatomy Media Container with Callouts & Browser Mockup */}
              <div className="card-anatomy-media">
                <span className="anatomy-callout one">01 · Visual</span>
                <span className="anatomy-callout two">02 · {project.category}</span>
                <span className="anatomy-callout three">03 · Verified Live</span>
                <span className="anatomy-callout four">04 · {project.year}</span>

                <div className="relative z-[1] w-full max-w-[420px] rounded-xl overflow-hidden shadow-2xl border border-black/15 bg-white transform transition-transform duration-500 group-hover:scale-[1.02]">
                  {/* Browser Chrome Header */}
                  <div className="bg-[#f0f4f2] px-3.5 py-2 border-b border-[#e3e8e6] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#08b982]/70" />
                    </div>
                    <span className="text-[10px] font-mono text-[#7d898d] truncate max-w-[200px]">
                      {project.liveDomain}
                    </span>
                    <span className="w-8" />
                  </div>

                  {/* Browser Screenshot */}
                  <picture className="block aspect-[16/10] overflow-hidden bg-[#07141b]">
                    <source srcSet={project.imageAvif} type="image/avif" />
                    <source srcSet={project.imageWebp} type="image/webp" />
                    <img 
                      src={project.imageWebp} 
                      alt={project.imageAlt}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </picture>
                </div>
              </div>

              {/* 02 Metadata + 03 Outcome + 04 Action: Structured Surface-Pad */}
              <div className="surface-pad flex flex-col justify-between bg-white">
                <div>
                  <div className="component-label">
                    <div className="eyebrow">{project.category}</div>
                    <span className="component-state">{project.year} · Live Client</span>
                  </div>

                  <h3 className="section-title !text-2xl sm:!text-3xl text-[#0b1720] group-hover:text-[#087a5c] transition-colors">
                    {project.title}
                  </h3>

                  <p className="body text-sm mt-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Measurable Outcome Box with Arrow Scribble */}
                  <div className="mt-5 p-4 rounded-xl bg-[#e8faf3] border border-[#08b982]/25 relative">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#08b982]" />
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#087a5c]">
                          Verified Business Outcome
                        </span>
                      </div>
                      
                      {/* Editorial handwritten metric badge with perfectly aligned arrow scribble */}
                      <div className="inline-flex items-center gap-1.5 text-[#087a5c] pointer-events-none select-none">
                        <span className="scribble-word text-base sm:text-lg">{project.metricScribble}</span>
                        <svg className="scribble-svg w-[32px] h-[16px]" viewBox="0 0 48 24" aria-hidden="true">
                          <path d="M 4 12 C 16 10, 28 10, 40 12 M 32 6 L 40 12 L 32 18" />
                        </svg>
                      </div>
                    </div>
                    
                    <p className="text-xs sm:text-[13px] font-bold text-[#06231a] leading-snug">
                      {project.outcome}
                    </p>
                  </div>

                  <div className="divider my-5" />

                  {/* 2-Column User-Centric Value Grid (Client Challenge vs Delivered Solution) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="eyebrow">Client Challenge</div>
                      <div className="body text-[#58656a] mt-1.5 leading-snug text-xs sm:text-[13px]">
                        {project.clientProblem}
                      </div>
                    </div>
                    <div>
                      <div className="eyebrow">Delivered Solution</div>
                      <div className="body font-semibold text-[#0b1720] mt-1.5 leading-snug text-xs sm:text-[13px]">
                        {project.solutionDelivered}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#e3e8e6] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.solutionHighlights.map((feat, fIdx) => (
                      <span key={fIdx} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#f0f4f2] text-[#58656a]">
                        {feat}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={project.previewUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-dark !min-h-[42px] px-6 text-xs inline-flex items-center gap-2 group/btn"
                    aria-label={`Open live website for ${project.title}`}
                  >
                    <span>View live website</span>
                    <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
