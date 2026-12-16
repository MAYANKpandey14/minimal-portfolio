import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import HireMe from "@/components/HireMe";
import Contact from "@/components/Contact";
import Booker from "@/components/Booker";
import Footer from "@/components/Footer";
import SEOHead from "@/components/optimized/SEOHead";
import { siteContent } from "@/data/content";

const Index = () => {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[#08b982]/20 selection:text-[#087a5c]">
      <SEOHead
        title={siteContent.seo.title}
        description={siteContent.seo.description}
        canonical={`${siteContent.seo.siteUrl}/`}
        structuredData={siteContent.structuredData}
      />

      <Header />

      <main id="main-content" role="main">
        <Hero />
        <Projects />
        <HireMe />
        <Skills />
        <About />

        {/* Schedule a Discovery Meeting */}
        <section id="book" className="py-16 sm:py-20 relative">
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <div className="max-w-[720px] mb-10 text-left">
              <div className="eyebrow mb-2">Calendar Booking</div>
              <h2 className="section-title text-[#0b1720]">
                Schedule a 30-minute{' '}
                <span className="display-accent">consultation.</span>
              </h2>
              <p className="body-lg mt-3 text-[#58656a]">
                Pick a time that works best for you to discuss project goals, architecture, or conversion strategy.
              </p>
            </div>
            
            <Booker eventSlug="30min" calUsername="mayankpandey404" />
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
