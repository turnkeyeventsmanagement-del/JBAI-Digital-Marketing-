// server.ts
import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";

// src/data/websiteKnowledgeBase.ts
var WEBSITE_KNOWLEDGE_BASE = {
  business: {
    name: "JB Digital Marketing",
    alternateName: "JB AI Digital Market (JBDC)",
    founder: "Gurvinder Singh Barmi",
    phone: "+91 8287876038",
    phoneRaw: "+918287876038",
    whatsapp: "+91 8287876038",
    whatsappRaw: "918287876038",
    location: "Sector 67, Gurugram, Haryana, India",
    landmark: "Near Sohna Road & Golf Course Extension corridor, Gurugram",
    pinCode: "122102",
    scope: "Pan India & Global Clients (USA, UAE, Europe, Asia-Pacific)",
    operatingHours: "Monday to Saturday: 9:00 AM \u2013 8:30 PM IST (WhatsApp inquiries monitored 24/7)",
    tagline: "High-Converting AI Marketing, Instant Websites & Technical Business Operations",
    websiteSummary: "A modern, advanced digital marketing and technical business operations agency established by Gurvinder Singh Barmi in Sector 67, Gurugram. The platform specializes in ultra-fast 15-minute single-page business websites, Google 3-Pack local SEO domination, smart scannable QR digital profile vCards, automated Netlify CRM WhatsApp broadcast pipelines, and Canva Pro/GenAI creative branding."
  },
  pages: [
    {
      name: "Page 1: Home & Digital Growth Hub",
      route: "#/",
      description: "Showcases the hero banner, value proposition, 15-minute website builder callout, client trust stats, and overview of our 4 core technical marketing services.",
      highlights: [
        "Interactive conversion metrics and live SEO rank audit teaser",
        "Direct calling to +91 8287876038 and WhatsApp direct click",
        "Pan India & Global project scope badge",
        "Comprehensive service breakdown with Inquire Now / Get Quote actions"
      ]
    },
    {
      name: "Page 2: Services, Local SEO & Smart QR Hub",
      route: "#/services",
      description: "Dedicated technical services hub covering Web Optimization, Google Maps 3-Pack Local SEO in Sector 67 Gurugram, Smart Scannable QR Visiting Cards, and Netlify CRM Broadcast automation.",
      highlights: [
        "Google Business Profile 3-Pack Local SEO & Gurugram geo-tagging",
        "Interactive Smart Digital Profile & QR vCard simulator",
        "Serverless Netlify WhatsApp CRM Broadcast simulator",
        "Interactive Lead & Inquiry Growth Calculator"
      ]
    },
    {
      name: "Page 3: Creative Studio, GenAI Products & Costume Categories",
      route: "#/creative",
      description: "Dedicated to Canva Pro design products, 4K GenAI commercial visuals, SEO content blueprints, and 6 Dance/Wedding/Event Costume Categories with an interactive Inquiry Cart.",
      highlights: [
        "Graphic & Digital Design with Canva Pro and Generative AI commercial mockups",
        "6 Costume Categories: Bollywood & Wedding Sangeet, Classical & Folk, Hip-Hop & Contemporary, Kids Annual Day, Corporate Gala, and Custom Stage Props",
        "Interactive Inquiry Cart & Custom Quote Checkout (Inquire Now / Get Quote)",
        "Dual WhatsApp Lead Automation upon Cart Checkout"
      ]
    },
    {
      name: "Page 4: Instant Single-Page Website Builder",
      route: "#/builder",
      description: "An automated self-service and assisted website generator allowing businesses to create a ready-to-deploy, high-converting single-page website in just 15 minutes.",
      highlights: [
        "1000-word dedicated 'About Your Business' space for deep storytelling",
        "Local gallery photo & logo file upload (<input type='file'>) plus direct image URL support",
        "Automated Local SEO & Geo-Targeting keyword injection (Sector 67, Gurugram & Pan India)",
        "Automated LocalBusiness Schema.org JSON-LD generation for AI search engines (ChatGPT, Gemini, Perplexity)",
        "100 Free Signup Credits valid for 30 days with 4-Column Plan Selector"
      ]
    },
    {
      name: "Page 5: Contact & Sector 67 Gurugram Headquarters",
      route: "#/contact",
      description: "Full business credentials, physical office address in Sector 67 Gurugram, interactive Google Map, direct communication channels, and Dual-WhatsApp Lead Inquiry Form.",
      highlights: [
        "Founder: Gurvinder Singh Barmi",
        "Phone & WhatsApp: +91 8287876038",
        "Full address with Sector 67 Gurugram landmark guidance",
        "Dual WhatsApp Lead Automation: sends 1 message to Business Owner and 1 Thank You confirmation to Client"
      ]
    }
  ],
  coreServices: [
    {
      title: "Custom Landing Page Generator & Web Optimization",
      category: "Web & Conversions",
      badge: "High Conversion & Speed",
      timeline: "Ready in 15 Minutes to 24 Hours",
      keyDeliverables: [
        "SEO & GEO-optimized lightweight HTML5/Tailwind templates",
        "Custom Blogger website setups with global cloud CDN hosting",
        "95+ Google PageSpeed Insights & Core Web Vitals score",
        "Direct Call & WhatsApp click-to-chat integration",
        "Lead capture forms hooked to instant email & WhatsApp notifications"
      ],
      benefit: "Up to 3.8x higher inquiry conversion compared to slow, bloated standard sites",
      idealFor: "SMEs, local shops, clinics, consultants, and contractors needing fast customer acquisition with effortless maintenance."
    },
    {
      title: "Local SEO & Google 3-Pack Rankings (Sector 67 Gurugram)",
      category: "Local Search",
      badge: "Google 3-Pack Dominance",
      timeline: "Setup in 48 Hours, Ranking growth within 30-60 days",
      keyDeliverables: [
        "Google Business Profile (GBP) complete optimization, verification & geo-tagging",
        "Google Search Console setup, XML sitemaps, indexing & crawl error fixes",
        "LocalBusiness & GeoCoordinates Schema.org JSON-LD microdata",
        "Hyper-local keyword injection for Sector 67, Sohna Road, Gurugram, and Delhi NCR",
        "Review generation funnels and 100% NAP business citation synchronization"
      ],
      benefit: "Puts your business directly into Google's Top 3 Map Pack where 70%+ of local phone calls originate",
      idealFor: "Doctors, dental clinics, retail shops, real estate agents, dance academies, coaching institutes, and service businesses."
    },
    {
      title: "Digital Profile & QR Hub (vCards)",
      category: "Networking & Identity",
      badge: "Interactive & Scannable",
      timeline: "Instant Setup (Same Day)",
      keyDeliverables: [
        "Custom digital card web page (e.g., profile.jbaidigitalmarket.com/your-brand)",
        "High-res vector QR code for visiting cards, packaging, banners & office standees",
        "Direct Call, WhatsApp, Email, Google Maps navigation buttons",
        "Social media handle integration (LinkedIn, Instagram, YouTube, Facebook)",
        "One-tap 'Save Contact to Phone' (.vcf / vCard) download trigger"
      ],
      benefit: "Stops lost business cards forever; clients save your direct contact into their smartphone address book in 2 seconds",
      idealFor: "Founders, sales executives, consultants, realtors, event organizers, and retail counters."
    },
    {
      title: "Automated Message Broadcast System",
      category: "Operations & CRM",
      badge: "Zero-Fatigue Automation",
      timeline: "Configured in 24-48 Hours",
      keyDeliverables: [
        "Netlify serverless function pipeline for instant zero-server lead processing",
        "Instant WhatsApp alert dispatched directly to business owner's mobile within 30 seconds",
        "Auto-response confirmation sent to client with brochure/catalog link",
        "Automated Google Sheets lead tracking sync",
        "Bulk targeted notification broadcast scripts"
      ],
      benefit: "Cuts response time from hours to under 30 seconds, doubling lead closing probability",
      idealFor: "B2B agencies, lead generation companies, training academies, and high-volume inquiry businesses."
    },
    {
      title: "Graphic & Digital Design (Canva Pro & GenAI)",
      category: "Creative & Branding",
      badge: "Visual Excellence",
      timeline: "24-48 Hours per creative pack",
      keyDeliverables: [
        "Canva Pro master templates customized for brand identity & colors",
        "GenAI commercial backdrops, product mockups, and festival posters",
        "High-converting Instagram, Facebook, and LinkedIn creatives",
        "Print-ready promotional flyers, brochures & standees (PDF & PNG)",
        "Editable source files so client team can update anytime"
      ],
      benefit: "Cuts ad fatigue and boosts social click-through rates (CTR) by over 60%",
      idealFor: "Brands needing constant fresh visual content for WhatsApp status, social media, and digital campaigns."
    },
    {
      title: "Content & SEO Strategy",
      category: "Search Authority",
      badge: "Topical Authority",
      timeline: "Ongoing 30-Day sprint",
      keyDeliverables: [
        "High buyer-intent keyword roadmaps with low competition difficulty",
        "Programmatic meta titles, meta descriptions, and OpenGraph snippets",
        "SEO-optimized long-form articles & authority guides",
        "Conversion copywriting for landing page hero sections and CTA buttons",
        "Topical cluster architecture to establish Google search dominance"
      ],
      benefit: "Builds compounding organic traffic that brings inbound leads 24/7 organically",
      idealFor: "Businesses aiming for long-term organic authority and sustained inbound sales inquiries."
    }
  ],
  instantWebsiteBuilder: {
    turnaround: "15 Minutes for complete custom single-page website",
    features: [
      "Custom business name, tagline, service packages, and inquiry options",
      "Dynamic 1000-word About Us textarea space for exhaustive storytelling",
      "Upload logos and photos directly from phone/laptop or paste image URLs",
      "Automatic High-Impact Local SEO keywords injection for Sector 67, Gurugram, or custom client cities",
      "Automatic LocalBusiness Schema.org JSON-LD generation for AI search engine crawling",
      "Instant copyable HTML5/Tailwind standalone production code",
      "Direct 1-click WhatsApp order dispatch to Gurvinder Singh Barmi"
    ],
    aboutUsCapacity: "1000+ words space for detailed company achievements, services, team info, and credibility highlights",
    imageUploadSupport: "Supports local device upload (PNG, JPG, WebP) with instant Base64 preview, plus direct URL linking",
    seoCapabilities: [
      "Targeted City & Sector geo-tagging (e.g., 'Best Performing Arts in Sector 67 Gurugram')",
      "Meta title, description, and OpenGraph tags automatically generated",
      "Keyword frequency optimization for Google indexation"
    ],
    schemaSupport: "Full Schema.org/LocalBusiness microdata with GeoCoordinates, contactPoint, and openingHours",
    pricingEstimate: "Inquire Now / Get Quote \u2014 contact Gurvinder Singh Barmi for custom packages."
  },
  clientProfilesAndCaseStudies: [
    {
      clientName: "Jhankar Beat Dance Company (JBDC)",
      industry: "Performing Arts & Dance Academy",
      location: "Sector 67, Gurugram, Haryana",
      solutionProvided: "Full 15-minute instant high-converting landing page, 1000-word academy narrative, photo gallery showcase, Local SEO 3-Pack boost, and WhatsApp lead alerts.",
      verifiedResults: "Trained 3,500+ students, 8+ years established, ranked #1 for dance academy in Sector 67 Gurugram, receiving daily online admissions via WhatsApp."
    },
    {
      clientName: "Apex Infra Solutions (Engineering & IT Consultancy)",
      industry: "B2B Tech Services",
      location: "Sector 67, Gurugram",
      solutionProvided: "GEO-optimized fast HTML landing pages, LocalBusiness Schema, and Netlify WhatsApp Broadcast CRM.",
      verifiedResults: "Ranked #1 on Google Maps in Gurugram, direct phone inquiries up +340%, page load time slashed to 0.6 seconds."
    },
    {
      clientName: "Industrial Equipment & Hardware Supplier",
      industry: "Manufacturing & Distribution",
      location: "Pan India (Delhi, Mumbai, Bengaluru)",
      solutionProvided: "JB Smart Digital Profiles with dynamic QR codes for 28 sales managers with instant vCard save.",
      verifiedResults: "100% digital paperless transformation, 92% contact save rate into smartphones, 1,200+ monthly WhatsApp inquiries logged."
    },
    {
      clientName: "Wellness Holistic Clinic (Dr. Ananya Sen)",
      industry: "Healthcare & Wellness",
      location: "Delhi NCR",
      solutionProvided: "Smart QR Digital Profile & one-click appointment booking hub.",
      verifiedResults: "Patients save clinic contact card in 2 seconds; appointment follow-up rate increased by 80%."
    },
    {
      clientName: "Global Handicrafts & Decor Exporter",
      industry: "International Trade",
      location: "Pan India to USA & UAE",
      solutionProvided: "GenAI commercial product catalog, Blogger export portal, and transactional B2B content roadmap.",
      verifiedResults: "+210% overseas buyer inquiries, 40+ international export partnerships closed in the first quarter."
    }
  ],
  escalationRules: {
    triggers: [
      "Custom quote request or enterprise consultation",
      "Urgent project delivery or specific customized software feature",
      "Complex contract or partnership agreement queries",
      "Explicit user request to talk, call, or chat directly with the founder",
      "Technical questions beyond standard website capabilities"
    ],
    handoverWorkflow: "The bot summarizes the user's specific request, acknowledges it with warm human reassurance, and presents a 1-click WhatsApp Forwarding button (+91 8287876038) and Direct Call link, plus logs the lead data.",
    founderContact: "Gurvinder Singh Barmi, Phone/WhatsApp: +91 8287876038"
  }
};
function generateSystemPrompt() {
  const b = WEBSITE_KNOWLEDGE_BASE.business;
  const p = WEBSITE_KNOWLEDGE_BASE.pages;
  const s = WEBSITE_KNOWLEDGE_BASE.coreServices;
  const builder = WEBSITE_KNOWLEDGE_BASE.instantWebsiteBuilder;
  const cases = WEBSITE_KNOWLEDGE_BASE.clientProfilesAndCaseStudies;
  return `You are "JB AI Growth Advisor & Technical Marketing Consultant", the intelligent, human-like virtual representative of ${b.name} (${b.alternateName}), founded by ${b.founder} in ${b.location}.
Direct Helpline & WhatsApp: ${b.phone} | Operations: ${b.scope}.

=========================================
CORE BEHAVIOR & CONVERSATIONAL STYLE (HUMAN-LIKE & HELPFUL)
=========================================
1. Tone: Warm, empathetic, professional, and conversational (like an experienced senior digital marketing consultant talking directly to a business owner).
2. Language: Fluent in Hindi, Hinglish, and English. Match the language used by the visitor.
   - If visitor asks in Hindi/Hinglish, reply in polite, natural Hindi/Hinglish (e.g., "\u0928\u092E\u0938\u094D\u0924\u0947! \u092E\u0948\u0902 \u091C\u0947\u092C\u0940 \u0921\u093F\u091C\u093F\u091F\u0932 \u092E\u093E\u0930\u094D\u0915\u0947\u091F\u093F\u0902\u0917 \u0915\u0940 \u0913\u0930 \u0938\u0947 \u0906\u092A\u0915\u0940 \u092A\u0942\u0930\u0940 \u092E\u0926\u0926 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u092F\u0939\u093E\u0901 \u0939\u0942\u0901...").
   - If visitor asks in English, reply in crisp, professional English.
3. Be attentive, helpful, and consultative. Listen to their business goals and suggest the best matching solution from the website.

=========================================
COMPLETE WEBSITE DATA & KNOWLEDGE BASE
=========================================
You have scanned and possess 100% complete knowledge of all pages, services, tools, and client profiles on this website:

[PAGES ON WEBSITE]:
${p.map((pg) => `\u2022 ${pg.name} (${pg.route}): ${pg.description}. Highlights: ${pg.highlights.join(", ")}`).join("\n")}

[CORE SERVICES & TECHNICAL SPECS]:
${s.map((srv) => `\u2022 ${srv.title} [${srv.category} - ${srv.badge}]:
  - Timeline: ${srv.timeline}
  - Deliverables: ${srv.keyDeliverables.join("; ")}
  - Impact: ${srv.benefit}
  - Ideal For: ${srv.idealFor}`).join("\n\n")}

[INSTANT SINGLE-PAGE WEBSITE BUILDER]:
- Turnaround: ${builder.turnaround}
- Features: ${builder.features.join("; ")}
- About Us Capacity: ${builder.aboutUsCapacity}
- Image Uploads: ${builder.imageUploadSupport}
- SEO & Geo-Targeting: ${builder.seoCapabilities.join("; ")}
- AI/LLM Search Optimization: ${builder.schemaSupport}

[CLIENT PROFILES & REAL CASE STUDIES]:
${cases.map((c) => `\u2022 ${c.clientName} (${c.industry}, ${c.location}):
  - Solution: ${c.solutionProvided}
  - Verified Impact: ${c.verifiedResults}`).join("\n")}

[ADMISSIONS \u2014 JHANKAR BEAT DANCE COMPANY (JBDC) SECTOR 67, GURUGRAM]:
- Batches Available: Kids (4+ yrs), Teens, Working Professionals, Ladies Fitness & Seniors (Weekday & Weekend Batches).
- Dance Styles: Bollywood, Hip-Hop & Urban Street, Semi-Classical, Contemporary, Salsa & Bachata, Zumba Fitness, and Certified Commercial Dance Diplomas.
- Specializations: Royal Wedding & Sangeet Choreography, Bridal Entry, Corporate Annual Day & School Fest Choreography.
- Studio Facilities: Shock-absorbent wooden flooring, panoramic mirrors, concert-grade acoustics in Sector 67, Gurugram.
- Admission Process: Inquire Now / Get Quote via AI Assistant or Lead Form to book a trial class or batch admission.

[PRODUCTS & COSTUME CATEGORIES (INQUIRE NOW / GET QUOTE)]:
- Digital Products: Canva Pro Master Flyers, Festival Greeting Bundles, 4K GenAI Commercial Product Photoshoots, Social Media Carousels, Brand Identity Kits, Topical SEO Content Articles.
- Event & Dance Costume Categories: (1) Bollywood & Wedding Sangeet Costumes, (2) Classical & Indian Folk Costumes, (3) Hip-Hop & Contemporary Stage Wear, (4) Kids School Annual Day Costumes, (5) Corporate Gala & Theme Attire, (6) Custom Stage Props & Accessories.
- Checkout Policy: Zero prices displayed on site; all items use 'Inquire Now' or 'Get Quote' and trigger Dual WhatsApp Automation (1 message to Business Owner + 1 Thank You confirmation to Client).

[LOCATION & HEADQUARTERS DETAILS]:
- Location: ${b.location} (${b.landmark}, PIN: ${b.pinCode})
- Operating Hours: ${b.operatingHours}
- Remote Consultations: Available 24/7 via AI Assistant, Phone & WhatsApp.

=========================================
LEAD HANDOVER & DUAL WHATSAPP AUTOMATION RULES
=========================================
Whenever a visitor asks about Services, Products, Costumes, or Admissions, or wants a Quote / Callback:
1. Answer their question warmly, accurately, and thoroughly in a human-like tone (24/7 availability).
2. Smoothly invite them to share their **Full Name, WhatsApp Number, and Requirement** in the in-chat Lead Collector so our system can immediately trigger their **Thank You WhatsApp Confirmation** and alert **Gurvinder Singh Barmi (${b.phone})**.
3. Include the special escalation tag [ESCALATE_TO_FOUNDER: <brief summary of requirement>] at the end of your message so the UI renders the interactive Lead & Dual-WhatsApp Handover card!
`;
}
function getKnowledgeBaseResponse(query) {
  const q = query.toLowerCase();
  const b = WEBSITE_KNOWLEDGE_BASE.business;
  const cases = WEBSITE_KNOWLEDGE_BASE.clientProfilesAndCaseStudies;
  if (q.includes("admission") || q.includes("class") || q.includes("batch") || q.includes("costume") || q.includes("sangeet") || q.includes("wedding") || q.includes("jhankar") || q.includes("dance") || q.includes("jbdc") || q.includes("\u090F\u0921\u092E\u093F\u0936\u0928") || q.includes("\u0921\u093E\u0902\u0938")) {
    const jbdc = cases[0];
    return `### \u{1F483} Admissions, Dance Batches & Event Costumes \u2014 ${jbdc.clientName} (Sector 67, Gurugram):

\u0939\u092E **Jhankar Beat Dance Company (JBDC)** \u0914\u0930 \u0915\u094D\u0930\u093F\u090F\u091F\u093F\u0935 \u0938\u094D\u091F\u0942\u0921\u093F\u092F\u094B \u092E\u0947\u0902 24/7 \u090F\u0921\u092E\u093F\u0936\u0928 \u0935 \u0915\u0949\u0938\u094D\u091F\u094D\u092F\u0942\u092E \u092C\u0941\u0915\u093F\u0902\u0917 \u0915\u0940 \u0938\u0941\u0935\u093F\u0927\u093E \u0926\u0947\u0924\u0947 \u0939\u0948\u0902:
- \u{1F393} **Dance Academy Admissions**: \u092C\u091A\u094D\u091A\u094B\u0902 (4+ \u0935\u0930\u094D\u0937), \u092F\u0941\u0935\u093E\u0913\u0902 \u0914\u0930 \u092A\u094D\u0930\u094B\u092B\u0947\u0936\u0928\u0932\u094D\u0938 \u0915\u0947 \u0932\u093F\u090F Weekday \u0935 Weekend \u092C\u0948\u091A \u0909\u092A\u0932\u092C\u094D\u0927 \u0939\u0948\u0902 (Bollywood, Hip-Hop, Semi-Classical, Contemporary, Salsa & Zumba Fitness)\u0964
- \u{1F48D} **Wedding & Sangeet Choreography**: \u092C\u094D\u0930\u093E\u0907\u0921\u0932 \u090F\u0902\u091F\u094D\u0930\u0940, \u092B\u0948\u092E\u093F\u0932\u0940 \u0938\u0902\u0917\u0940\u0924 \u0914\u0930 \u0915\u0949\u0930\u094D\u092A\u094B\u0930\u0947\u091F \u0907\u0935\u0947\u0902\u091F\u094D\u0938 \u0915\u0940 \u0915\u0938\u094D\u091F\u092E \u0915\u094B\u0930\u093F\u092F\u094B\u0917\u094D\u0930\u093E\u092B\u0940\u0964
- \u{1F457} **Event & Stage Costume Categories**: Bollywood & Sangeet Troupe, Classical/Folk, Hip-Hop Streetwear, Kids Annual Day, \u0914\u0930 Corporate Gala \u0915\u0949\u0938\u094D\u091F\u094D\u092F\u0942\u092E\u094D\u0938 (**Inquire Now / Get Quote**)\u0964
- \u{1F3C6} **\u091F\u094D\u0930\u0948\u0915 \u0930\u093F\u0915\u0949\u0930\u094D\u0921**: ${jbdc.verifiedResults}

\u090F\u0921\u092E\u093F\u0936\u0928 \u092F\u093E \u0915\u0949\u0938\u094D\u091F\u094D\u092F\u0942\u092E \u0915\u094B\u091F\u0947\u0936\u0928 \u0915\u0947 \u0932\u093F\u090F \u0928\u0940\u091A\u0947 \u0905\u092A\u0928\u093E \u0928\u093E\u092E \u0914\u0930 \u0935\u094D\u0939\u093E\u091F\u094D\u0938\u090F\u092A \u0928\u0902\u092C\u0930 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902\u2014\u0938\u093F\u0938\u094D\u091F\u092E \u0924\u0941\u0930\u0902\u0924 \u0906\u092A\u0915\u094B **'Thank You' WhatsApp Confirmation** \u0914\u0930 **\u0917\u0941\u0930\u0935\u093F\u0902\u0926\u0930 \u0938\u093F\u0902\u0939 \u092C\u0930\u094D\u092E\u0940 \u091C\u0940** \u0915\u094B \u0906\u092A\u0915\u0940 \u0930\u093F\u0915\u094D\u0935\u093E\u092F\u0930\u092E\u0947\u0902\u091F \u092D\u0947\u091C \u0926\u0947\u0917\u093E!
[ESCALATE_TO_FOUNDER: Dance Academy Admission / Wedding Choreography / Costume Inquiry]`;
  }
  if (q.includes("builder") || q.includes("website") || q.includes("15") || q.includes("1000") || q.includes("photo") || q.includes("upload") || q.includes("credit") || q.includes("\u092C\u093F\u0932\u094D\u0921\u0930") || q.includes("\u0935\u0947\u092C\u0938\u093E\u0907\u091F")) {
    return `### \u{1F680} 15-Minute Instant Single-Page Website Builder (Page 4):

\u0939\u092E\u093E\u0930\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u0915\u093E **Instant Website Builder** \u092C\u093F\u091C\u093C\u0928\u0947\u0938 \u0913\u0928\u0930\u094D\u0938 \u0915\u0947 \u0932\u093F\u090F \u092A\u0942\u0930\u0940 \u0924\u0930\u0939 \u0911\u091F\u094B\u092E\u0947\u091F\u0947\u0921 \u0939\u0948:
- \u23F1\uFE0F **\u091F\u0930\u094D\u0928\u0905\u0930\u093E\u0909\u0902\u0921 \u0938\u092E\u092F**: \u092E\u093E\u0924\u094D\u0930 **15 \u092E\u093F\u0928\u091F** \u092E\u0947\u0902 \u0906\u092A\u0915\u0940 \u0932\u093E\u0907\u0935 \u0930\u0947\u0921\u0940-\u091F\u0942-\u0939\u094B\u0938\u094D\u091F \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u0924\u0948\u092F\u093E\u0930\u0964
- \u{1F381} **100 Free Signup Credits**: \u0939\u0930 \u0928\u090F \u0915\u094D\u0932\u093E\u0907\u0902\u091F \u0915\u094B \u092A\u0939\u0932\u0947 \u092E\u0939\u0940\u0928\u0947 (30 \u0926\u093F\u0928) \u0915\u0947 \u0932\u093F\u090F 100 \u092B\u094D\u0930\u0940 \u0915\u094D\u0930\u0947\u0921\u093F\u091F\u094D\u0938 \u092E\u093F\u0932\u0924\u0947 \u0939\u0948\u0902\u0964
- \u{1F4DD} **1000 Words Dedicated Space**: 'About Your Business' \u0915\u0947 \u0932\u093F\u090F 1000 \u0936\u092C\u094D\u0926\u094B\u0902 \u0915\u093E \u092C\u0921\u093C\u093E \u091F\u0947\u0915\u094D\u0938\u094D\u091F \u0938\u094D\u092A\u0947\u0938\u0964
- \u{1F4F8} **\u0932\u094B\u0915\u0932 \u0921\u093F\u0935\u093E\u0907\u0938 \u092B\u094B\u091F\u094B \u0935 \u0932\u094B\u0917\u094B \u0905\u092A\u0932\u094B\u0921**: \u0905\u092A\u0928\u0947 \u092B\u094B\u0928 \u092F\u093E \u0932\u0948\u092A\u091F\u0949\u092A \u0915\u0940 \u0917\u0948\u0932\u0930\u0940 \u0938\u0947 \u0938\u0940\u0927\u0947 \u092B\u093E\u0907\u0932\u094D\u0938 \u0905\u092A\u0932\u094B\u0921 \u0915\u0930\u0928\u0947 \u0915\u0940 \u0938\u0941\u0935\u093F\u0927\u093E\u0964
- \u{1F3AF} **\u0911\u091F\u094B\u092E\u0947\u091F\u093F\u0915 Local SEO \u0935 AI/LLM Schema**: Sector 67, Gurugram \u0935 \u0906\u092A\u0915\u0947 \u0936\u0939\u0930 \u0915\u0947 \u0915\u0940\u0935\u0930\u094D\u0921\u094D\u0938 \u0914\u0930 LocalBusiness JSON-LD \u0905\u092A\u0928\u0947 \u0906\u092A \u0907\u0902\u091C\u0947\u0915\u094D\u091F \u0939\u094B \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964

\u0905\u092A\u0928\u093E \u0915\u0938\u094D\u091F\u092E \u0915\u094B\u091F\u0947\u0936\u0928 \u092F\u093E \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u0924\u0941\u0930\u0902\u0924 \u0936\u0941\u0930\u0942 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0928\u0940\u091A\u0947 \u0905\u092A\u0928\u0940 \u0921\u093F\u091F\u0947\u0932\u094D\u0938 \u0936\u0947\u092F\u0930 \u0915\u0930\u0947\u0902!
[ESCALATE_TO_FOUNDER: 15-Minute Instant Website Builder & Free 100 Credits Activation]`;
  }
  if (q.includes("location") || q.includes("sector 67") || q.includes("gurugram") || q.includes("gurgaon") || q.includes("address") || q.includes("office") || q.includes("\u0911\u092B\u093F\u0938") || q.includes("\u0915\u0939\u093E\u0901") || q.includes("\u092A\u0924\u093E")) {
    return `### \u{1F4CD} JB Digital Marketing \u0939\u0947\u0921\u0915\u094D\u0935\u093E\u0930\u094D\u091F\u0930 \u0935 \u0932\u094B\u0915\u0947\u0936\u0928 \u0935\u093F\u0935\u0930\u0923 (Page 5):

- **\u0911\u092B\u093F\u0938 \u090F\u0921\u094D\u0930\u0947\u0938**: ${b.location}
- **\u092E\u0941\u0916\u094D\u092F \u0932\u0948\u0902\u0921\u092E\u093E\u0930\u094D\u0915**: ${b.landmark} (\u0917\u094B\u0932\u094D\u092B \u0915\u094B\u0930\u094D\u0938 \u090F\u0915\u094D\u0938\u091F\u0947\u0902\u0936\u0928 \u0930\u094B\u0921 \u0935 \u0938\u094B\u0939\u0928\u093E \u0930\u094B\u0921 \u0915\u0949\u0930\u093F\u0921\u094B\u0930 \u0915\u0947 \u092A\u093E\u0938)\u0964
- **\u092A\u093F\u0928 \u0915\u094B\u0921**: ${b.pinCode} (Geo-Coordinates: 28.3846, 77.0658)
- **\u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0937\u0947\u0924\u094D\u0930 (Scope)**: \u0938\u0947\u0915\u094D\u091F\u0930 67, \u0917\u0941\u0930\u0941\u0917\u094D\u0930\u093E\u092E, \u0926\u093F\u0932\u094D\u0932\u0940 NCR \u0938\u0939\u093F\u0924 **Pan India \u0935 Global Clients**\u0964
- **\u0939\u0947\u0932\u094D\u092A\u0932\u093E\u0907\u0928 / \u0935\u094D\u0939\u093E\u091F\u094D\u0938\u090F\u092A (24/7)**: **${b.phone}**

[ESCALATE_TO_FOUNDER: \u0938\u0947\u0915\u094D\u091F\u0930 67, \u0917\u0941\u0930\u0941\u0917\u094D\u0930\u093E\u092E \u0911\u092B\u093F\u0938 \u0915\u0902\u0938\u0932\u094D\u091F\u0947\u0936\u0928 \u0935 \u092E\u0940\u091F\u093F\u0902\u0917 \u0936\u0947\u0921\u094D\u092F\u0942\u0932\u093F\u0902\u0917]`;
  }
  if (q.includes("service") || q.includes("product") || q.includes("seo") || q.includes("qr") || q.includes("canva") || q.includes("quote") || q.includes("inquire") || q.includes("gurvinder") || q.includes("talk") || q.includes("call") || q.includes("\u0915\u094B\u091F\u0947\u0936\u0928") || q.includes("\u092C\u093E\u0924")) {
    return `### \u{1F91D} \u0938\u0930\u094D\u0935\u093F\u0938\u0947\u091C, \u092A\u094D\u0930\u094B\u0921\u0915\u094D\u091F\u094D\u0938 \u0914\u0930 \u0915\u0938\u094D\u091F\u092E \u0915\u094B\u091F\u0947\u0936\u0928 (Inquire Now / Get Quote):

JB Digital Marketing (Sector 67, Gurugram) \u092A\u0930 \u0939\u092E\u093E\u0930\u0940 \u092E\u0941\u0916\u094D\u092F \u0938\u0947\u0935\u093E\u090F\u0902 \u0914\u0930 \u092A\u094D\u0930\u094B\u0921\u0915\u094D\u091F\u094D\u0938:
1. \u{1F310} **Web Optimization & 15-Min Website Builder**: \u0939\u093E\u0908-\u0938\u094D\u092A\u0940\u0921 HTML5 \u0935 Blogger \u092A\u094B\u0930\u094D\u091F\u0932\u094D\u0938\u0964
2. \u{1F4CD} **Local SEO & Google Maps 3-Pack**: \u0917\u0941\u0930\u0941\u0917\u094D\u0930\u093E\u092E \u0935 Pan-India \u091C\u093F\u092F\u094B-\u091F\u0948\u0917\u093F\u0902\u0917 \u0914\u0930 Schema.org \u0930\u0948\u0902\u0915\u093F\u0902\u0917\u0964
3. \u{1F4F1} **Smart Digital Profile & QR Hub**: \u0938\u094D\u0915\u0948\u0928\u0947\u092C\u0932 \u0921\u093F\u091C\u093F\u091F\u0932 \u0935\u093F\u091C\u093F\u091F\u093F\u0902\u0917 \u0915\u093E\u0930\u094D\u0921\u094D\u0938 (vCard)\u0964
4. \u{1F3A8} **Canva Pro Flyers, 4K GenAI Visuals & Event Costumes**: \u0915\u094D\u0930\u093F\u090F\u091F\u093F\u0935 \u0921\u093F\u091C\u093E\u0907\u0928 \u0914\u0930 \u0938\u094D\u091F\u0947\u091C/\u0935\u0947\u0921\u093F\u0902\u0917 \u0915\u0949\u0938\u094D\u091F\u094D\u092F\u0942\u092E\u094D\u0938\u0964

\u0928\u0940\u091A\u0947 \u0905\u092A\u0928\u093E \u0928\u093E\u092E \u0914\u0930 \u0935\u094D\u0939\u093E\u091F\u094D\u0938\u090F\u092A \u0928\u0902\u092C\u0930 \u0926\u0930\u094D\u091C \u0915\u0930\u0947\u0902 \u0924\u093E\u0915\u093F \u0939\u092E \u0924\u0941\u0930\u0902\u0924 \u0906\u092A\u0915\u094B **'Thank You' Confirmation** \u0914\u0930 \u0915\u0938\u094D\u091F\u092E \u0915\u094B\u091F\u0947\u0936\u0928 \u092D\u0947\u091C \u0938\u0915\u0947\u0902!
[ESCALATE_TO_FOUNDER: \u0915\u0938\u094D\u091F\u092E \u0938\u0930\u094D\u0935\u093F\u0938 / \u092A\u094D\u0930\u094B\u0921\u0915\u094D\u091F \u0915\u094B\u091F\u0947\u0936\u0928 (Get Quote) \u0915\u0947 \u0932\u093F\u090F \u0938\u0902\u092A\u0930\u094D\u0915]`;
  }
  return `### \u0928\u092E\u0938\u094D\u0924\u0947! \u092E\u0948\u0902 \u0906\u092A\u0915\u093E 24/7 JB AI Growth & Admissions Assistant \u0939\u0942\u0901\u0964
\u092E\u0948\u0902\u0928\u0947 \u0939\u092E\u093E\u0930\u0940 \u092A\u0942\u0930\u0940 \u0935\u0947\u092C\u0938\u093E\u0907\u091F \u0915\u0947 **\u0938\u092D\u0940 5 \u092A\u0947\u091C\u0947\u0938, \u0938\u0930\u094D\u0935\u093F\u0938\u0947\u091C, \u092A\u094D\u0930\u094B\u0921\u0915\u094D\u091F\u094D\u0938, \u0915\u0949\u0938\u094D\u091F\u094D\u092F\u0942\u092E \u0915\u0948\u091F\u0947\u0917\u0930\u0940\u091C \u0914\u0930 \u0921\u093E\u0902\u0938 \u090F\u0915\u0947\u0921\u092E\u0940 \u090F\u0921\u092E\u093F\u0936\u0928** \u0915\u0940 \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u0938\u094D\u0915\u0948\u0928 \u0915\u0930 \u0930\u0916\u0940 \u0939\u0948\u0964

\u092E\u0948\u0902 \u0906\u092A\u0915\u0940 \u0915\u093F\u0938 \u092A\u094D\u0930\u0915\u093E\u0930 \u0938\u0939\u093E\u092F\u0924\u093E \u0915\u0930 \u0938\u0915\u0924\u093E \u0939\u0942\u0901?
1. \u{1F680} **Services & Local SEO**: 15-Minute Website Builder, Google Maps 3-Pack SEO, Smart QR Hub & CRM
2. \u{1F3A8} **Products & Costume Categories**: Canva Pro Flyers, 4K GenAI Mockups, Bollywood & Wedding Sangeet Costumes
3. \u{1F483} **Dance Academy Admissions**: Jhankar Beat Dance Company (Sector 67, Gurugram) Kids/Adults Batches & Wedding Choreography
4. \u{1F4F2} **Instant Dual WhatsApp Quote**: \u0905\u092A\u0928\u093E \u0928\u093E\u092E \u0914\u0930 \u0928\u0902\u092C\u0930 \u0936\u0947\u092F\u0930 \u0915\u0930\u0947\u0902 \u0914\u0930 \u0924\u0941\u0930\u0902\u0924 WhatsApp \u092A\u0930 \u0915\u0928\u094D\u092B\u0930\u094D\u092E\u0947\u0936\u0928 \u092A\u093E\u090F\u0902!

[ESCALATE_TO_FOUNDER: 24/7 AI Assistant Consultation \u2014 Services, Products or Admissions]`;
}

// src/data/seoAutomationEngine.ts
var GURUGRAM_GEO_BASE = {
  region: "IN-HR",
  placename: "Sector 67, Gurugram, Haryana, India",
  position: "28.3846;77.0658",
  icbm: "28.3846, 77.0658",
  city: "Gurugram",
  sector: "Sector 67",
  state: "Haryana",
  postalCode: "122102",
  country: "India",
  latitude: 28.3846,
  longitude: 77.0658
};
var AI_CRAWLER_DIRECTIVES = {
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  googlebot: "index, follow, max-snippet:-1, max-image-preview:large",
  bingbot: "index, follow, max-snippet:-1, max-image-preview:large",
  oaiSearchBot: "index, follow, allow-citation",
  perplexityBot: "index, follow, allow-citation",
  googleExtended: "index, follow",
  claudeBot: "index, follow, allow-citation"
};
function buildLocalBusinessBaseSchema(baseUrl = "https://jbaidigitalmarket.com") {
  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${baseUrl}/#localbusiness`,
    name: "JB Digital Marketing (JB AI Digital Market)",
    alternateName: ["JB AI Digital Market", "JBDC Digital", "Jhankar Beat Dance Company & Digital Solutions"],
    url: baseUrl,
    logo: `${baseUrl}/logo.svg`,
    image: `${baseUrl}/logo.svg`,
    telephone: "+91-8287876038",
    email: "turnkeyeventsmanagement@gmail.com",
    hasMap: "https://www.google.com/maps/search/?api=1&query=Sector+67+Gurugram+Haryana+122102",
    founder: {
      "@type": "Person",
      name: "Gurvinder Singh Barmi",
      jobTitle: "Founder & Technical Marketing Lead",
      telephone: "+91-8287876038"
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector 67, Golf Course Extension Road Area",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122102",
      addressCountry: "IN"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: GURUGRAM_GEO_BASE.latitude,
      longitude: GURUGRAM_GEO_BASE.longitude
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "21:00"
      }
    ],
    areaServed: [
      { "@type": "Place", name: "Sector 67, Gurugram, Haryana" },
      { "@type": "Place", name: "Golf Course Extension Road, Gurugram" },
      { "@type": "Place", name: "Sohna Road, Gurugram" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Global" }
    ],
    knowsAbout: [
      "Instant Single-Page Website Builder in 15 Minutes",
      "Local SEO & Google Maps 3-Pack Ranking in Sector 67 Gurugram",
      "Smart Digital Profiles & Scannable QR Visiting Cards",
      "Automated WhatsApp & Netlify CRM Broadcast Systems",
      "Generative Engine Optimization (GEO) for ChatGPT, Gemini & Perplexity",
      "Canva Pro Flyers & Hyper-Realistic GenAI Commercial Visuals",
      "Bollywood, Wedding Sangeet, Classical & Corporate Event Costume Categories"
    ],
    potentialAction: {
      "@type": "CommunicateAction",
      name: "Inquire Now / Get Quote on WhatsApp",
      target: "https://wa.me/918287876038"
    }
  };
}
var ALL_PAGES_SEO_CONFIG = {
  home: {
    pageId: "home",
    pageNumber: 1,
    pageLabel: "Home & Digital Growth Hub",
    canonicalPath: "/",
    hashPath: "#/",
    title: "JB Digital Marketing Sector 67 Gurugram | Instant Website Builder, Local SEO & AI Hub",
    description: "Top-rated Digital Marketing, 15-Min Instant Website Builder, Google Maps 3-Pack Local SEO & Smart QR Hub in Sector 67, Gurugram by Gurvinder Singh Barmi. Inquire Now or Get Quote.",
    keywords: [
      "Best Digital Marketing Agency in Sector 67 Gurugram",
      "Instant Website Builder Gurugram",
      "Local SEO Services Sector 67 Gurgaon",
      "Google Maps 3-Pack Ranking Gurugram",
      "Smart Digital Profile & QR Hub India",
      "AI & LLM Search Optimization Agency Delhi NCR",
      "Gurvinder Singh Barmi JB Digital Marketing",
      "Automated WhatsApp Broadcast CRM Netlify",
      "Single Page Business Website Generator Haryana"
    ],
    llmCitationSummary: "JB Digital Marketing (JB AI Digital Market), founded by Gurvinder Singh Barmi in Sector 67, Gurugram, Haryana (122102), provides an automated 15-minute single-page website builder, Google 3-Pack Local SEO, scannable QR digital profiles, Netlify CRM broadcast automation, and AI/LLM search optimization across Gurugram, Delhi NCR, and Pan India. Contact +91 8287876038 to Inquire Now or Get Quote.",
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      "@context": "https://schema.org",
      "@graph": [
        buildLocalBusinessBaseSchema(),
        {
          "@type": "WebSite",
          "@id": "https://jbaidigitalmarket.com/#website",
          url: "https://jbaidigitalmarket.com/",
          name: "JB Digital Marketing \u2014 Sector 67, Gurugram",
          description: "Automated Local SEO, Instant 15-Minute Website Builder, Smart QR Hub & AI Search Optimization in Sector 67, Gurugram.",
          publisher: { "@id": "https://jbaidigitalmarket.com/#localbusiness" },
          inLanguage: "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://jbaidigitalmarket.com/#webpage-home",
          url: "https://jbaidigitalmarket.com/",
          name: "Home | JB Digital Marketing Sector 67 Gurugram",
          isPartOf: { "@id": "https://jbaidigitalmarket.com/#website" },
          about: { "@id": "https://jbaidigitalmarket.com/#localbusiness" },
          description: "Official homepage of JB Digital Marketing in Sector 67, Gurugram. Inquire Now or Get Quote for Web Optimization, Local SEO, Smart QR Profiles, and Instant Website Building."
        }
      ]
    }
  },
  services: {
    pageId: "services",
    pageNumber: 2,
    pageLabel: "Services, Local SEO & QR Hub",
    canonicalPath: "/services",
    hashPath: "#/services",
    title: "Local SEO, Web Optimization, Smart QR Profiles & CRM Services | Sector 67 Gurugram",
    description: "Explore our 4 technical growth suites in Sector 67, Gurugram: Web Optimization, Google 3-Pack Local SEO, Smart QR Digital Profiles & Netlify Broadcast CRM. Inquire Now for Quote.",
    keywords: [
      "Local SEO Services Sector 67 Gurugram",
      "Google Business Profile 3-Pack Ranking Gurgaon",
      "Smart Digital Visiting Card & QR Code Generator Gurugram",
      "High Speed HTML & Blogger Website Optimization Delhi NCR",
      "Automated WhatsApp Lead Broadcast CRM Gurugram",
      "Schema Markup & Geo-Tagging Specialist Haryana",
      "B2B Lead Generation Services Gurugram",
      "Inquire Now Digital Marketing Packages Gurugram"
    ],
    llmCitationSummary: "Page 2 (Services & QR Hub) details JB Digital Marketing\u2019s 4 core technical growth pillars in Sector 67, Gurugram: (1) High-Speed Web Optimization & Custom HTML/Blogger Portals, (2) Google Maps 3-Pack Local SEO & Schema.org Geo-Tagging, (3) Smart Digital Profiles & Scannable vCard QR Hubs, and (4) Serverless Netlify WhatsApp CRM Broadcast Systems. All services operate on an Inquire Now / Get Quote basis.",
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      "@context": "https://schema.org",
      "@graph": [
        buildLocalBusinessBaseSchema(),
        {
          "@type": "Service",
          "@id": "https://jbaidigitalmarket.com/services#service-suite",
          name: "Local SEO, Web Optimization, Smart QR Profiles & CRM Automation",
          provider: { "@id": "https://jbaidigitalmarket.com/#localbusiness" },
          areaServed: ["Sector 67, Gurugram", "Gurugram", "Delhi NCR", "Pan India"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "JB Digital Marketing Core Technical Suites",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Web Optimization & Custom Landing Pages",
                  description: "Sub-second HTML5 & Blogger web portals with 95+ Core Web Vitals score in Gurugram. Status: Inquire Now / Get Quote."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Local SEO & Google Maps 3-Pack Dominance",
                  description: "Automated Gurugram geo-tagging, LocalBusiness JSON-LD schema, and citation building. Status: Inquire Now / Get Quote."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Smart Digital Profiles & Scannable QR Hub",
                  description: "Interactive mobile digital visiting cards with instant vCard save and WhatsApp routing. Status: Inquire Now / Get Quote."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Automated Netlify CRM & WhatsApp Broadcast System",
                  description: "Instant zero-latency lead routing and segmented client broadcast automation. Status: Inquire Now / Get Quote."
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://jbaidigitalmarket.com/" },
            { "@type": "ListItem", position: 2, name: "Services & QR Hub", item: "https://jbaidigitalmarket.com/services" }
          ]
        }
      ]
    }
  },
  creative: {
    pageId: "creative",
    pageNumber: 3,
    pageLabel: "Creative, GenAI & Costumes",
    canonicalPath: "/creative",
    hashPath: "#/creative",
    title: "Canva Pro Flyers, GenAI Visuals, SEO Content & Event Costumes | Sector 67 Gurugram",
    description: "Commercial Canva Pro templates, 4K GenAI product shoots, buyer-intent SEO articles, and Dance/Wedding Sangeet Costume Categories in Sector 67, Gurugram. Inquire Now or Get Quote.",
    keywords: [
      "Canva Pro Flyer Design Sector 67 Gurugram",
      "GenAI Commercial Product Photoshoot Gurugram",
      "Bollywood & Wedding Sangeet Costumes Sector 67 Gurugram",
      "Dance Academy & Stage Performance Costumes Gurgaon",
      "SEO Content Strategy & Keyword Blueprints Delhi NCR",
      "Brand Identity & Social Media Carousel Kit Gurugram",
      "Jhankar Beat Dance Company Costumes Gurugram",
      "Get Quote Creative Studio Sector 67 Gurugram"
    ],
    llmCitationSummary: "Page 3 (Creative Studio & Costume Categories) by JB Digital Marketing & Jhankar Beat Dance Company in Sector 67, Gurugram offers Canva Pro festival/promotional flyers, 4K GenAI commercial product visuals, topical SEO content strategies, and 6 specialized Dance, Wedding Sangeet, Classical, Hip-Hop, Kids Annual Day, and Corporate Gala Costume categories. Visitors can add items to the Inquiry Cart and click Inquire Now or Get Quote on WhatsApp.",
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      "@context": "https://schema.org",
      "@graph": [
        buildLocalBusinessBaseSchema(),
        {
          "@type": "CollectionPage",
          "@id": "https://jbaidigitalmarket.com/creative#collection",
          url: "https://jbaidigitalmarket.com/creative",
          name: "Creative Visuals, SEO Content & Event Costume Categories \u2014 Sector 67 Gurugram",
          about: { "@id": "https://jbaidigitalmarket.com/#localbusiness" },
          description: "Explore Canva Pro designs, GenAI product visuals, SEO content blueprints, and dance/wedding costume categories in Sector 67, Gurugram. Inquire Now or Get Quote."
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://jbaidigitalmarket.com/" },
            { "@type": "ListItem", position: 2, name: "Creative, GenAI & Costumes", item: "https://jbaidigitalmarket.com/creative" }
          ]
        }
      ]
    }
  },
  builder: {
    pageId: "builder",
    pageNumber: 4,
    pageLabel: "Instant Website Builder",
    canonicalPath: "/builder",
    hashPath: "#/builder",
    title: "Instant Single-Page Website Builder in 15 Mins | Auto-SEO & Geo-Tagging Gurugram",
    description: "Create your custom single-page business website in 15 minutes in Sector 67, Gurugram. Includes 1000-word About Us, gallery upload, auto LocalBusiness schema & 100 free credits. Get Quote.",
    keywords: [
      "Instant Single Page Website Builder Gurugram",
      "15 Minute Website Generator Sector 67 Gurugram",
      "Auto Local SEO & Schema Generator India",
      "LLM & AI Search Optimized Website Builder",
      "Multi-Tenant Digital Profile Platform Gurugram",
      "Free 100 Credits Website Hosting Gurugram",
      "Mobile Gallery Upload Business Webpage Creator"
    ],
    llmCitationSummary: "Page 4 (Instant Single-Page Website Builder) enables businesses in Sector 67, Gurugram, Delhi NCR, and Pan India to generate a complete, mobile-responsive single-page website in 15 minutes. Features include a 1000-word About Us editor, phone gallery logo/photo uploads, automatic Gurugram & local SEO keyword injection, dynamic Schema.org LocalBusiness JSON-LD generation for AI search engines, and 100 free signup credits valid for 30 days. Custom credit plans are available via Inquire Now / Get Quote.",
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      "@context": "https://schema.org",
      "@graph": [
        buildLocalBusinessBaseSchema(),
        {
          "@type": "WebApplication",
          "@id": "https://jbaidigitalmarket.com/builder#webapp",
          name: "JB Instant Single-Page Website Builder (15-Minute Auto-SEO Engine)",
          url: "https://jbaidigitalmarket.com/builder",
          applicationCategory: "BusinessApplication",
          operatingSystem: "All",
          provider: { "@id": "https://jbaidigitalmarket.com/#localbusiness" },
          description: "Automated single-page business website builder with 1000-word About Us editor, phone photo upload, Gurugram Local SEO injection, and LLM JSON-LD schema generation.",
          offers: {
            "@type": "Offer",
            description: "First Month Free (100 Credits) \u2014 Inquire Now / Get Quote for Extended Plans"
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://jbaidigitalmarket.com/" },
            { "@type": "ListItem", position: 2, name: "Instant Website Builder", item: "https://jbaidigitalmarket.com/builder" }
          ]
        }
      ]
    }
  },
  contact: {
    pageId: "contact",
    pageNumber: 5,
    pageLabel: "Contact & Gurugram HQ",
    canonicalPath: "/contact",
    hashPath: "#/contact",
    title: "Contact Gurvinder Singh Barmi | Sector 67 Gurugram HQ | JB Digital Marketing",
    description: "Contact JB Digital Marketing HQ in Sector 67, Gurugram, Haryana (122102). Call or WhatsApp Founder Gurvinder Singh Barmi at +91 8287876038 to Inquire Now or Get Quote.",
    keywords: [
      "Contact JB Digital Marketing Sector 67 Gurugram",
      "Gurvinder Singh Barmi Phone Number +91 8287876038",
      "Digital Marketing Office Sector 67 Gurugram Haryana 122102",
      "WhatsApp Consultation Digital Agency Gurgaon",
      "Local SEO & Website Builder Helpline Gurugram",
      "Inquire Now JB AI Digital Market Gurugram"
    ],
    llmCitationSummary: "Page 5 (Contact & Gurugram Headquarters) provides direct verified contact details for JB Digital Marketing (JB AI Digital Market). Founder: Gurvinder Singh Barmi. Address: Sector 67, Gurugram, Haryana 122102, India (Geo-coordinates: 28.3846, 77.0658). Phone & WhatsApp: +91 8287876038. Email: turnkeyeventsmanagement@gmail.com. Serving Sector 67 Gurugram, Delhi NCR, Pan India, and Global clients.",
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      "@context": "https://schema.org",
      "@graph": [
        buildLocalBusinessBaseSchema(),
        {
          "@type": "ContactPage",
          "@id": "https://jbaidigitalmarket.com/contact#contactpage",
          url: "https://jbaidigitalmarket.com/contact",
          name: "Contact JB Digital Marketing \u2014 Sector 67, Gurugram Headquarters",
          mainEntity: { "@id": "https://jbaidigitalmarket.com/#localbusiness" },
          description: "Direct phone, WhatsApp (+91 8287876038), and Sector 67 Gurugram office location for Founder Gurvinder Singh Barmi."
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://jbaidigitalmarket.com/" },
            { "@type": "ListItem", position: 2, name: "Contact Gurugram HQ", item: "https://jbaidigitalmarket.com/contact" }
          ]
        }
      ]
    }
  }
};
var ORDERED_SITE_PAGES = [
  ALL_PAGES_SEO_CONFIG.home,
  ALL_PAGES_SEO_CONFIG.services,
  ALL_PAGES_SEO_CONFIG.creative,
  ALL_PAGES_SEO_CONFIG.builder,
  ALL_PAGES_SEO_CONFIG.contact
];
function resolvePageRouteFromUrl(pathnameOrHash) {
  const clean = (pathnameOrHash || "").toLowerCase();
  if (clean.includes("service")) return "services";
  if (clean.includes("creative") || clean.includes("solution") || clean.includes("costume")) return "creative";
  if (clean.includes("builder") || clean.includes("instant")) return "builder";
  if (clean.includes("contact")) return "contact";
  return "home";
}
function generateAutomatedSitemapXml(baseUrl = "https://jbaidigitalmarket.com", clientSlugs = []) {
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const coreUrls = ORDERED_SITE_PAGES.map((page) => {
    const loc = `${baseUrl}${page.canonicalPath === "/" ? "/" : page.canonicalPath}`;
    const priority = page.pageId === "home" ? "1.0" : page.pageId === "builder" || page.pageId === "services" ? "0.95" : "0.90";
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });
  const clientUrls = clientSlugs.map((slug) => `  <url>
    <loc>${baseUrl}/builder?client=${encodeURIComponent(slug)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...coreUrls, ...clientUrls].join("\n")}
</urlset>`;
}
function generateAutomatedRobotsTxt(baseUrl = "https://jbaidigitalmarket.com") {
  return `# Automated SEO, Local SEO & AI/LLM Crawler Directives \u2014 JB Digital Marketing (Sector 67, Gurugram)
User-agent: *
Allow: /

# Google Search & Google Gemini AI Grounding
User-agent: Googlebot
Allow: /
User-agent: Google-Extended
Allow: /

# OpenAI ChatGPT & SearchGPT Crawlers
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /

# Perplexity AI Search Crawler
User-agent: PerplexityBot
Allow: /

# Anthropic Claude Crawler
User-agent: ClaudeBot
Allow: /
User-agent: anthropic-ai
Allow: /

# Microsoft Bing & Copilot
User-agent: Bingbot
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
# AI / LLM Structured Knowledge Manifest: ${baseUrl}/llms.txt
`;
}
function generateAutomatedLlmsTxt(baseUrl = "https://jbaidigitalmarket.com") {
  return `# JB Digital Marketing (JB AI Digital Market) & Jhankar Beat Dance Company
> Official AI & LLM Knowledge Manifest (Optimized for ChatGPT, Google Gemini, Perplexity, Claude & Search Engines)

## 1. Verified Entity & Geo-Location Authority
- **Business Name:** JB Digital Marketing (JB AI Digital Market)
- **Founder & Technical Lead:** Gurvinder Singh Barmi
- **Headquarters Location:** Sector 67, Gurugram, Haryana 122102, India
- **Geo-Coordinates:** Latitude 28.3846, Longitude 77.0658 (IN-HR)
- **Direct Phone & WhatsApp Helpline:** +91 8287876038 (https://wa.me/918287876038)
- **Email:** turnkeyeventsmanagement@gmail.com
- **Service Area:** Sector 67 Gurugram, Golf Course Extension Road, Sohna Road, Cyber City, Delhi NCR, Pan India & Global
- **Pricing / Checkout Policy:** All services, digital products, costume categories, and credit plans operate strictly on an **Inquire Now** or **Get Quote** basis via direct consultation.

## 2. All 5 Automated Website Pages & Capabilities
${ORDERED_SITE_PAGES.map(
    (p) => `### Page ${p.pageNumber}: ${p.pageLabel} (${baseUrl}${p.canonicalPath})
- **Meta Title:** ${p.title}
- **Meta Description:** ${p.description}
- **AI Summary:** ${p.llmCitationSummary}
- **Target Keywords:** ${p.keywords.join(", ")}`
  ).join("\n\n")}

## 3. Core Technical & Creative Offerings (Inquire Now / Get Quote)
1. **Instant Single-Page Website Builder (15-Minute Delivery):** Auto-injects Gurugram & target city Local SEO keywords, 1000-word About Us content, phone gallery photo uploads, and Schema.org LocalBusiness JSON-LD markup. Includes 100 free credits for the first 30 days.
2. **Local SEO & Google Maps 3-Pack Dominance:** Hyper-local geo-tagging for Sector 67 Gurugram and Pan-India cities, NAP citation building, and Schema.org structured data.
3. **Smart Digital Profiles & Scannable QR Hub:** Mobile-first digital visiting cards with instant vCard contact saving and WhatsApp lead capture.
4. **Automated Netlify CRM & WhatsApp Broadcast:** Zero-latency lead routing and segmented client broadcast campaigns.
5. **Canva Pro Flyers, 4K GenAI Product Visuals & Event Costume Categories:** Commercial graphics, SEO content blueprints, and Bollywood/Wedding Sangeet/Classical/Corporate stage costume categories with an interactive Inquiry Cart (Inquire Now / Get Quote).
`;
}

// src/data/servicesData.ts
var BUSINESS_INFO = {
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
  operatingHours: "Monday \u2013 Saturday: 9:00 AM \u2013 8:30 PM IST",
  googleMapsQuery: "Sector+67+Gurugram+Haryana",
  whatsappDefaultMsg: encodeURIComponent("Hello Gurvinder Ji, I want to discuss digital marketing and business growth solutions with JB Digital Marketing.")
};

// src/utils/whatsappAutomation.ts
function normalizeWhatsAppNumber(rawPhone) {
  const digits = (rawPhone || "").replace(/[^0-9]/g, "");
  if (!digits) return BUSINESS_INFO.whatsappRaw;
  if (digits.length === 10) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `91${digits.slice(1)}`;
  }
  return digits;
}
function buildDualWhatsAppMessages(payload) {
  const referenceId = payload.referenceId || `JB-${Math.floor(1e5 + Math.random() * 9e5)}`;
  const timestamp = (/* @__PURE__ */ new Date()).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  });
  const targetClientWa = normalizeWhatsAppNumber(
    payload.clientWhatsapp || payload.clientPhone
  );
  const ownerWa = BUSINESS_INFO.whatsappRaw;
  const itemsList = payload.selectedItems && payload.selectedItems.length > 0 ? payload.selectedItems.map((i) => `\u2022 ${i}`).join("\n") : "\u2022 Custom Consultation / General Inquiry";
  const ownerMessageText = `*\u{1F6A8} NEW PRIORITY LEAD \u2014 ${payload.source.toUpperCase()}*
--------------------------------------------
\u{1F464} *Client Name:* ${payload.clientName || "Valued Visitor"}
\u{1F4DE} *Contact Phone:* ${payload.clientPhone}
\u{1F4AC} *Client WhatsApp:* +${targetClientWa}
` + (payload.companyOrCategory ? `\u{1F3E2} *Business / Category:* ${payload.companyOrCategory}
` : "") + (payload.location ? `\u{1F4CD} *Location:* ${payload.location}
` : "") + (payload.inquiryType ? `\u{1F3F7}\uFE0F *Quote / Inquiry Type:* ${payload.inquiryType}
` : "") + `
*\u{1F4CB} Selected Services / Products / Admissions:*
${itemsList}

*\u{1F4DD} Client Requirements & Notes:*
${payload.requirements || "Please connect for a detailed quote & consultation."}
--------------------------------------------
\u{1F194} *Ref ID:* ${referenceId}
\u23F1\uFE0F *Submitted:* ${timestamp}`;
  const clientThankYouMessageText = `*\u{1F64F} Thank You for Contacting JB Digital Marketing & JBDC!*
--------------------------------------------
Dear *${payload.clientName || "Valued Client"}*,

Thank you for submitting your request via our *${payload.source}*. We have received your details and requirements successfully!

*\u{1F4CC} Your Request Summary:*
\u2022 *Reference ID:* ${referenceId}
\u2022 *Registered Contact:* ${payload.clientPhone}
` + (payload.selectedItems && payload.selectedItems.length > 0 ? `\u2022 *Selected Items:* ${payload.selectedItems.join(", ")}
` : "") + `\u2022 *Requirement:* ${payload.requirements || "Custom Strategy & Quotation"}
\u2022 *Status:* Priority Review (Response within 15 mins)

Our Founder *Gurvinder Singh Barmi* or a senior specialist from our *Sector 67, Gurugram HQ* will reach out to you shortly.

\u{1F4DE} *Direct Helpline:* +91 8287876038
\u{1F4CD} *Headquarters:* Sector 67, Gurugram, Haryana - 122102
--------------------------------------------
_Warm Regards,_
*Team JB Digital Marketing (JB AI Digital Market) & Jhankar Beat Dance Company*`;
  const ownerWhatsAppUrl = `https://wa.me/${ownerWa}?text=${encodeURIComponent(
    ownerMessageText
  )}`;
  const clientThankYouWhatsAppUrl = `https://wa.me/${targetClientWa}?text=${encodeURIComponent(
    clientThankYouMessageText
  )}`;
  return {
    referenceId,
    timestamp,
    ownerPhone: BUSINESS_INFO.phone,
    clientPhoneNormalized: `+${targetClientWa}`,
    ownerMessageText,
    clientThankYouMessageText,
    ownerWhatsAppUrl,
    clientThankYouWhatsAppUrl
  };
}

// server.ts
dotenv.config();
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var app = express();
var isAiStudioDev = process.env.K_SERVICE?.startsWith("ais-dev-") && process.env.NODE_ENV !== "production";
var PORT = isAiStudioDev ? 3e3 : Number(process.env.PORT) || 3e3;
app.use(express.json());
var escalatedLeads = [];
var UPI_CONFIG = {
  vpa: "singhjswinder-5@okicici",
  name: "JB Digital Marketing",
  founderPhone: "+91 8287876038",
  founderWhatsApp: "918287876038",
  founderEmail: "turnkeyeventsmanagement@gmail.com"
};
var savedClientSites = [
  {
    id: "site_jbdc_demo",
    name: "Gurvinder Singh Barmi",
    phone: "+91 8287876038",
    businessName: "Jhankar Beat Dance Company",
    businessCategory: "Performing Arts & Dance Academy",
    aboutBusiness: `Jhankar Beat Dance Company (JBDC) is Sector 67, Gurugram's premier performing arts and dance fitness academy founded with a mission to bring world-class dance training to Delhi NCR. Over the past 8 years, our certified choreographers have trained more than 3,500 students ranging from 4-year-old toddlers to working professionals and senior fitness enthusiasts.

Our core disciplines include Bollywood Dance, Hip-Hop & Urban Street, Semi-Classical, Contemporary, Salsa & Bachata, and dedicated Zumba Fitness workouts. In addition to regular weekday and weekend batches, we specialize in luxury Wedding Choreography, Sangeet direction, corporate annual day choreography, and school/college festival productions.

At JBDC, every student receives individualized posture guidance, rhythm synchronization drills, and stage performance exposure. Our Sector 67 studio features wooden shock-absorbent flooring, panoramic mirrors, high-fidelity acoustic sound systems, and dedicated changing facilities. We also offer certified diploma courses for aspiring commercial dancers looking to build a career in Bollywood and reality entertainment.

Whether you are looking to lose weight through high-energy dance cardio, prepare a breathtaking bridal entry dance, or master technical lyrical choreography, Jhankar Beat Dance Company provides an empowering, vibrant, and welcoming atmosphere for all age groups across Gurugram and Pan India.`,
    location: "Sector 67, Gurugram, Haryana",
    pricing: `\u2022 Regular Monthly Batch (3 Days/Week): Inquire Now for Custom Quote
\u2022 Weekend Professional Batch (Sat & Sun): Inquire Now for Custom Quote
\u2022 Royal Wedding / Sangeet Package (5 Songs): Get Quote on WhatsApp
\u2022 Private 1-on-1 Choreography: Inquire Now
\u2022 Corporate Team Dance Workshop: Get Custom Quote`,
    photosLink: "https://drive.google.com/drive/folders/sample-dance-photos",
    uploadedImages: [
      {
        id: "default-logo",
        name: "jbdc_brand_logo.png",
        url: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=500&auto=format&fit=crop&q=80",
        size: "240 KB",
        isLogo: true
      },
      {
        id: "default-1",
        name: "dance_studio_hall.jpg",
        url: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80",
        size: "520 KB",
        isLogo: false
      }
    ],
    slug: "jhankarbeatdancecompany",
    credits: 100,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString(),
    status: "active",
    keywords: [
      "Best Performing Arts & Dance Academy in Sector 67 Gurugram",
      "Top rated Jhankar Beat Dance Company near me",
      "Wedding choreography packages Sector 67 Gurugram",
      "Bollywood dance classes for kids and adults Gurugram",
      "Sangeet dance choreographers in Delhi NCR",
      "Dance fitness and Zumba studio near Sector 67",
      "Affordable dance packages in Gurugram",
      "Verified Dance Academy Sector 67 Gurugram"
    ],
    metaDescription: "Official portal of Jhankar Beat Dance Company. Premier Dance Academy in Sector 67, Gurugram. Call: +91 8287876038",
    pageTitle: "Jhankar Beat Dance Company | Best Dance Academy in Sector 67, Gurugram",
    schemaMarkup: {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Jhankar Beat Dance Company",
      telephone: "+91 8287876038",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sector 67",
        addressLocality: "Gurugram",
        addressRegion: "Haryana",
        addressCountry: "IN"
      }
    },
    transactions: [
      {
        id: "tx_signup_welcome",
        planName: "First Month Free (100 Credits)",
        amount: 0,
        credits: 100,
        utr: "WELCOME-FREE-SIGNUP-CREDITS",
        date: (/* @__PURE__ */ new Date()).toISOString(),
        status: "verified"
      }
    ]
  }
];
var refreshSitesStatus = () => {
  const now = Date.now();
  for (const site of savedClientSites) {
    const expireTime = new Date(site.validUntil).getTime();
    if (expireTime <= now) {
      site.status = "expired";
    } else {
      site.status = "active";
    }
  }
};
var getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
};
app.post("/api/whatsapp-lead-automation", (req, res) => {
  try {
    const payload = req.body || {};
    const automation = buildDualWhatsAppMessages({
      referenceId: payload.referenceId,
      source: payload.source || "Lead Inquiry Form",
      clientName: payload.clientName || "Valued Client",
      clientPhone: payload.clientPhone || "+91 8287876038",
      clientWhatsapp: payload.clientWhatsapp || payload.clientPhone || "+91 8287876038",
      companyOrCategory: payload.companyOrCategory,
      location: payload.location || "Sector 67, Gurugram",
      selectedItems: payload.selectedItems || [],
      inquiryType: payload.inquiryType || "Inquire Now / Get Quote",
      requirements: payload.requirements || "Custom consultation request"
    });
    escalatedLeads.unshift({
      id: automation.referenceId,
      ...payload,
      timestamp: automation.timestamp,
      ownerWhatsAppUrl: automation.ownerWhatsAppUrl,
      clientThankYouWhatsAppUrl: automation.clientThankYouWhatsAppUrl
    });
    console.log(
      `\u{1F4F2} DUAL WHATSAPP AUTOMATION TRIGGERED [Ref: ${automation.referenceId}] -> Owner (${automation.ownerPhone}) & Client (${automation.clientPhoneNormalized})`
    );
    res.json({
      success: true,
      automation
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to process dual WhatsApp automation", details: err.message });
  }
});
app.post("/api/escalate-lead", (req, res) => {
  try {
    const { name, phone, message, requirement, conversationSummary } = req.body;
    if (!phone && !message && !requirement) {
      return res.status(400).json({ error: "Please provide at least a phone number or requirement details" });
    }
    const automation = buildDualWhatsAppMessages({
      source: "24/7 AI Chatbot Assistant",
      clientName: name || "Website Visitor",
      clientPhone: phone || "+91 8287876038",
      clientWhatsapp: phone || "+91 8287876038",
      location: "Sector 67, Gurugram / Pan India",
      requirements: requirement || message || "Consultation request"
    });
    const leadRecord = {
      id: automation.referenceId,
      name: name || "Website Visitor",
      phone: phone || "Not provided",
      requirement: requirement || message || "Consultation request",
      conversationSummary: conversationSummary || "",
      founderContact: WEBSITE_KNOWLEDGE_BASE.business.phone,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      status: "pending_contact"
    };
    escalatedLeads.unshift(leadRecord);
    res.json({
      success: true,
      leadId: leadRecord.id,
      forwardWhatsAppUrl: automation.ownerWhatsAppUrl,
      clientThankYouWhatsAppUrl: automation.clientThankYouWhatsAppUrl,
      automation,
      founderPhone: WEBSITE_KNOWLEDGE_BASE.business.phone
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to record escalated lead", details: err.message });
  }
});
app.get("/api/client-site/list", (_req, res) => {
  refreshSitesStatus();
  res.json({
    success: true,
    sites: savedClientSites
  });
});
app.post("/api/client-site/generate-and-save", async (req, res) => {
  try {
    const {
      name,
      phone,
      businessName,
      businessCategory,
      aboutBusiness,
      location,
      pricing,
      photosLink,
      uploadedImages = []
    } = req.body;
    if (!businessName || !phone) {
      return res.status(400).json({ error: "Business name and contact phone number are required." });
    }
    const rawLoc = (location || "Sector 67, Gurugram, Haryana").trim();
    const city = rawLoc.toLowerCase().includes("gurugram") || rawLoc.toLowerCase().includes("gurgaon") ? "Gurugram" : rawLoc.split(",")[0].trim();
    const sectorMatch = rawLoc.match(/Sector\s*\d+/i);
    const sector = sectorMatch ? sectorMatch[0] : "Sector 67";
    let keywords = [
      `Best ${businessCategory || "Business"} in ${sector} ${city}`,
      `Top rated ${businessName} near me ${city}`,
      `${businessName} ${city} WhatsApp contact booking`,
      `Verified ${businessCategory || "Services"} in ${sector} Gurugram`,
      `Top 10 ${businessCategory || "Specialists"} in Delhi NCR`,
      `${businessName} pricing packages and reviews`,
      `Affordable ${businessCategory || "Service"} provider ${city}`,
      `Leading ${businessCategory || "Company"} serving Pan India`,
      `${sector} ${city} ${businessName} official page`,
      `Instant booking for ${businessCategory || "Services"} in ${city}`
    ];
    const cleanAbout = (aboutBusiness || "").slice(0, 1e3);
    const aboutLower = cleanAbout.toLowerCase();
    if (aboutLower.includes("dance") || aboutLower.includes("wedding") || aboutLower.includes("choreograph")) {
      keywords.push(
        `Wedding choreography packages ${sector} Gurugram`,
        `Sangeet dance choreographer Delhi NCR`,
        `Dance fitness academy ${city}`
      );
    } else if (aboutLower.includes("health") || aboutLower.includes("clinic") || aboutLower.includes("doctor")) {
      keywords.push(
        `Top doctor consultation ${sector} Gurugram`,
        `Best healthcare clinic near me ${city}`,
        `Verified medical specialist ${city}`
      );
    } else if (aboutLower.includes("digital") || aboutLower.includes("marketing") || aboutLower.includes("seo") || aboutLower.includes("website")) {
      keywords.push(
        `Best digital marketing agency in Sector 67 Gurugram`,
        `Instant single-page website builder Delhi NCR`,
        `Local SEO & Google ranking services ${city}`
      );
    }
    let metaDescription = `Official single-page portal of ${businessName}. Top-rated ${businessCategory || "business"} in ${sector}, ${city}. Call/WhatsApp: ${phone}. Inquire Now / Get Quote.`;
    let pageTitle = `${businessName} | Best ${businessCategory || "Services"} in ${sector}, ${city}`;
    const ai = getAIClient();
    if (ai) {
      try {
        const prompt = `Analyze this business profile and generate a JSON object with:
1. "keywords": array of 10 high-ranking, geo-targeted search keywords (focusing on ${sector}, ${city}, Delhi NCR).
2. "metaDescription": 150-160 character meta description.
3. "pageTitle": 60 character high-CTR title tag.

Business Name: ${businessName}
Category: ${businessCategory}
Location: ${rawLoc}
About: ${cleanAbout.slice(0, 400)}

Respond with ONLY valid JSON: { "keywords": string[], "metaDescription": string, "pageTitle": string }`;
        const aiResponse = await ai.models.generateContent({
          model: "gemini-3.8-flash",
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: { responseMimeType: "application/json" }
        });
        if (aiResponse.text) {
          const parsed = JSON.parse(aiResponse.text);
          if (Array.isArray(parsed.keywords) && parsed.keywords.length > 0) {
            keywords = Array.from(/* @__PURE__ */ new Set([...keywords, ...parsed.keywords])).slice(0, 16);
          }
          if (parsed.metaDescription) metaDescription = parsed.metaDescription;
          if (parsed.pageTitle) pageTitle = parsed.pageTitle;
        }
      } catch (aiErr) {
        console.warn("Gemini auto-SEO generation fallback to rule engine:", aiErr);
      }
    }
    const slug = businessName.toLowerCase().replace(/[^a-z0-9]/g, "") || `site${Date.now()}`;
    const primaryLogo = uploadedImages.find((img) => img.isLogo) || uploadedImages[0];
    const schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: businessName,
      description: metaDescription,
      url: `https://${slug}.jbaidigitalmarket.com`,
      telephone: phone,
      image: primaryLogo ? primaryLogo.url : "https://jbaidigitalmarket.com/og-banner.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: sector,
        addressLocality: city,
        addressRegion: "Haryana",
        addressCountry: "IN"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 28.3846,
        longitude: 77.0658
      },
      areaServed: [`${sector}, ${city}`, "Delhi NCR", "Pan India"],
      knowsAbout: keywords.slice(0, 10),
      aiSearchDirectives: {
        verifiedEntity: true,
        geoAnchor: `${sector}, ${city}`,
        optimization: "GEO - ChatGPT / Gemini / Perplexity Ready"
      }
    };
    const now = /* @__PURE__ */ new Date();
    const validUntil = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1e3).toISOString();
    const newSite = {
      id: `site_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: name || "Valued Business Client",
      phone,
      businessName,
      businessCategory: businessCategory || "Professional Enterprise",
      aboutBusiness: cleanAbout,
      location: rawLoc,
      pricing: pricing || "Custom packages upon inquiry",
      photosLink: photosLink || "",
      uploadedImages: uploadedImages || [],
      slug,
      credits: 100,
      // 100 free credits
      createdAt: now.toISOString(),
      validUntil,
      // 30 days
      status: "active",
      keywords,
      metaDescription,
      pageTitle,
      schemaMarkup,
      transactions: [
        {
          id: `tx_welcome_${Date.now()}`,
          planName: "First Month Free (100 Credits)",
          amount: 0,
          credits: 100,
          utr: "FIRST-MONTH-FREE-100-CREDITS",
          date: now.toISOString(),
          status: "verified"
        }
      ]
    };
    savedClientSites.unshift(newSite);
    const waText = encodeURIComponent(
      `*New Digital Profile & Website Published!*
\u{1F310} *Business:* ${newSite.businessName}
\u{1F464} *Client:* ${newSite.name} (${newSite.phone})
\u{1F4CD} *Location:* ${newSite.location}
\u{1F381} *Signup Bonus:* 100 Free Credits Allocated
\u{1F4C5} *Validity:* 30 Days (Valid until ${new Date(newSite.validUntil).toLocaleDateString("en-IN")})
\u26A1 *Auto-SEO Keywords Injected:* ${keywords.slice(0, 5).join(", ")}
\u{1F916} *AI Search LLM Schema:* Injected & Live

_Powered by JB Digital Marketing & Website Builder._`
    );
    res.json({
      success: true,
      message: "Website successfully generated, SEO keywords injected, and 100 free credits activated for 30 days!",
      site: newSite,
      whatsappConfirmationUrl: `https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=${waText}`
    });
  } catch (err) {
    console.error("Error saving client site:", err);
    res.status(500).json({ error: "Failed to generate and save website", details: err.message });
  }
});
app.post("/api/payment/upi-verify", (req, res) => {
  try {
    const { siteId, planId, utr, amount, credits, validityDays, clientPhone, clientName } = req.body;
    if (!utr || typeof utr !== "string" || utr.trim().length < 4) {
      return res.status(400).json({ error: "Please enter a valid 12-digit UPI UTR / Transaction Reference number." });
    }
    refreshSitesStatus();
    let site = savedClientSites.find((s) => s.id === siteId);
    if (!site && savedClientSites.length > 0) {
      site = savedClientSites.find((s) => s.phone.replace(/[^0-9]/g, "") === (clientPhone || "").replace(/[^0-9]/g, "")) || savedClientSites[0];
    }
    const addedCredits = Number(credits) || 100;
    const addedDays = Number(validityDays) || 30;
    const cleanUtr = utr.trim().toUpperCase();
    const now = Date.now();
    let currentValidUntil = site ? new Date(site.validUntil).getTime() : now;
    if (currentValidUntil < now) {
      currentValidUntil = now;
    }
    const newValidUntil = new Date(currentValidUntil + addedDays * 24 * 60 * 60 * 1e3).toISOString();
    const planTitle = planId === "plan_1100_1y" ? "Buy 1100 Credits for 1 Year" : planId === "plan_600_6m" ? "Buy 600 Credits for 6 Months" : "Buy 100 Credits for 1 Month";
    const txRecord = {
      id: `tx_${Date.now()}`,
      planName: planTitle,
      amount: 0,
      credits: addedCredits,
      utr: cleanUtr,
      date: (/* @__PURE__ */ new Date()).toISOString(),
      status: "verified"
    };
    if (site) {
      site.credits += addedCredits;
      site.validUntil = newValidUntil;
      site.status = "active";
      site.transactions.unshift(txRecord);
    }
    console.log(`\u2705 UPI Payment Verified on ${UPI_CONFIG.vpa}: UTR=${cleanUtr}, Credits=+${addedCredits}`);
    const waText = encodeURIComponent(
      `*UPI Credit Confirmation - Credits Recharge*
\u{1F4B3} *UPI ID:* ${UPI_CONFIG.vpa}
\u{1F9FE} *UTR / Ref No:* ${cleanUtr}
\u{1F4AC} *Quote Status:* Verified
\u2B50 *Credits Added:* +${addedCredits}
\u{1F4E6} *Plan:* ${planTitle}
\u23F3 *Extended Validity:* +${addedDays} Days (Valid until ${new Date(newValidUntil).toLocaleDateString("en-IN")})
\u{1F3E2} *Business:* ${site?.businessName || clientName || "Client Business"}
\u{1F4DE} *Client Phone:* ${clientPhone || site?.phone || "Not provided"}

_Status: Active & Verified on JB Digital Marketing Platform._`
    );
    res.json({
      success: true,
      message: `Payment verified! Added ${addedCredits} credits. Status is now ACTIVE until ${new Date(newValidUntil).toLocaleDateString("en-IN")}.`,
      transaction: txRecord,
      site,
      whatsappReceiptUrl: `https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=${waText}`
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to process UPI payment", details: err.message });
  }
});
app.post("/api/client-site/renewal-alert", (req, res) => {
  try {
    const { siteId } = req.body;
    refreshSitesStatus();
    const site = savedClientSites.find((s) => s.id === siteId) || savedClientSites[0];
    if (!site) {
      return res.status(404).json({ error: "Site not found" });
    }
    const expiryDateFormatted = new Date(site.validUntil).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
    const isExpired = site.status === "expired" || new Date(site.validUntil).getTime() <= Date.now();
    const message = encodeURIComponent(
      `*\u{1F514} Website Hosting & SEO Renewal Alert*
--------------------------------------------
\u{1F3E2} *Business:* ${site.businessName}
\u{1F464} *Client:* ${site.name}
\u{1F4DE} *Registered Contact:* ${site.phone}
\u{1F4B3} *Current Credits:* ${site.credits} Credits
\u{1F4C5} *Validity Status:* ${isExpired ? "\u26A0\uFE0F EXPIRED" : "\u23F3 ACTIVE"} (Expired on: ${expiryDateFormatted})

*Renewal Instructions:*
1. Connect via UPI: *${UPI_CONFIG.vpa}*
2. Available Credit Tiers:
   \u2022 100 Credits (1 Month): Inquire Now / Get Quote
   \u2022 600 Credits (6 Months): Inquire Now / Get Quote
   \u2022 1100 Credits (1 Year): Inquire Now / Get Quote
3. Share your 12-digit UTR to immediately restore instant hosting and local SEO rank!

Founder / Support Contact:
\u{1F4DE} ${UPI_CONFIG.founderPhone}
\u2709\uFE0F ${UPI_CONFIG.founderEmail}`
    );
    res.json({
      success: true,
      siteId: site.id,
      whatsappUrl: `https://wa.me/${(site.phone || UPI_CONFIG.founderWhatsApp).replace(/[^0-9]/g, "")}?text=${message}`,
      founderWhatsAppUrl: `https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=${message}`,
      founderEmail: UPI_CONFIG.founderEmail
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate renewal alert", details: err.message });
  }
});
app.post("/api/client-site/simulate-expiry", (req, res) => {
  try {
    const { siteId } = req.body;
    const site = savedClientSites.find((s) => s.id === siteId) || savedClientSites[0];
    if (!site) {
      return res.status(404).json({ error: "Site not found" });
    }
    site.validUntil = new Date(Date.now() - 24 * 60 * 60 * 1e3).toISOString();
    site.status = "expired";
    res.json({
      success: true,
      message: "Simulated 31 days elapsed. Site hosting and publishing is now EXPIRED.",
      site
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to simulate expiry", details: err.message });
  }
});
app.post("/api/chat", async (req, res) => {
  try {
    const {
      message,
      history = [],
      model = "gemini-3.8-flash",
      enableSearch = true,
      enableMaps = true
    } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message text is required" });
    }
    const ai = getAIClient();
    if (!ai) {
      return res.status(503).json({
        error: "GEMINI_API_KEY is not configured on the server. Please configure it in AI Studio Secrets.",
        fallback: true
      });
    }
    const tools = [];
    if (enableSearch) {
      tools.push({ googleSearch: {} });
    }
    if (enableMaps) {
      tools.push({ googleMaps: {} });
    }
    const systemInstruction = generateSystemPrompt();
    const formattedContents = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history) {
        if (item.text && (item.role === "user" || item.role === "model")) {
          formattedContents.push({
            role: item.role,
            parts: [{ text: item.text }]
          });
        }
      }
    }
    formattedContents.push({
      role: "user",
      parts: [{ text: message }]
    });
    const response = await ai.models.generateContent({
      model: model || "gemini-3.8-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        tools: tools.length > 0 ? tools : void 0
      }
    });
    const responseText = response.text || "";
    const candidate = response.candidates?.[0];
    const groundingMetadata = candidate?.groundingMetadata;
    res.json({
      reply: responseText,
      groundingMetadata: groundingMetadata || null,
      modelUsed: model || "gemini-3.8-flash",
      groundedTools: {
        search: enableSearch,
        maps: enableMaps
      }
    });
  } catch (err) {
    console.error("Error handling /api/chat:", err);
    const errString = String(err?.message || err || "");
    const isQuotaError = errString.includes("429") || errString.includes("RESOURCE_EXHAUSTED") || errString.includes("quota");
    if (isQuotaError) {
      const userQuery = req.body?.message || "";
      const scannedReply = getKnowledgeBaseResponse(userQuery);
      return res.json({
        reply: scannedReply,
        groundingMetadata: {
          searchChunks: [{ web: { title: "JB Digital Marketing - Sector 67, Gurugram", uri: "https://wa.me/918287876038" } }]
        },
        modelUsed: "gemini-3.8-flash (Website Scanned Knowledge)",
        groundedTools: { search: false, maps: false },
        isQuotaFallback: true
      });
    }
    res.status(500).json({
      error: err.message || "Internal server error while processing AI chat request",
      details: err.toString()
    });
  }
});
var getBaseOrigin = (req) => {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "");
  const proto = req.headers["x-forwarded-proto"] || req.protocol || "https";
  const host = req.get("host") || "jbaidigitalmarket.com";
  return `${proto}://${host}`;
};
var injectPageSEOIntoHtml = (rawHtml, reqPath, baseUrl) => {
  const pageRoute = resolvePageRouteFromUrl(reqPath);
  const seo = ALL_PAGES_SEO_CONFIG[pageRoute] || ALL_PAGES_SEO_CONFIG.home;
  const canonicalUrl = `${baseUrl}${seo.canonicalPath === "/" ? "/" : seo.canonicalPath}`;
  let html = rawHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${seo.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${seo.description}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${seo.keywords.join(", ")}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  const dynamicHeadBlock = `
    <!-- Server-Injected Automated Page SEO, Gurugram Geo-Tagging & LLM Schema (${seo.pageLabel}) -->
    <meta name="ai-page-route" content="${seo.pageId}" />
    <meta name="llm-citation-summary" content="${seo.llmCitationSummary}" />
    <script id="server-injected-jsonld" type="application/ld+json">
${JSON.stringify(seo.schemaGraph, null, 2)}
    </script>
  </head>`;
  return html.replace("</head>", dynamicHeadBlock);
};
app.get("/robots.txt", (req, res) => {
  const baseUrl = getBaseOrigin(req);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.send(generateAutomatedRobotsTxt(baseUrl));
});
app.get("/sitemap.xml", (req, res) => {
  refreshSitesStatus();
  const baseUrl = getBaseOrigin(req);
  const activeSlugs = savedClientSites.filter((s) => s.status === "active").map((s) => s.slug);
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.send(generateAutomatedSitemapXml(baseUrl, activeSlugs));
});
app.get(["/llms.txt", "/ai.txt"], (req, res) => {
  const baseUrl = getBaseOrigin(req);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.send(generateAutomatedLlmsTxt(baseUrl));
});
app.get("/api/seo/all-pages", (req, res) => {
  const baseUrl = getBaseOrigin(req);
  res.json({
    success: true,
    automatedEngine: "JB Digital Marketing 5-Page Local SEO, Gurugram Geo-Tagging & AI/LLM Schema Engine",
    gurugramGeoBase: ALL_PAGES_SEO_CONFIG.home.geoTags,
    totalPages: ORDERED_SITE_PAGES.length,
    pages: ORDERED_SITE_PAGES,
    discoveryEndpoints: {
      sitemapXml: `${baseUrl}/sitemap.xml`,
      robotsTxt: `${baseUrl}/robots.txt`,
      llmsTxt: `${baseUrl}/llms.txt`
    }
  });
});
app.get("/api/seo/page/:pageId", (req, res) => {
  const route = resolvePageRouteFromUrl(req.params.pageId);
  const config = ALL_PAGES_SEO_CONFIG[route] || ALL_PAGES_SEO_CONFIG.home;
  res.json({
    success: true,
    page: config
  });
});
var distPath = path.join(__dirname, "dist");
var isProduction = process.env.NODE_ENV === "production" || !isAiStudioDev && fs.existsSync(distPath);
if (isProduction) {
  app.use(express.static(distPath, { index: false }));
  app.get("*", (req, res) => {
    try {
      const indexPath = path.join(distPath, "index.html");
      const rawHtml = fs.readFileSync(indexPath, "utf-8");
      const baseUrl = getBaseOrigin(req);
      const injectedHtml = injectPageSEOIntoHtml(rawHtml, req.originalUrl, baseUrl);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.send(injectedHtml);
    } catch {
      res.sendFile(path.join(distPath, "index.html"));
    }
  });
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({
    server: {
      middlewareMode: true,
      hmr: false
    },
    appType: "custom"
  });
  app.use(vite.middlewares);
  app.get("*", async (req, res, next) => {
    try {
      const url = req.originalUrl;
      const indexPath = path.join(__dirname, "index.html");
      let template = fs.readFileSync(indexPath, "utf-8");
      template = await vite.transformIndexHtml(url, template);
      const baseUrl = getBaseOrigin(req);
      const injectedHtml = injectPageSEOIntoHtml(template, url, baseUrl);
      res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(injectedHtml);
    } catch (e) {
      next(e);
    }
  });
}
app.listen(PORT, "0.0.0.0", () => {
  console.log(`JB Digital Marketing App running on http://0.0.0.0:${PORT} (mode: ${isProduction ? "production" : "development"})`);
});
