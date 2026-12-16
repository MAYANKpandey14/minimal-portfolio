import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col justify-between text-[#0b1720]">
      <Header />
      <div className="text-center max-w-lg mx-auto px-6 py-24 my-auto">
        <div className="eyebrow mb-3">404 · Page Not Found</div>
        <h1 className="text-7xl sm:text-8xl font-extrabold tracking-[-0.06em] text-[#0b1720] mb-4">
          Lost in <span className="display-accent">space.</span>
        </h1>
        <p className="body text-base text-[#58656a] mb-8 leading-relaxed">
          The page or route you're looking for doesn't exist or has moved to a new destination.
        </p>
        <a 
          href="/" 
          className="btn btn-dark inline-flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          <span>Return to Homepage</span>
        </a>
      </div>
      <div className="py-6 text-center text-xs text-[#7d898d] border-t border-[#e3e8e6]">
        <span>© {new Date().getFullYear()} Mayank Pandey</span>
      </div>
    </div>
  );
};

export default NotFound;
