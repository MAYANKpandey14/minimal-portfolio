// Centralized content management
export const siteContent = {
  personal: {
    name: "Mayank Pandey",
    title: "Freelance Web Designer & Developer",
    tagline: "I build high-converting websites and scalable web applications that help businesses establish digital authority and scale online revenue.",
    email: "mayankpandeyofficial404@gmail.com",
    phone: "+91 7505728099",
    whatsapp: "https://wa.me/917505728099?text=Hi%20Mayank%2C%20I'd%20like%20to%20discuss%20a%20web%20project.",
    location: "India",
    availability: "Available for Projects"
  },
  
  navigation: [
    { href: "#projects", label: "Projects", ariaLabel: "Browse selected client work and measurable results" },
    { href: "#hire-me", label: "Process", ariaLabel: "View 4-week execution timeline and sprint roadmap" },
    { href: "#services", label: "Services", ariaLabel: "View web design and conversion optimization services" },
    { href: "#about", label: "About", ariaLabel: "Learn about my craft and direct partnership model" },
    { href: "#contact", label: "Contact", ariaLabel: "Start a project or send an enquiry" }
  ],

  services: [
    {
      title: "Custom Web Design & Branding",
      description: "Bespoke visual layouts designed to capture your unique brand identity, establish deep trust, and turn first-time visitors into paying clients.",
      icon: "Figma"
    },
    {
      title: "Full-Stack Web Development",
      description: "Scalable, maintainable web applications engineered with React, Next.js, and TypeScript for ultra-low latency and smooth interactivity.",
      icon: "Code"
    },
    {
      title: "Product Interfaces & SaaS",
      description: "Clean, responsive interfaces for internal dashboards, client portals, and SaaS platforms engineered for clarity and cognitive ease.",
      icon: "Monitor"
    },
    {
      title: "SEO & Search Visibility",
      description: "Comprehensive technical SEO, JSON-LD structured schema, and blazing load speeds that help your business rank at the top of Google searches.",
      icon: "Globe"
    },
    {
      title: "Conversion Rate Optimization",
      description: "Engineered call-to-action paths, frictionless form flows, and mobile-first responsive layouts that reliably turn clicks into qualified leads.",
      icon: "Layout"
    },
    {
      title: "E-Commerce & Digital Storefronts",
      description: "Conversion-optimized e-commerce experiences with secure payment gateway integrations, rapid checkouts, and easy product catalogs.",
      icon: "ShoppingBag"
    }
  ],

  social: {
    linkedin: "https://www.linkedin.com/in/mayankpandey-21a5bb195/",
    github: "https://github.com/MAYANKpandey14",
    whatsapp: "https://wa.me/917505728099?text=Hi%20Mayank%2C%20I'd%20like%20to%20discuss%20a%20web%20project.",
    email: "mayankpandeyofficial404@gmail.com"
  },

  seo: {
    title: "Mayank Pandey | Freelance Web Designer & Developer",
    description: "Freelance Web Designer & Developer building high-converting websites and scalable React web applications engineered for speed, trust, and business revenue.",
    keywords: ["Freelance Web Designer", "Web Developer", "High-Converting Websites", "React Developer", "UI/UX Design", "Custom Web Development", "Web Design India", "TypeScript Developer", "Next.js Developer"],
    author: "Mayank Pandey",
    siteUrl: "https://mayankpandey.dev",
    ogImage: "/og-image.png"
  },

  proposalSeo: {
    title: "Shopify Store Development Proposal | Mayank Pandey",
    description: "Detailed Shopify store development proposal: scope, timeline, deliverables, and pricing for a conversion-focused e-commerce build.",
    canonical: "https://mayankpandey.dev/proposal",
    ogImage: "/og-image.png"
  },

  structuredData: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://mayankpandey.dev/#person",
        "name": "Mayank Pandey",
        "jobTitle": "Freelance Web Designer & Developer",
        "description": "Freelance web designer & developer helping businesses establish digitally and scale online revenue.",
        "email": "mayankpandeyofficial404@gmail.com",
        "telephone": "+91-7505728099",
        "url": "https://mayankpandey.dev",
        "image": "https://mayankpandey.dev/og-image.png",
        "sameAs": [
          "https://www.linkedin.com/in/mayankpandey-21a5bb195/",
          "https://github.com/MAYANKpandey14"
        ],
        "knowsAbout": [
          "Web Design",
          "UI/UX Design",
          "Conversion Optimization",
          "React",
          "TypeScript",
          "Node.js",
          "Full Stack Development",
          "Search Engine Optimization"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://mayankpandey.dev/#website",
        "url": "https://mayankpandey.dev",
        "name": "Mayank Pandey | Freelance Web Designer & Developer",
        "publisher": { "@id": "https://mayankpandey.dev/#person" }
      }
    ]
  },

  proposalStructuredData: {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Shopify Store Development",
    "serviceType": "E-commerce Website Development",
    "description": "End-to-end Shopify store development including setup, design, product catalog, WhatsApp integration, SEO, and launch.",
    "provider": {
      "@type": "Person",
      "name": "Mayank Pandey",
      "url": "https://mayankpandey.dev"
    },
    "areaServed": "Worldwide",
    "offers": {
      "@type": "Offer",
      "price": "40000",
      "priceCurrency": "INR",
      "url": "https://mayankpandey.dev/proposal"
    }
  }
};

export const technologies = [
  { name: "JavaScript", Icon: "Code", category: "Frontend" },
  { name: "UI/UX", Icon: "Figma", category: "Design" },
  { name: "SQL", Icon: "Database", category: "Backend" },
  { name: "React", Icon: "Globe", category: "Frontend" },
  { name: "Node.js", Icon: "Server", category: "Backend" },
  { name: "CSS", Icon: "Layout", category: "Frontend" },
  { name: "Responsive", Icon: "Monitor", category: "Frontend" },
  { name: "Next.js", Icon: "Laptop", category: "Frontend" },
  { name: "Git", Icon: "Github", category: "Tools" },
  { name: "JSON", Icon: "FileJson", category: "Data" },
  { name: "TypeScript", Icon: "Binary", category: "Frontend" },
  { name: "HTML", Icon: "Code", category: "Frontend" }
];
