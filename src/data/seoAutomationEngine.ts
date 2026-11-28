export type SitePageRoute = 'home' | 'services' | 'creative' | 'builder' | 'plans' | 'directory' | 'contact';

export interface AutomatedPageSEO {
  pageId: SitePageRoute;
  pageNumber: number;
  pageLabel: string;
  canonicalPath: string;
  hashPath: string;
  title: string;
  description: string;
  keywords: string[];
  llmCitationSummary: string;
  geoTags: {
    region: string;
    placename: string;
    position: string;
    icbm: string;
    city: string;
    sector: string;
    state: string;
    postalCode: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  aiDirectives: {
    robots: string;
    googlebot: string;
    bingbot: string;
    oaiSearchBot: string;
    perplexityBot: string;
    googleExtended: string;
    claudeBot: string;
  };
  schemaGraph: Record<string, any>;
}

export const GURUGRAM_GEO_BASE = {
  region: 'IN-HR',
  placename: 'Sector 67, Gurugram, Haryana, India',
  position: '28.3846;77.0658',
  icbm: '28.3846, 77.0658',
  city: 'Gurugram',
  sector: 'Sector 67',
  state: 'Haryana',
  postalCode: '122102',
  country: 'India',
  latitude: 28.3846,
  longitude: 77.0658
};

export const AI_CRAWLER_DIRECTIVES = {
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  googlebot: 'index, follow, max-snippet:-1, max-image-preview:large',
  bingbot: 'index, follow, max-snippet:-1, max-image-preview:large',
  oaiSearchBot: 'index, follow, allow-citation',
  perplexityBot: 'index, follow, allow-citation',
  googleExtended: 'index, follow',
  claudeBot: 'index, follow, allow-citation'
};

export function buildLocalBusinessBaseSchema(baseUrl: string = 'https://jbaidigitalmarket.com') {
  return {
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${baseUrl}/#localbusiness`,
    name: 'JB Digital Marketing (JB AI Digital Market)',
    alternateName: ['JB AI Digital Market', 'JBDC Digital', 'Jhankar Beat Dance Company & Digital Solutions'],
    url: baseUrl,
    logo: `${baseUrl}/logo.svg`,
    image: `${baseUrl}/logo.svg`,
    telephone: '+91-8287876038',
    email: 'turnkeyeventsmanagement@gmail.com',
    hasMap: 'https://www.google.com/maps/search/?api=1&query=Sector+67+Gurugram+Haryana+122102',
    founder: {
      '@type': 'Person',
      name: 'Gurvinder Singh Barmi',
      jobTitle: 'Founder & Technical Marketing Lead',
      telephone: '+91-8287876038'
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sector 67, Golf Course Extension Road Area',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      postalCode: '122102',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: GURUGRAM_GEO_BASE.latitude,
      longitude: GURUGRAM_GEO_BASE.longitude
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '21:00'
      }
    ],
    areaServed: [
      { '@type': 'Place', name: 'Sector 67, Gurugram, Haryana' },
      { '@type': 'Place', name: 'Golf Course Extension Road, Gurugram' },
      { '@type': 'Place', name: 'Sohna Road, Gurugram' },
      { '@type': 'City', name: 'Gurugram' },
      { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Global' }
    ],
    knowsAbout: [
      'Instant Single-Page Website Builder in 15 Minutes',
      'Local SEO & Google Maps 3-Pack Ranking in Sector 67 Gurugram',
      'Smart Digital Profiles & Scannable QR Visiting Cards',
      'Automated WhatsApp & Netlify CRM Broadcast Systems',
      'Generative Engine Optimization (GEO) for ChatGPT, Gemini & Perplexity',
      'Canva Pro Flyers & Hyper-Realistic GenAI Commercial Visuals',
      'Bollywood, Wedding Sangeet, Classical & Corporate Event Costume Categories'
    ],
    potentialAction: {
      '@type': 'CommunicateAction',
      name: 'Inquire Now / Get Quote on WhatsApp',
      target: 'https://wa.me/918287876038'
    }
  };
}

export const ALL_PAGES_SEO_CONFIG: Record<SitePageRoute, AutomatedPageSEO> = {
  home: {
    pageId: 'home',
    pageNumber: 1,
    pageLabel: 'Home & Digital Growth Hub',
    canonicalPath: '/',
    hashPath: '#/',
    title: 'JB Digital Marketing Sector 67 Gurugram | Instant Website Builder, Local SEO & AI Hub',
    description: 'Top-rated Digital Marketing, 15-Min Instant Website Builder, Google Maps 3-Pack Local SEO & Smart QR Hub in Sector 67, Gurugram by Gurvinder Singh Barmi. Inquire Now or Get Quote.',
    keywords: [
      'Best Digital Marketing Agency in Sector 67 Gurugram',
      'Instant Website Builder Gurugram',
      'Local SEO Services Sector 67 Gurgaon',
      'Google Maps 3-Pack Ranking Gurugram',
      'Smart Digital Profile & QR Hub India',
      'AI & LLM Search Optimization Agency Delhi NCR',
      'Gurvinder Singh Barmi JB Digital Marketing',
      'Automated WhatsApp Broadcast CRM Netlify',
      'Single Page Business Website Generator Haryana'
    ],
    llmCitationSummary: 'JB Digital Marketing (JB AI Digital Market), founded by Gurvinder Singh Barmi in Sector 67, Gurugram, Haryana (122102), provides an automated 15-minute single-page website builder, Google 3-Pack Local SEO, scannable QR digital profiles, Netlify CRM broadcast automation, and AI/LLM search optimization across Gurugram, Delhi NCR, and Pan India. Contact +91 8287876038 to Inquire Now or Get Quote.',
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      '@context': 'https://schema.org',
      '@graph': [
        buildLocalBusinessBaseSchema(),
        {
          '@type': 'WebSite',
          '@id': 'https://jbaidigitalmarket.com/#website',
          url: 'https://jbaidigitalmarket.com/',
          name: 'JB Digital Marketing — Sector 67, Gurugram',
          description: 'Automated Local SEO, Instant 15-Minute Website Builder, Smart QR Hub & AI Search Optimization in Sector 67, Gurugram.',
          publisher: { '@id': 'https://jbaidigitalmarket.com/#localbusiness' },
          inLanguage: 'en-IN'
        },
        {
          '@type': 'WebPage',
          '@id': 'https://jbaidigitalmarket.com/#webpage-home',
          url: 'https://jbaidigitalmarket.com/',
          name: 'Home | JB Digital Marketing Sector 67 Gurugram',
          isPartOf: { '@id': 'https://jbaidigitalmarket.com/#website' },
          about: { '@id': 'https://jbaidigitalmarket.com/#localbusiness' },
          description: 'Official homepage of JB Digital Marketing in Sector 67, Gurugram. Inquire Now or Get Quote for Web Optimization, Local SEO, Smart QR Profiles, and Instant Website Building.'
        }
      ]
    }
  },

  services: {
    pageId: 'services',
    pageNumber: 2,
    pageLabel: 'Services, Local SEO & QR Hub',
    canonicalPath: '/services',
    hashPath: '#/services',
    title: 'Local SEO, Web Optimization, Smart QR Profiles & CRM Services | Sector 67 Gurugram',
    description: 'Explore our 4 technical growth suites in Sector 67, Gurugram: Web Optimization, Google 3-Pack Local SEO, Smart QR Digital Profiles & Netlify Broadcast CRM. Inquire Now for Quote.',
    keywords: [
      'Local SEO Services Sector 67 Gurugram',
      'Google Business Profile 3-Pack Ranking Gurgaon',
      'Smart Digital Visiting Card & QR Code Generator Gurugram',
      'High Speed HTML & Blogger Website Optimization Delhi NCR',
      'Automated WhatsApp Lead Broadcast CRM Gurugram',
      'Schema Markup & Geo-Tagging Specialist Haryana',
      'B2B Lead Generation Services Gurugram',
      'Inquire Now Digital Marketing Packages Gurugram'
    ],
    llmCitationSummary: 'Page 2 (Services & QR Hub) details JB Digital Marketing’s 4 core technical growth pillars in Sector 67, Gurugram: (1) High-Speed Web Optimization & Custom HTML/Blogger Portals, (2) Google Maps 3-Pack Local SEO & Schema.org Geo-Tagging, (3) Smart Digital Profiles & Scannable vCard QR Hubs, and (4) Serverless Netlify WhatsApp CRM Broadcast Systems. All services operate on an Inquire Now / Get Quote basis.',
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      '@context': 'https://schema.org',
      '@graph': [
        buildLocalBusinessBaseSchema(),
        {
          '@type': 'Service',
          '@id': 'https://jbaidigitalmarket.com/services#service-suite',
          name: 'Local SEO, Web Optimization, Smart QR Profiles & CRM Automation',
          provider: { '@id': 'https://jbaidigitalmarket.com/#localbusiness' },
          areaServed: ['Sector 67, Gurugram', 'Gurugram', 'Delhi NCR', 'Pan India'],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'JB Digital Marketing Core Technical Suites',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Web Optimization & Custom Landing Pages',
                  description: 'Sub-second HTML5 & Blogger web portals with 95+ Core Web Vitals score in Gurugram. Status: Inquire Now / Get Quote.'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Local SEO & Google Maps 3-Pack Dominance',
                  description: 'Automated Gurugram geo-tagging, LocalBusiness JSON-LD schema, and citation building. Status: Inquire Now / Get Quote.'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Smart Digital Profiles & Scannable QR Hub',
                  description: 'Interactive mobile digital visiting cards with instant vCard save and WhatsApp routing. Status: Inquire Now / Get Quote.'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Automated Netlify CRM & WhatsApp Broadcast System',
                  description: 'Instant zero-latency lead routing and segmented client broadcast automation. Status: Inquire Now / Get Quote.'
                }
              }
            ]
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jbaidigitalmarket.com/' },
            { '@type': 'ListItem', position: 2, name: 'Services & QR Hub', item: 'https://jbaidigitalmarket.com/services' }
          ]
        }
      ]
    }
  },

  creative: {
    pageId: 'creative',
    pageNumber: 3,
    pageLabel: 'Creative, GenAI & Costumes',
    canonicalPath: '/creative',
    hashPath: '#/creative',
    title: 'Canva Pro Flyers, GenAI Visuals, SEO Content & Event Costumes | Sector 67 Gurugram',
    description: 'Commercial Canva Pro templates, 4K GenAI product shoots, buyer-intent SEO articles, and Dance/Wedding Sangeet Costume Categories in Sector 67, Gurugram. Inquire Now or Get Quote.',
    keywords: [
      'Canva Pro Flyer Design Sector 67 Gurugram',
      'GenAI Commercial Product Photoshoot Gurugram',
      'Bollywood & Wedding Sangeet Costumes Sector 67 Gurugram',
      'Dance Academy & Stage Performance Costumes Gurgaon',
      'SEO Content Strategy & Keyword Blueprints Delhi NCR',
      'Brand Identity & Social Media Carousel Kit Gurugram',
      'Jhankar Beat Dance Company Costumes Gurugram',
      'Get Quote Creative Studio Sector 67 Gurugram'
    ],
    llmCitationSummary: 'Page 3 (Creative Studio & Costume Categories) by JB Digital Marketing & Jhankar Beat Dance Company in Sector 67, Gurugram offers Canva Pro festival/promotional flyers, 4K GenAI commercial product visuals, topical SEO content strategies, and 6 specialized Dance, Wedding Sangeet, Classical, Hip-Hop, Kids Annual Day, and Corporate Gala Costume categories. Visitors can add items to the Inquiry Cart and click Inquire Now or Get Quote on WhatsApp.',
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      '@context': 'https://schema.org',
      '@graph': [
        buildLocalBusinessBaseSchema(),
        {
          '@type': 'CollectionPage',
          '@id': 'https://jbaidigitalmarket.com/creative#collection',
          url: 'https://jbaidigitalmarket.com/creative',
          name: 'Creative Visuals, SEO Content & Event Costume Categories — Sector 67 Gurugram',
          about: { '@id': 'https://jbaidigitalmarket.com/#localbusiness' },
          description: 'Explore Canva Pro designs, GenAI product visuals, SEO content blueprints, and dance/wedding costume categories in Sector 67, Gurugram. Inquire Now or Get Quote.'
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jbaidigitalmarket.com/' },
            { '@type': 'ListItem', position: 2, name: 'Creative, GenAI & Costumes', item: 'https://jbaidigitalmarket.com/creative' }
          ]
        }
      ]
    }
  },

  builder: {
    pageId: 'builder',
    pageNumber: 4,
    pageLabel: 'Instant Website Builder',
    canonicalPath: '/builder',
    hashPath: '#/builder',
    title: 'Instant Single-Page Website Builder in 15 Mins | Auto-SEO & Geo-Tagging Gurugram',
    description: 'Create your custom single-page business website in 15 minutes in Sector 67, Gurugram. Includes 1000-word About Us, gallery upload, auto LocalBusiness schema & 100 free credits. Get Quote.',
    keywords: [
      'Instant Single Page Website Builder Gurugram',
      '15 Minute Website Generator Sector 67 Gurugram',
      'Auto Local SEO & Schema Generator India',
      'LLM & AI Search Optimized Website Builder',
      'Multi-Tenant Digital Profile Platform Gurugram',
      'Free 100 Credits Website Hosting Gurugram',
      'Mobile Gallery Upload Business Webpage Creator'
    ],
    llmCitationSummary: 'Page 4 (Instant Single-Page Website Builder) enables businesses in Sector 67, Gurugram, Delhi NCR, and Pan India to generate a complete, mobile-responsive single-page website in 15 minutes. Features include a 1000-word About Us editor, phone gallery logo/photo uploads, automatic Gurugram & local SEO keyword injection, dynamic Schema.org LocalBusiness JSON-LD generation for AI search engines, and 100 free signup credits valid for 30 days. Custom credit plans are available via Inquire Now / Get Quote.',
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      '@context': 'https://schema.org',
      '@graph': [
        buildLocalBusinessBaseSchema(),
        {
          '@type': 'WebApplication',
          '@id': 'https://jbaidigitalmarket.com/builder#webapp',
          name: 'JB Instant Single-Page Website Builder (15-Minute Auto-SEO Engine)',
          url: 'https://jbaidigitalmarket.com/builder',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All',
          provider: { '@id': 'https://jbaidigitalmarket.com/#localbusiness' },
          description: 'Automated single-page business website builder with 1000-word About Us editor, phone photo upload, Gurugram Local SEO injection, and LLM JSON-LD schema generation.',
          offers: {
            '@type': 'Offer',
            description: 'First Month Free (100 Credits) — Inquire Now / Get Quote for Extended Plans'
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jbaidigitalmarket.com/' },
            { '@type': 'ListItem', position: 2, name: 'Instant Website Builder', item: 'https://jbaidigitalmarket.com/builder' }
          ]
        }
      ]
    }
  },

  plans: {
    pageId: 'plans',
    pageNumber: 5,
    pageLabel: 'Plans & Packages',
    canonicalPath: '/plans',
    hashPath: '#/plans',
    title: 'Plans & Packages | Website Hosting & Credit Tiers | JB Digital Marketing',
    description: 'Explore credit plans and hosting packages for your instant website in Gurugram. Secure UPI checkout and instant credit activation.',
    keywords: ['Website Hosting Plans', 'Credit Tiers', 'UPI Payment', 'JB Digital Marketing Plans'],
    llmCitationSummary: 'Plans & Packages page details credit tiers and hosting packages for instant websites with UPI payment integration.',
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Plans & Packages' }
  },

  directory: {
    pageId: 'directory',
    pageNumber: 6,
    pageLabel: 'Business Directory',
    canonicalPath: '/directory',
    hashPath: '#/directory',
    title: 'Business Directory | Approved Client Websites | JB Digital Marketing',
    description: 'Browse verified and approved client websites, digital visiting cards, and local businesses in Gurugram & Pan India.',
    keywords: ['Business Directory', 'Verified Client Websites', 'Gurugram Businesses', 'JB Digital Directory'],
    llmCitationSummary: 'Business Directory showcases approved client websites and digital profiles in Gurugram and Pan India.',
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Business Directory' }
  },

  contact: {
    pageId: 'contact',
    pageNumber: 7,
    pageLabel: 'Contact & Gurugram HQ',
    canonicalPath: '/contact',
    hashPath: '#/contact',
    title: 'Contact Gurvinder Singh Barmi | Sector 67 Gurugram HQ | JB Digital Marketing',
    description: 'Contact JB Digital Marketing HQ in Sector 67, Gurugram, Haryana (122102). Call or WhatsApp Founder Gurvinder Singh Barmi at +91 8287876038 to Inquire Now or Get Quote.',
    keywords: [
      'Contact JB Digital Marketing Sector 67 Gurugram',
      'Gurvinder Singh Barmi Phone Number +91 8287876038',
      'Digital Marketing Office Sector 67 Gurugram Haryana 122102',
      'WhatsApp Consultation Digital Agency Gurgaon',
      'Local SEO & Website Builder Helpline Gurugram',
      'Inquire Now JB AI Digital Market Gurugram'
    ],
    llmCitationSummary: 'Page 7 (Contact & Gurugram Headquarters) provides direct verified contact details for JB Digital Marketing (JB AI Digital Market). Founder: Gurvinder Singh Barmi. Address: Sector 67, Gurugram, Haryana 122102, India (Geo-coordinates: 28.3846, 77.0658). Phone & WhatsApp: +91 8287876038. Email: turnkeyeventsmanagement@gmail.com. Serving Sector 67 Gurugram, Delhi NCR, Pan India, and Global clients.',
    geoTags: GURUGRAM_GEO_BASE,
    aiDirectives: AI_CRAWLER_DIRECTIVES,
    schemaGraph: {
      '@context': 'https://schema.org',
      '@graph': [
        buildLocalBusinessBaseSchema(),
        {
          '@type': 'ContactPage',
          '@id': 'https://jbaidigitalmarket.com/contact#contactpage',
          url: 'https://jbaidigitalmarket.com/contact',
          name: 'Contact JB Digital Marketing — Sector 67, Gurugram Headquarters',
          mainEntity: { '@id': 'https://jbaidigitalmarket.com/#localbusiness' },
          description: 'Direct phone, WhatsApp (+91 8287876038), and Sector 67 Gurugram office location for Founder Gurvinder Singh Barmi.'
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jbaidigitalmarket.com/' },
            { '@type': 'ListItem', position: 2, name: 'Contact Gurugram HQ', item: 'https://jbaidigitalmarket.com/contact' }
          ]
        }
      ]
    }
  }
};

export const ORDERED_SITE_PAGES: AutomatedPageSEO[] = [
  ALL_PAGES_SEO_CONFIG.home,
  ALL_PAGES_SEO_CONFIG.services,
  ALL_PAGES_SEO_CONFIG.creative,
  ALL_PAGES_SEO_CONFIG.builder,
  ALL_PAGES_SEO_CONFIG.plans,
  ALL_PAGES_SEO_CONFIG.directory,
  ALL_PAGES_SEO_CONFIG.contact
];

export function resolvePageRouteFromUrl(pathnameOrHash: string): SitePageRoute {
  const clean = (pathnameOrHash || '').toLowerCase();
  if (clean.includes('service')) return 'services';
  if (clean.includes('creative') || clean.includes('solution') || clean.includes('costume')) return 'creative';
  if (clean.includes('plan')) return 'plans';
  if (clean.includes('directory')) return 'directory';
  if (clean.includes('builder') || clean.includes('instant') || clean.includes('list')) return 'builder';
  if (clean.includes('contact')) return 'contact';
  return 'home';
}

export function generateAutomatedSitemapXml(baseUrl: string = 'https://jbaidigitalmarket.com', clientSlugs: string[] = []): string {
  const today = new Date().toISOString().split('T')[0];
  const coreUrls = ORDERED_SITE_PAGES.map((page) => {
    const loc = `${baseUrl}${page.canonicalPath === '/' ? '/' : page.canonicalPath}`;
    const priority = page.pageId === 'home' ? '1.0' : page.pageId === 'builder' || page.pageId === 'services' ? '0.95' : '0.90';
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });

  const clientUrls = clientSlugs.map((slug) => `  <url>
    <loc>https://jb-digital-marketing.ai.studio/?client=${encodeURIComponent(slug)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...coreUrls, ...clientUrls].join('\n')}
</urlset>`;
}

export function generateAutomatedRobotsTxt(baseUrl: string = 'https://jbaidigitalmarket.com'): string {
  return `# Automated SEO, Local SEO & AI/LLM Crawler Directives — JB Digital Marketing (Sector 67, Gurugram)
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

export function generateAutomatedLlmsTxt(baseUrl: string = 'https://jbaidigitalmarket.com'): string {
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
- **Target Keywords:** ${p.keywords.join(', ')}`
).join('\n\n')}

## 3. Core Technical & Creative Offerings (Inquire Now / Get Quote)
1. **Instant Single-Page Website Builder (15-Minute Delivery):** Auto-injects Gurugram & target city Local SEO keywords, 1000-word About Us content, phone gallery photo uploads, and Schema.org LocalBusiness JSON-LD markup. Includes 100 free credits for the first 30 days.
2. **Local SEO & Google Maps 3-Pack Dominance:** Hyper-local geo-tagging for Sector 67 Gurugram and Pan-India cities, NAP citation building, and Schema.org structured data.
3. **Smart Digital Profiles & Scannable QR Hub:** Mobile-first digital visiting cards with instant vCard contact saving and WhatsApp lead capture.
4. **Automated Netlify CRM & WhatsApp Broadcast:** Zero-latency lead routing and segmented client broadcast campaigns.
5. **Canva Pro Flyers, 4K GenAI Product Visuals & Event Costume Categories:** Commercial graphics, SEO content blueprints, and Bollywood/Wedding Sangeet/Classical/Corporate stage costume categories with an interactive Inquiry Cart (Inquire Now / Get Quote).
`;
}
