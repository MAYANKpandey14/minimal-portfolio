import { useEffect, useRef, useState } from 'react';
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
    title: "Netra AI",
    year: "2026",
    category: "AI Engineering Lab & Studio",
    outcome: "Positioned India's premier AI-native engineering lab to attract enterprise R&D partnerships and high-conviction talent.",
    description: "Precision-engineered digital flagship for an AI-native product studio and research lab building spatial intelligence and vision systems.",
    clientProblem: "Needed an authoritative web presence reflecting deep-tech engineering rigor rather than generic AI templates.",
    solutionDelivered: "Interactive 3D point-cloud hero, architectural editorial layout, and streamlined project initialization flow.",
    metricScribble: "AI-native flagship",
    solutionHighlights: ["3D Point-Cloud Hero", "Editorial Architecture", "Zero-to-One R&D Showcase"],
    previewUrl: "https://netraai.co.in/",
    imageWebp: netraiWebp,
    imageAvif: netraiAvif,
    imageAlt: "Netra AI — Spatial Intelligence & AI Engineering Lab",
    liveDomain: "netraai.co.in",
    featured: true,
  },
  {
    id: 2,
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
    id: 3,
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
    id: 4,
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
    id: 5,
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
    id: 6,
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
];



const Projects = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let isRunning = false;

    const computeTarget = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const raw = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      targetProgressRef.current = clamped * (projects.length - 1);
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.0008) {
        currentProgressRef.current = target;
        setProgress(target);
        isRunning = false;
        return;
      }

      // Cap per-frame step so fast scrolls still glide one card at a time
      const step = Math.sign(diff) * Math.min(Math.abs(diff) * 0.14, 0.045);
      const next = current + step;
      currentProgressRef.current = next;
      setProgress(next);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      computeTarget();
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentProgressRef.current = targetProgressRef.current;
    setProgress(targetProgressRef.current);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToProject = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const totalScrollable = track.offsetHeight - window.innerHeight;
    const targetTop =
      track.getBoundingClientRect().top +
      window.scrollY +
      (index / (projects.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const N = projects.length;
  const activeIndex = ((Math.round(progress) % N) + N) % N;

  return (
    <section id="projects" className="pt-20 sm:pt-28 pb-12 sm:pb-16 relative" aria-labelledby="projects-heading">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[720px]">
            <div className="eyebrow mb-2.5">01 · Selected Client Work</div>
            <h2 id="projects-heading" className="section-title text-[#0b1720]">
              Websites built to win trust and{' '}
              <span className="display-accent">drive inquiries.</span>
            </h2>
            <p className="body-lg mt-3.5">
              See how we replaced slow, outdated, or generic sites with fast, conversion-focused platforms across logistics, AI, education, and creative studios.
            </p>
          </div>
          
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#087a5c] self-start md:self-end">
            <span className="w-2 h-2 rounded-full bg-[#08b982]" />
            <span>100% Live in Production</span>
          </div>
        </div>
      </div>

      {/* Scroll-Driven Card Train */}
      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${projects.length * 95}vh` }}
      >
        <div
          className="sticky top-20 h-[calc(100vh-6rem)] flex flex-col items-center justify-center overflow-x-clip px-4 sm:px-8 py-4"
          style={{ perspective: '1400px' }}
        >
          <div
            className="relative z-10 w-full max-w-[680px] h-[520px] sm:h-[575px] flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {projects.map((project, index) => {
              let offset = (((index - progress) % N) + N) % N;
              if (offset > N / 2) offset -= N;
              const absOffset = Math.abs(offset);
              const translateX = `${offset * 108}%`;
              const translateZ = `${-Math.pow(absOffset, 1.4) * 140}px`;
              const translateY = `${Math.pow(absOffset, 1.6) * 24}px`;
              const rotateY = `${Math.max(-22, Math.min(22, -offset * 16))}deg`;
              const isActive = absOffset < 0.45;
              const isVisible = absOffset < 1.6;

              return (
                <article
                  key={project.id}
                  className="card-anatomy group absolute inset-0 w-full h-full flex flex-col will-change-transform"
                  style={{
                    zIndex: Math.round((N - absOffset) * 10),
                    opacity: isVisible ? 1 : 0,
                    pointerEvents: isActive ? 'auto' : 'none',
                    transform: `translate3d(${translateX}, ${translateY}, ${translateZ}) rotateY(${rotateY})`,
                  }}
                >
                  {/* 01 Visual Layer: Clean Clickable 16:9 Website Hero */}
                  <a
                    href={project.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live website (${project.liveDomain})`}
                    className="card-anatomy-media cursor-pointer aspect-[16/9] w-full shrink-0"
                  >
                    <picture className="block w-full h-full overflow-hidden">
                      <source srcSet={project.imageAvif} type="image/avif" />
                      <source srcSet={project.imageWebp} type="image/webp" />
                      <img
                        src={project.imageWebp}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        loading={index === 0 ? 'eager' : 'lazy'}
                      />
                    </picture>
                  </a>

                  {/* 02 Essential Details & Action */}
                  <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col justify-between overflow-hidden">
                    <div>
                      <div className="eyebrow mb-1">
                        {project.category} · {project.year}
                      </div>

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="section-title !text-xl sm:!text-2xl text-[#0b1720] group-hover:text-[#087a5c] transition-colors">
                          {project.title}
                        </h3>
                        <div className="inline-flex items-center gap-1.5 text-[#087a5c] pointer-events-none select-none">
                          <span className="scribble-word text-sm sm:text-base">{project.metricScribble}</span>
                          <svg className="scribble-svg w-[24px] h-[12px]" viewBox="0 0 48 24" aria-hidden="true">
                            <path d="M 4 12 C 16 10, 28 10, 40 12 M 32 6 L 40 12 L 32 18" />
                          </svg>
                        </div>
                      </div>

                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#58656a] leading-relaxed line-clamp-2">
                        {project.outcome}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#e3e8e6] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.solutionHighlights.map((feat, fIdx) => (
                          <span key={fIdx} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#f0f4f2] text-[#58656a]">
                            {feat}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark !min-h-[36px] px-4 text-xs inline-flex items-center gap-1.5 group/btn"
                        aria-label={`Open live website for ${project.title}`}
                      >
                        <span>View live website</span>
                        <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Scroll Progress & Quick Jump Indicator */}
          <div className="mt-6 flex items-center gap-3 z-30">
            <span className="text-[11px] font-mono font-bold text-[#58656a]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => scrollToProject(idx)}
                  aria-label={`Jump to ${p.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-6 bg-[#08b982]'
                      : 'w-1.5 bg-[#0b1720]/20 hover:bg-[#0b1720]/40'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-[#7d898d] hidden sm:inline">
              Scroll to cycle
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
