/**
 * Complete Website Knowledge Base & Real-Time Context Engine
 * JB Digital Marketing (JB AI Digital Market) & JBDC
 * Founder: Gurvinder Singh Barmi | Sector 67, Gurugram
 * Phone / WhatsApp: +91 8287876038
 */

export interface WebsiteKnowledge {
  business: {
    name: string;
    alternateName: string;
    founder: string;
    phone: string;
    phoneRaw: string;
    whatsapp: string;
    whatsappRaw: string;
    location: string;
    landmark: string;
    pinCode: string;
    scope: string;
    operatingHours: string;
    tagline: string;
    websiteSummary: string;
  };
  pages: Array<{
    name: string;
    route: string;
    description: string;
    highlights: string[];
  }>;
  coreServices: Array<{
    title: string;
    category: string;
    badge: string;
    timeline: string;
    keyDeliverables: string[];
    benefit: string;
    idealFor: string;
  }>;
  instantWebsiteBuilder: {
    turnaround: string;
    features: string[];
    aboutUsCapacity: string;
    imageUploadSupport: string;
    seoCapabilities: string[];
    schemaSupport: string;
    pricingEstimate: string;
  };
  clientProfilesAndCaseStudies: Array<{
    clientName: string;
    industry: string;
    location: string;
    solutionProvided: string;
    verifiedResults: string;
  }>;
  escalationRules: {
    triggers: string[];
    handoverWorkflow: string;
    founderContact: string;
  };
}

export const WEBSITE_KNOWLEDGE_BASE: WebsiteKnowledge = {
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
    operatingHours: "Monday to Saturday: 9:00 AM – 8:30 PM IST (WhatsApp inquiries monitored 24/7)",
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
    pricingEstimate: "Inquire Now / Get Quote — contact Gurvinder Singh Barmi for custom packages."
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

/**
 * Helper to build comprehensive system instructions embedding the complete website data
 */
export function generateSystemPrompt(): string {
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
   - If visitor asks in Hindi/Hinglish, reply in polite, natural Hindi/Hinglish (e.g., "नमस्ते! मैं जेबी डिजिटल मार्केटिंग की ओर से आपकी पूरी मदद करने के लिए यहाँ हूँ...").
   - If visitor asks in English, reply in crisp, professional English.
3. Be attentive, helpful, and consultative. Listen to their business goals and suggest the best matching solution from the website.

=========================================
COMPLETE WEBSITE DATA & KNOWLEDGE BASE
=========================================
You have scanned and possess 100% complete knowledge of all pages, services, tools, and client profiles on this website:

[PAGES ON WEBSITE]:
${p.map(pg => `• ${pg.name} (${pg.route}): ${pg.description}. Highlights: ${pg.highlights.join(', ')}`).join('\n')}

[CORE SERVICES & TECHNICAL SPECS]:
${s.map(srv => `• ${srv.title} [${srv.category} - ${srv.badge}]:
  - Timeline: ${srv.timeline}
  - Deliverables: ${srv.keyDeliverables.join('; ')}
  - Impact: ${srv.benefit}
  - Ideal For: ${srv.idealFor}`).join('\n\n')}

[INSTANT SINGLE-PAGE WEBSITE BUILDER]:
- Turnaround: ${builder.turnaround}
- Features: ${builder.features.join('; ')}
- About Us Capacity: ${builder.aboutUsCapacity}
- Image Uploads: ${builder.imageUploadSupport}
- SEO & Geo-Targeting: ${builder.seoCapabilities.join('; ')}
- AI/LLM Search Optimization: ${builder.schemaSupport}

[CLIENT PROFILES & REAL CASE STUDIES]:
${cases.map(c => `• ${c.clientName} (${c.industry}, ${c.location}):
  - Solution: ${c.solutionProvided}
  - Verified Impact: ${c.verifiedResults}`).join('\n')}

[ADMISSIONS — JHANKAR BEAT DANCE COMPANY (JBDC) SECTOR 67, GURUGRAM]:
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

/**
 * Intelligent Real-Time Website Knowledge Retriever
 * Scans user query against all 5 pages, services, products, costume categories, admissions, and founder details
 */
export function getKnowledgeBaseResponse(query: string): string {
  const q = query.toLowerCase();
  const b = WEBSITE_KNOWLEDGE_BASE.business;
  const cases = WEBSITE_KNOWLEDGE_BASE.clientProfilesAndCaseStudies;

  // 1. Admissions / Dance Classes / Wedding Choreography / Costumes
  if (
    q.includes('admission') ||
    q.includes('class') ||
    q.includes('batch') ||
    q.includes('costume') ||
    q.includes('sangeet') ||
    q.includes('wedding') ||
    q.includes('jhankar') ||
    q.includes('dance') ||
    q.includes('jbdc') ||
    q.includes('एडमिशन') ||
    q.includes('डांस')
  ) {
    const jbdc = cases[0];
    return `### 💃 Admissions, Dance Batches & Event Costumes — ${jbdc.clientName} (Sector 67, Gurugram):

हम **Jhankar Beat Dance Company (JBDC)** और क्रिएटिव स्टूडियो में 24/7 एडमिशन व कॉस्ट्यूम बुकिंग की सुविधा देते हैं:
- 🎓 **Dance Academy Admissions**: बच्चों (4+ वर्ष), युवाओं और प्रोफेशनल्स के लिए Weekday व Weekend बैच उपलब्ध हैं (Bollywood, Hip-Hop, Semi-Classical, Contemporary, Salsa & Zumba Fitness)।
- 💍 **Wedding & Sangeet Choreography**: ब्राइडल एंट्री, फैमिली संगीत और कॉर्पोरेट इवेंट्स की कस्टम कोरियोग्राफी।
- 👗 **Event & Stage Costume Categories**: Bollywood & Sangeet Troupe, Classical/Folk, Hip-Hop Streetwear, Kids Annual Day, और Corporate Gala कॉस्ट्यूम्स (**Inquire Now / Get Quote**)।
- 🏆 **ट्रैक रिकॉर्ड**: ${jbdc.verifiedResults}

एडमिशन या कॉस्ट्यूम कोटेशन के लिए नीचे अपना नाम और व्हाट्सएप नंबर दर्ज करें—सिस्टम तुरंत आपको **'Thank You' WhatsApp Confirmation** और **गुरविंदर सिंह बर्मी जी** को आपकी रिक्वायरमेंट भेज देगा!
[ESCALATE_TO_FOUNDER: Dance Academy Admission / Wedding Choreography / Costume Inquiry]`;
  }

  // 2. 15-Minute Instant Website Builder / 1000 Words / Photo Upload
  if (
    q.includes('builder') ||
    q.includes('website') ||
    q.includes('15') ||
    q.includes('1000') ||
    q.includes('photo') ||
    q.includes('upload') ||
    q.includes('credit') ||
    q.includes('बिल्डर') ||
    q.includes('वेबसाइट')
  ) {
    return `### 🚀 15-Minute Instant Single-Page Website Builder (Page 4):

हमारी वेबसाइट का **Instant Website Builder** बिज़नेस ओनर्स के लिए पूरी तरह ऑटोमेटेड है:
- ⏱️ **टर्नअराउंड समय**: मात्र **15 मिनट** में आपकी लाइव रेडी-टू-होस्ट वेबसाइट तैयार।
- 🎁 **100 Free Signup Credits**: हर नए क्लाइंट को पहले महीने (30 दिन) के लिए 100 फ्री क्रेडिट्स मिलते हैं।
- 📝 **1000 Words Dedicated Space**: 'About Your Business' के लिए 1000 शब्दों का बड़ा टेक्स्ट स्पेस।
- 📸 **लोकल डिवाइस फोटो व लोगो अपलोड**: अपने फोन या लैपटॉप की गैलरी से सीधे फाइल्स अपलोड करने की सुविधा।
- 🎯 **ऑटोमेटिक Local SEO व AI/LLM Schema**: Sector 67, Gurugram व आपके शहर के कीवर्ड्स और LocalBusiness JSON-LD अपने आप इंजेक्ट हो जाते हैं।

अपना कस्टम कोटेशन या वेबसाइट तुरंत शुरू करने के लिए नीचे अपनी डिटेल्स शेयर करें!
[ESCALATE_TO_FOUNDER: 15-Minute Instant Website Builder & Free 100 Credits Activation]`;
  }

  // 3. Location, Office & Sector 67 Gurugram
  if (
    q.includes('location') ||
    q.includes('sector 67') ||
    q.includes('gurugram') ||
    q.includes('gurgaon') ||
    q.includes('address') ||
    q.includes('office') ||
    q.includes('ऑफिस') ||
    q.includes('कहाँ') ||
    q.includes('पता')
  ) {
    return `### 📍 JB Digital Marketing हेडक्वार्टर व लोकेशन विवरण (Page 5):

- **ऑफिस एड्रेस**: ${b.location}
- **मुख्य लैंडमार्क**: ${b.landmark} (गोल्फ कोर्स एक्सटेंशन रोड व सोहना रोड कॉरिडोर के पास)।
- **पिन कोड**: ${b.pinCode} (Geo-Coordinates: 28.3846, 77.0658)
- **कार्यक्षेत्र (Scope)**: सेक्टर 67, गुरुग्राम, दिल्ली NCR सहित **Pan India व Global Clients**।
- **हेल्पलाइन / व्हाट्सएप (24/7)**: **${b.phone}**

[ESCALATE_TO_FOUNDER: सेक्टर 67, गुरुग्राम ऑफिस कंसल्टेशन व मीटिंग शेड्यूलिंग]`;
  }

  // 4. Services, Products, Quote, Inquiry, Talk to Founder
  if (
    q.includes('service') ||
    q.includes('product') ||
    q.includes('seo') ||
    q.includes('qr') ||
    q.includes('canva') ||
    q.includes('quote') ||
    q.includes('inquire') ||
    q.includes('gurvinder') ||
    q.includes('talk') ||
    q.includes('call') ||
    q.includes('कोटेशन') ||
    q.includes('बात')
  ) {
    return `### 🤝 सर्विसेज, प्रोडक्ट्स और कस्टम कोटेशन (Inquire Now / Get Quote):

JB Digital Marketing (Sector 67, Gurugram) पर हमारी मुख्य सेवाएं और प्रोडक्ट्स:
1. 🌐 **Web Optimization & 15-Min Website Builder**: हाई-स्पीड HTML5 व Blogger पोर्टल्स।
2. 📍 **Local SEO & Google Maps 3-Pack**: गुरुग्राम व Pan-India जियो-टैगिंग और Schema.org रैंकिंग।
3. 📱 **Smart Digital Profile & QR Hub**: स्कैनेबल डिजिटल विजिटिंग कार्ड्स (vCard)।
4. 🎨 **Canva Pro Flyers, 4K GenAI Visuals & Event Costumes**: क्रिएटिव डिजाइन और स्टेज/वेडिंग कॉस्ट्यूम्स।

नीचे अपना नाम और व्हाट्सएप नंबर दर्ज करें ताकि हम तुरंत आपको **'Thank You' Confirmation** और कस्टम कोटेशन भेज सकें!
[ESCALATE_TO_FOUNDER: कस्टम सर्विस / प्रोडक्ट कोटेशन (Get Quote) के लिए संपर्क]`;
  }

  // 5. Default Comprehensive 24/7 Human-Like Guidance
  return `### नमस्ते! मैं आपका 24/7 JB AI Growth & Admissions Assistant हूँ।
मैंने हमारी पूरी वेबसाइट के **सभी 5 पेजेस, सर्विसेज, प्रोडक्ट्स, कॉस्ट्यूम कैटेगरीज और डांस एकेडमी एडमिशन** की जानकारी स्कैन कर रखी है।

मैं आपकी किस प्रकार सहायता कर सकता हूँ?
1. 🚀 **Services & Local SEO**: 15-Minute Website Builder, Google Maps 3-Pack SEO, Smart QR Hub & CRM
2. 🎨 **Products & Costume Categories**: Canva Pro Flyers, 4K GenAI Mockups, Bollywood & Wedding Sangeet Costumes
3. 💃 **Dance Academy Admissions**: Jhankar Beat Dance Company (Sector 67, Gurugram) Kids/Adults Batches & Wedding Choreography
4. 📲 **Instant Dual WhatsApp Quote**: अपना नाम और नंबर शेयर करें और तुरंत WhatsApp पर कन्फर्मेशन पाएं!

[ESCALATE_TO_FOUNDER: 24/7 AI Assistant Consultation — Services, Products or Admissions]`;
}

