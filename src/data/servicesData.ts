import { ServiceItem, CaseStudy, Testimonial, FAQItem } from '../types';

export const BUSINESS_INFO = {
  name: "JB Digital Marketing",
  alternateName: "JB AI Digital Market",
  tagline: "High-Converting AI Marketing & Technical Business Operations",
  founder: "Gurvinder Singh Barmi",
  phone: "+91 8287876038",
  phoneRaw: "+918287876038",
  whatsapp: "+91 8287876038",
  whatsappRaw: "918287876038",
  location: "Sector 67, Gurugram, Haryana, India",
  pinCode: "122102",
  scope: "Pan India & Global",
  email: "contact@jbaidigitalmarket.com",
  operatingHours: "Monday – Saturday: 9:00 AM – 8:30 PM IST",
  googleMapsQuery: "Sector+67+Gurugram+Haryana",
  whatsappDefaultMsg: encodeURIComponent("Hello Gurvinder Ji, I want to discuss digital marketing and business growth solutions with JB Digital Marketing.")
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-optimization",
    category: "core",
    title: "Custom Landing Page Generator & Web Optimization",
    badge: "High Conversion & Speed",
    iconName: "Globe",
    shortDesc: "Ultra-fast, mobile-first, SEO & GEO-optimized HTML templates and lightweight Blogger business websites engineered for maximum lead conversion.",
    deliverables: [
      "SEO & GEO-optimized lightweight HTML5/Tailwind conversion templates",
      "Custom Blogger website setups (cloud-hosted, fast global CDN)",
      "Core Web Vitals optimization for fast loading",
      "Direct Call & WhatsApp click-to-chat integration",
      "Lead generation forms hooked to email & WhatsApp alerts",
      "Mobile responsive testing across device screen resolutions"
    ],
    techStack: ["HTML5 / Semantic CSS", "Tailwind CSS", "Blogger CMS", "Vite", "JavaScript"],
    conversionImpact: "Higher inquiry rate compared to bloated standard sites",
    recommendedFor: "Businesses wanting fast, high-converting websites with effortless maintenance."
  },
  {
    id: "local-seo",
    category: "core",
    title: "Local SEO & Google Map Rankings (Sector 67 Gurugram)",
    badge: "Local Map Rankings",
    iconName: "MapPin",
    shortDesc: "Dominate Google search and Google Maps in Sector 67 Gurugram, Delhi NCR, and targeted localities across Pan India with deep Schema markup and Search Console mastery.",
    deliverables: [
      "Google Business Profile (GBP) full verification, optimization & geo-tagging",
      "Google Search Console configuration, XML sitemaps & crawl error fixes",
      "LocalBusiness & GeoCoordinates Schema.org JSON-LD microdata",
      "Targeted local keywords and Gurugram local vendor optimization",
      "Business citation synchronization",
      "Monthly organic impression reports"
    ],
    techStack: ["Google Search Console", "Google Business Profile", "Schema.org", "GeoJSON", "Rank Tracking"],
    conversionImpact: "Puts your business directly into local map results where customers originate phone calls",
    recommendedFor: "Service providers, clinics, retail shops, contractors, and local enterprises seeking steady phone inquiries."
  },
  {
    id: "qr-code-design",
    category: "branding",
    title: "QR Code Design",
    badge: "Vector Scannable",
    iconName: "QrCode",
    shortDesc: "Custom high-resolution vector QR codes designed for packaging, banners, print media, and digital sharing. Engineered for fast scanning and reliable redirects across all smartphone cameras.",
    deliverables: [
      "High-resolution vector QR code generation (SVG, PNG, PDF)",
      "Branded color integration matching your exact corporate identity",
      "Tested across iOS and Android smartphone camera scanners",
      "Print-ready for visiting cards, packaging, banners, and store standees"
    ],
    techStack: ["Vector SVG", "High-Resolution Render", "Dynamic Redirects", "Print-Ready"],
    conversionImpact: "Seamless physical-to-digital bridge for instant customer engagement",
    recommendedFor: "Retail brands, packaging designers, restaurant menus, and event organizers."
  },
  {
    id: "digital-visiting-cards",
    category: "core",
    title: "Digital Visiting Cards",
    badge: "Interactive vCards",
    iconName: "QrCode",
    shortDesc: "Interactive digital business cards equipped with direct tap-to-call, WhatsApp links, and instant one-tap contact saving. Replace outdated paper cards with a modern, eco-friendly mobile profile.",
    deliverables: [
      "Personalized scannable digital web card profile",
      "One-click 'Save Contact to Phone' (.vcf / vCard) download trigger",
      "Direct Call, WhatsApp, Email, and Google Maps navigation buttons",
      "Integrated social media handles and product catalogs"
    ],
    techStack: ["Mobile Web App", "vCard Standard", "NFC Compatible", "Cloud Hosting"],
    conversionImpact: "Eliminates lost paper cards; customers save your contact details in seconds",
    recommendedFor: "Founders, sales executives, consultants, realtors, and field agents."
  },
  {
    id: "poster-creative-design",
    category: "branding",
    title: "Poster and Creative Design",
    badge: "Visual Excellence",
    iconName: "Palette",
    shortDesc: "Eye-catching promotional flyers, festival greeting posters, and digital marketing banners crafted professionally. Built to boost engagement on social media and WhatsApp status updates.",
    deliverables: [
      "Promotional flyers and festival greeting posters for WhatsApp status",
      "Social media ad banners and carousel creatives",
      "Custom brand color palettes and typography hierarchy",
      "Print-ready high-resolution formats (PNG, PDF)"
    ],
    techStack: ["Canva Pro", "Vector Design", "GenAI Synthesis", "Digital Publishing"],
    conversionImpact: "Boosts social media click-through rates and brand recall",
    recommendedFor: "Businesses needing regular fresh creative assets for campaigns and status updates."
  },
  {
    id: "automated-crm-broadcast",
    category: "operations",
    title: "WhatsApp broadcast CRM automation (built on Netlify)",
    badge: "Zero-Fatigue Automation",
    iconName: "Send",
    shortDesc: "Serverless WhatsApp broadcast CRM automation hosted on Netlify that instantly routes leads and dispatches instant alerts. Keep your sales pipeline active with zero-latency automated customer messaging.",
    deliverables: [
      "Netlify serverless function setup for instant zero-server lead processing",
      "Automated WhatsApp message triggers dispatched directly to your sales team",
      "Auto-response confirmation sent to the client with your catalog link",
      "Automated Google Sheets lead tracking pipeline sync",
      "Bulk targeted notification broadcast scripts"
    ],
    techStack: ["Netlify Functions", "Serverless API", "WhatsApp Cloud Webhooks", "Google Sheets Sync"],
    conversionImpact: "Reduces lead response latency from hours to seconds",
    recommendedFor: "B2B agencies, lead generation companies, course creators, and active service businesses."
  },
  {
    id: "content-seo-strategy",
    category: "branding",
    title: "Content & SEO Strategy",
    badge: "Topical Authority",
    iconName: "FileText",
    shortDesc: "High-ranking transactional keyword roadmaps, click-worthy meta titles, conversion-focused copywriting, and authority-building targeted articles.",
    deliverables: [
      "In-depth keyword research with buyer-intent opportunities",
      "Programmatic meta titles, meta descriptions, and OpenGraph social snippets",
      "SEO-optimized long-form articles engineered to answer customer queries",
      "Conversion copywriting for landing page hero sections"
    ],
    techStack: ["Keyword Research", "Search Intent Frameworks", "Schema-Aligned Content", "NLP Copywriting"],
    conversionImpact: "Builds compounding organic traffic that brings inbound leads 24/7",
    recommendedFor: "Businesses aiming for long-term organic authority and sustained inbound sales inquiries."
  }
];

export const CASE_STUDIES: CaseStudy[] = [];

export const TESTIMONIALS: Testimonial[] = [];

export const FAQS: FAQItem[] = [
  {
    question: "JB Digital Marketing ki services Gurgaon ke alawa Pan India aur global clients ke liye kaise work karti hain?",
    answer: "Humara headquarters Sector 67, Gurugram me hai, lekin humari puri digital architecture 100% cloud-based hai. Pan India aur overseas clients ke saath hum WhatsApp, Google Meet, and live staging links ke through collaborate karte hain. Fast delivery, transparent milestones aur direct founder support Gurvinder Singh Barmi ji provide karte hain.",
    category: "Operations"
  },
  {
    question: "Smart Digital Profile & QR Code traditional paper visiting card se behtar kyu hai?",
    answer: "Paper cards aksar kho jaate hain ya kachre me chale jaate hain. JB Smart Digital Profile me samne wala vyakti ek QR scan karke direct 'Save Contact' click karke aapka number, WhatsApp, email, map location aur business catalog apne phone me save kar leta hai. Saath hi aap bina dubara print kiye kabhi bhi details update kar sakte hain.",
    category: "Smart Profiles"
  },
  {
    question: "Blogger aur Custom HTML templates WordPress ke mukable kyu better hain?",
    answer: "WordPress websites me heavy plugins aur slow loading ka issue hota hai. Humare custom HTML & Blogger templates Google ke global CDN par host hote hain, aur fast load hote hain jisse lead conversion improve hota hai.",
    category: "Web & SEO"
  },
  {
    question: "WhatsApp broadcast CRM automation (built on Netlify) kaise kaam karta hai?",
    answer: "Jab koi user aapki website par inquiry form bharta hai, to Netlify serverless automation bina kisi external software ke seconds ke andar aapke WhatsApp par notification bhej deta hai, aur client ko ek warm professional auto-reply dispatch kar deta hai.",
    category: "CRM & Tech"
  },
  {
    question: "Project delivery time aur custom quotation kaise milta hai?",
    answer: "Smart Digital QR Profiles 24 se 48 ghante me live ho jaate hain. Custom high-converting landing pages 3 se 5 dino me ready hote hain, aur full Local SEO & Content Strategy 7 dino me deploy ho jaati hai. Custom quote ke liye 'Inquire Now' ya 'Get Quote' par click karein.",
    category: "Timeline & Quote"
  }
];
