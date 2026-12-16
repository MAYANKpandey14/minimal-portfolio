import { useState } from 'react';
import { Mail, MessageCircle, Clock, Calendar, CheckCircle, ArrowRight, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { siteContent } from "@/data/content";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Marketing website',
    brief: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { sendEmail } = await import('@/lib/email');
      
      await sendEmail({
        name: formData.name,
        email: formData.email,
        subject: `Project Inquiry: ${formData.type} - from ${formData.name}`,
        message: `Project Type: ${formData.type}\n\nBrief:\n${formData.brief}`,
      });

      setSubmitted(true);
      toast({
        title: "Enquiry captured",
        description: "Thank you for reaching out. I'll get back to you within 12 hours!",
        duration: 5000,
      });

      setFormData({
        name: '',
        email: '',
        type: 'Marketing website',
        brief: ''
      });

      setTimeout(() => setSubmitted(false), 4000);
    } catch (error: unknown) {
      console.error('Error sending email:', error);
      toast({
        title: "Error sending inquiry",
        description: "There was a problem sending your message. Please reach out directly on WhatsApp or Email.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 relative" aria-labelledby="contact-heading">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* Section Head with Design System Scribble Arrow */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[760px]">
            <div className="eyebrow mb-2.5">05 · Start a Project</div>
            <h2 id="contact-heading" className="section-title text-[#0b1720]">
              Every important action should end with a{' '}
              <span className="display-accent">clear next step.</span>
            </h2>
            <p className="body-lg mt-3.5">
              Ready to build a website that delivers results? Send your project brief below, schedule a quick discovery call, or drop a line on WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-6 self-start md:self-end">
            <div className="scribble-arrow shrink-0 hidden sm:flex">
              <span className="scribble-note">make it easy<br />to say hello.</span>
              <svg className="scribble-svg w-[88px] h-[50px]" viewBox="0 0 96 54" aria-hidden="true">
                <path d="M 10 14 C 36 12, 58 22, 78 42 M 65 38 L 78 42 L 74 29" />
              </svg>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#087a5c] self-end sm:self-center">
              <span className="w-2 h-2 rounded-full bg-[#08b982] animate-pulse" />
              <span>Currently Accepting New Projects</span>
            </div>
          </div>
        </div>

        {/* 2-Column Contact Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Column: Direct Outreach & Availability Info */}
          <article className="surface surface-pad flex flex-col justify-between h-full">
            <div>
              <div className="component-label">
                <div className="eyebrow">Direct Contact</div>
                <span className="component-state">Available Now</span>
              </div>
              <h3 className="card-title text-2xl text-[#0b1720] mb-3">
                Let&apos;s build something useful together.
              </h3>
              <p className="body text-sm text-[#58656a] leading-relaxed mb-8">
                I take on a limited number of client projects at a time to guarantee direct communication, rapid iteration, and senior-level execution from day one.
              </p>

              <div className="space-y-4">
                <a 
                  href={`mailto:${siteContent.personal.email}`}
                  className="p-4 rounded-xl border border-[#e3e8e6] bg-[#f7f8f7] flex items-center gap-4 hover:border-[#08b982]/40 hover:bg-[#e8faf3]/30 transition-all group"
                >
                  <div className="icon-box shrink-0 group-hover:scale-105 group-hover:bg-[#08b982]/20 transition-all">
                    <Mail size={18} />
                  </div>
                  <div>
                    <strong className="text-xs font-bold uppercase tracking-wider text-[#7d898d] block">
                      Email Directly
                    </strong>
                    <span className="text-sm font-semibold text-[#0b1720] group-hover:text-[#087a5c] transition-colors">
                      {siteContent.personal.email}
                    </span>
                  </div>
                </a>

                <a 
                  href={siteContent.personal.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-[#e3e8e6] bg-[#f7f8f7] flex items-center gap-4 hover:border-[#08b982]/40 hover:bg-[#e8faf3]/30 transition-all group"
                >
                  <div className="icon-box shrink-0 group-hover:scale-105 group-hover:bg-[#08b982]/20 transition-all">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <strong className="text-xs font-bold uppercase tracking-wider text-[#7d898d] block">
                      WhatsApp Quick Chat
                    </strong>
                    <span className="text-sm font-semibold text-[#0b1720] group-hover:text-[#087a5c] transition-colors">
                      {siteContent.personal.phone}
                    </span>
                  </div>
                </a>

                <div className="p-4 rounded-xl border border-[#e3e8e6] bg-[#f7f8f7] flex items-center gap-4">
                  <div className="icon-box shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <strong className="text-xs font-bold uppercase tracking-wider text-[#7d898d] block">
                      Response Guarantee
                    </strong>
                    <span className="text-sm font-semibold text-[#0b1720]">
                      Replies within 12 hours (Mon – Sat)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#e3e8e6]">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#08b982] animate-ping" />
                <span className="text-xs font-bold text-[#087a5c]">
                  Next build window available: Immediate start
                </span>
              </div>
            </div>
          </article>

          {/* Right Column: Structured Project Enquiry Form */}
          <article className="surface surface-pad">
            <div className="component-label mb-6">
              <div className="eyebrow">Project Enquiry Form</div>
              <span className="component-state text-[#087a5c]">Zero Obligation</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="form-name" className="text-xs font-bold text-[#58656a] block mb-2">
                  Your Name *
                </label>
                <input
                  id="form-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Henderson"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-[#d1dad6] bg-white text-[#0b1720] text-sm focus:outline-none focus:border-[#08b982] focus:ring-4 focus:ring-[#08b982]/12 transition-all"
                />
              </div>

              <div>
                <label htmlFor="form-email" className="text-xs font-bold text-[#58656a] block mb-2">
                  Work Email *
                </label>
                <input
                  id="form-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-[#d1dad6] bg-white text-[#0b1720] text-sm focus:outline-none focus:border-[#08b982] focus:ring-4 focus:ring-[#08b982]/12 transition-all"
                />
              </div>

              <div>
                <label htmlFor="form-type" className="text-xs font-bold text-[#58656a] block mb-2">
                  Project Type *
                </label>
                <select
                  id="form-type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 rounded-xl border border-[#d1dad6] bg-white text-[#0b1720] text-sm focus:outline-none focus:border-[#08b982] focus:ring-4 focus:ring-[#08b982]/12 transition-all"
                >
                  <option value="Marketing website">Marketing Website (Launch / Rebrand)</option>
                  <option value="Full-stack web application">Full-Stack Web Application (React / Next.js)</option>
                  <option value="SaaS / product interface">SaaS or Product Dashboard UI</option>
                  <option value="E-Commerce Storefront">E-Commerce Storefront (Shopify / Custom)</option>
                  <option value="Design system">Design System &amp; Component Library</option>
                </select>
              </div>

              <div>
                <label htmlFor="form-brief" className="text-xs font-bold text-[#58656a] block mb-2">
                  Project Brief &amp; Goals *
                </label>
                <textarea
                  id="form-brief"
                  name="brief"
                  required
                  rows={4}
                  value={formData.brief}
                  onChange={handleChange}
                  placeholder="Tell me about what you are trying to build, key deadlines, or existing website URLs..."
                  className="w-full p-4 rounded-xl border border-[#d1dad6] bg-white text-[#0b1720] text-sm focus:outline-none focus:border-[#08b982] focus:ring-4 focus:ring-[#08b982]/12 transition-all resize-y"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn w-full justify-center !min-h-[48px] text-sm font-bold ${
                    submitted 
                      ? 'bg-[#08b982] text-white' 
                      : 'btn-dark'
                  }`}
                >
                  {submitted ? (
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle size={16} />
                      Enquiry captured successfully!
                    </span>
                  ) : isSubmitting ? (
                    <span>Sending brief...</span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <span>Send project enquiry</span>
                      <Send size={14} />
                    </span>
                  )}
                </button>
              </div>
            </form>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Contact;
