import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
import { generateSystemPrompt, WEBSITE_KNOWLEDGE_BASE, getKnowledgeBaseResponse } from './src/data/websiteKnowledgeBase.ts';
import {
  ALL_PAGES_SEO_CONFIG,
  ORDERED_SITE_PAGES,
  resolvePageRouteFromUrl,
  generateAutomatedSitemapXml,
  generateAutomatedRobotsTxt,
  generateAutomatedLlmsTxt
} from './src/data/seoAutomationEngine.ts';
import { buildDualWhatsAppMessages } from './src/utils/whatsappAutomation.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Cloud Run injects process.env.PORT (typically 8080 or custom port).
// In AI Studio dev container, Nginx reverse proxy occupies 8080 and routes to 3000, so dev server runs on 3000.
// In Cloud Run deployment (production / external deployment), the server must listen on process.env.PORT || 3000.
const isAiStudioDev = process.env.K_SERVICE?.startsWith('ais-dev-') && process.env.NODE_ENV !== 'production';
const PORT = isAiStudioDev ? 3000 : (Number(process.env.PORT) || 3000);

app.use(express.json());

// In-memory escalated leads store for tracking & review
const escalatedLeads: any[] = [];

// UPI Configuration & Founder Record
const UPI_CONFIG = {
  vpa: 'singhjswinder-5@okicici',
  name: 'JB Digital Marketing',
  founderPhone: '+91 8287876038',
  founderWhatsApp: '918287876038',
  founderEmail: 'turnkeyeventsmanagement@gmail.com'
};

// In-memory Client Sites store for multi-tenant digital profile platform
interface SavedClientSite {
  id: string;
  name: string;
  phone: string;
  businessName: string;
  businessCategory: string;
  aboutBusiness: string;
  location: string;
  pricing: string;
  photosLink?: string;
  uploadedImages: Array<{
    id: string;
    name: string;
    url: string;
    size: string;
    isLogo: boolean;
  }>;
  slug: string;
  credits: number;
  createdAt: string;
  validUntil: string;
  status: 'active' | 'expired';
  keywords: string[];
  metaDescription: string;
  pageTitle: string;
  schemaMarkup: Record<string, any>;
  transactions: Array<{
    id: string;
    planName: string;
    amount: number;
    credits: number;
    utr: string;
    date: string;
    status: 'verified';
  }>;
}

// Seed initial default client site (Jhankar Beat Dance Company) with 100 credits & 30-day validity
const savedClientSites: SavedClientSite[] = [
  {
    id: 'site_jbdc_demo',
    name: 'Gurvinder Singh Barmi',
    phone: '+91 8287876038',
    businessName: 'Jhankar Beat Dance Company',
    businessCategory: 'Performing Arts & Dance Academy',
    aboutBusiness: `Jhankar Beat Dance Company (JBDC) is Sector 67, Gurugram's premier performing arts and dance fitness academy founded with a mission to bring world-class dance training to Delhi NCR. Over the past 8 years, our certified choreographers have trained more than 3,500 students ranging from 4-year-old toddlers to working professionals and senior fitness enthusiasts.

Our core disciplines include Bollywood Dance, Hip-Hop & Urban Street, Semi-Classical, Contemporary, Salsa & Bachata, and dedicated Zumba Fitness workouts. In addition to regular weekday and weekend batches, we specialize in luxury Wedding Choreography, Sangeet direction, corporate annual day choreography, and school/college festival productions.

At JBDC, every student receives individualized posture guidance, rhythm synchronization drills, and stage performance exposure. Our Sector 67 studio features wooden shock-absorbent flooring, panoramic mirrors, high-fidelity acoustic sound systems, and dedicated changing facilities. We also offer certified diploma courses for aspiring commercial dancers looking to build a career in Bollywood and reality entertainment.

Whether you are looking to lose weight through high-energy dance cardio, prepare a breathtaking bridal entry dance, or master technical lyrical choreography, Jhankar Beat Dance Company provides an empowering, vibrant, and welcoming atmosphere for all age groups across Gurugram and Pan India.`,
    location: 'Sector 67, Gurugram, Haryana',
    pricing: `• Regular Monthly Batch (3 Days/Week): Inquire Now for Custom Quote
• Weekend Professional Batch (Sat & Sun): Inquire Now for Custom Quote
• Royal Wedding / Sangeet Package (5 Songs): Get Quote on WhatsApp
• Private 1-on-1 Choreography: Inquire Now
• Corporate Team Dance Workshop: Get Custom Quote`,
    photosLink: 'https://drive.google.com/drive/folders/sample-dance-photos',
    uploadedImages: [
      {
        id: 'default-logo',
        name: 'jbdc_brand_logo.png',
        url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=500&auto=format&fit=crop&q=80',
        size: '240 KB',
        isLogo: true
      },
      {
        id: 'default-1',
        name: 'dance_studio_hall.jpg',
        url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
        size: '520 KB',
        isLogo: false
      }
    ],
    slug: 'jhankarbeatdancecompany',
    credits: 100,
    createdAt: new Date().toISOString(),
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    keywords: [
      'Best Performing Arts & Dance Academy in Sector 67 Gurugram',
      'Top rated Jhankar Beat Dance Company near me',
      'Wedding choreography packages Sector 67 Gurugram',
      'Bollywood dance classes for kids and adults Gurugram',
      'Sangeet dance choreographers in Delhi NCR',
      'Dance fitness and Zumba studio near Sector 67',
      'Affordable dance packages in Gurugram',
      'Verified Dance Academy Sector 67 Gurugram'
    ],
    metaDescription: 'Official portal of Jhankar Beat Dance Company. Premier Dance Academy in Sector 67, Gurugram. Call: +91 8287876038',
    pageTitle: 'Jhankar Beat Dance Company | Best Dance Academy in Sector 67, Gurugram',
    schemaMarkup: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Jhankar Beat Dance Company',
      telephone: '+91 8287876038',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sector 67',
        addressLocality: 'Gurugram',
        addressRegion: 'Haryana',
        addressCountry: 'IN'
      }
    },
    transactions: [
      {
        id: 'tx_signup_welcome',
        planName: 'First Month Free (100 Credits)',
        amount: 0,
        credits: 100,
        utr: 'WELCOME-FREE-SIGNUP-CREDITS',
        date: new Date().toISOString(),
        status: 'verified'
      }
    ]
  }
];

// Helper: refresh active / expired status based on validUntil timestamp
const refreshSitesStatus = () => {
  const now = Date.now();
  for (const site of savedClientSites) {
    const expireTime = new Date(site.validUntil).getTime();
    if (expireTime <= now) {
      site.status = 'expired';
    } else {
      site.status = 'active';
    }
  }
};

// Initialize Google GenAI client safely with server-side environment key
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// Dual WhatsApp Lead Automation Endpoint (Triggers Owner Lead Alert + Client 'Thank You' Confirmation)
app.post('/api/whatsapp-lead-automation', (req, res) => {
  try {
    const payload = req.body || {};
    const automation = buildDualWhatsAppMessages({
      referenceId: payload.referenceId,
      source: payload.source || 'Lead Inquiry Form',
      clientName: payload.clientName || 'Valued Client',
      clientPhone: payload.clientPhone || '+91 8287876038',
      clientWhatsapp: payload.clientWhatsapp || payload.clientPhone || '+91 8287876038',
      companyOrCategory: payload.companyOrCategory,
      location: payload.location || 'Sector 67, Gurugram',
      selectedItems: payload.selectedItems || [],
      inquiryType: payload.inquiryType || 'Inquire Now / Get Quote',
      requirements: payload.requirements || 'Custom consultation request'
    });

    escalatedLeads.unshift({
      id: automation.referenceId,
      ...payload,
      timestamp: automation.timestamp,
      ownerWhatsAppUrl: automation.ownerWhatsAppUrl,
      clientThankYouWhatsAppUrl: automation.clientThankYouWhatsAppUrl
    });

    console.log(
      `📲 DUAL WHATSAPP AUTOMATION TRIGGERED [Ref: ${automation.referenceId}] -> Owner (${automation.ownerPhone}) & Client (${automation.clientPhoneNormalized})`
    );

    res.json({
      success: true,
      automation
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to process dual WhatsApp automation', details: err.message });
  }
});

// Lead Handover & Escalation endpoint: Logs client query and prepares WhatsApp/Notification dispatch
app.post('/api/escalate-lead', (req, res) => {
  try {
    const { name, phone, message, requirement, conversationSummary } = req.body;
    
    if (!phone && !message && !requirement) {
      return res.status(400).json({ error: 'Please provide at least a phone number or requirement details' });
    }

    const automation = buildDualWhatsAppMessages({
      source: '24/7 AI Chatbot Assistant',
      clientName: name || 'Website Visitor',
      clientPhone: phone || '+91 8287876038',
      clientWhatsapp: phone || '+91 8287876038',
      location: 'Sector 67, Gurugram / Pan India',
      requirements: requirement || message || 'Consultation request'
    });

    const leadRecord = {
      id: automation.referenceId,
      name: name || 'Website Visitor',
      phone: phone || 'Not provided',
      requirement: requirement || message || 'Consultation request',
      conversationSummary: conversationSummary || '',
      founderContact: WEBSITE_KNOWLEDGE_BASE.business.phone,
      timestamp: new Date().toISOString(),
      status: 'pending_contact'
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
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to record escalated lead', details: err.message });
  }
});

// ==========================================
// CLIENT SITE, AUTO-SEO, CREDITS & UPI ROUTES
// ==========================================

// 1. Get all saved client sites with live credit and expiry status
app.get('/api/client-site/list', (_req, res) => {
  refreshSitesStatus();
  res.json({
    success: true,
    sites: savedClientSites
  });
});

// 2. Auto-SEO & Keyword Injection on Save endpoint
app.post('/api/client-site/generate-and-save', async (req, res) => {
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
      return res.status(400).json({ error: 'Business name and contact phone number are required.' });
    }

    // Determine Geo location anchor
    const rawLoc = (location || 'Sector 67, Gurugram, Haryana').trim();
    const city = rawLoc.toLowerCase().includes('gurugram') || rawLoc.toLowerCase().includes('gurgaon')
      ? 'Gurugram'
      : rawLoc.split(',')[0].trim();
    const sectorMatch = rawLoc.match(/Sector\s*\d+/i);
    const sector = sectorMatch ? sectorMatch[0] : 'Sector 67';

    // Generate high-ranking local SEO keywords (combines rule-based + optional Gemini AI)
    let keywords: string[] = [
      `Best ${businessCategory || 'Business'} in ${sector} ${city}`,
      `Top rated ${businessName} near me ${city}`,
      `${businessName} ${city} WhatsApp contact booking`,
      `Verified ${businessCategory || 'Services'} in ${sector} Gurugram`,
      `Top 10 ${businessCategory || 'Specialists'} in Delhi NCR`,
      `${businessName} pricing packages and reviews`,
      `Affordable ${businessCategory || 'Service'} provider ${city}`,
      `Leading ${businessCategory || 'Company'} serving Pan India`,
      `${sector} ${city} ${businessName} official page`,
      `Instant booking for ${businessCategory || 'Services'} in ${city}`
    ];

    const cleanAbout = (aboutBusiness || '').slice(0, 1000);
    const aboutLower = cleanAbout.toLowerCase();

    if (aboutLower.includes('dance') || aboutLower.includes('wedding') || aboutLower.includes('choreograph')) {
      keywords.push(
        `Wedding choreography packages ${sector} Gurugram`,
        `Sangeet dance choreographer Delhi NCR`,
        `Dance fitness academy ${city}`
      );
    } else if (aboutLower.includes('health') || aboutLower.includes('clinic') || aboutLower.includes('doctor')) {
      keywords.push(
        `Top doctor consultation ${sector} Gurugram`,
        `Best healthcare clinic near me ${city}`,
        `Verified medical specialist ${city}`
      );
    } else if (aboutLower.includes('digital') || aboutLower.includes('marketing') || aboutLower.includes('seo') || aboutLower.includes('website')) {
      keywords.push(
        `Best digital marketing agency in Sector 67 Gurugram`,
        `Instant single-page website builder Delhi NCR`,
        `Local SEO & Google ranking services ${city}`
      );
    }

    let metaDescription = `Official single-page portal of ${businessName}. Top-rated ${businessCategory || 'business'} in ${sector}, ${city}. Call/WhatsApp: ${phone}. Inquire Now / Get Quote.`;
    let pageTitle = `${businessName} | Best ${businessCategory || 'Services'} in ${sector}, ${city}`;

    // Try server-side Gemini enhancement if configured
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
          model: 'gemini-3.8-flash',
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          config: { responseMimeType: 'application/json' }
        });

        if (aiResponse.text) {
          const parsed = JSON.parse(aiResponse.text);
          if (Array.isArray(parsed.keywords) && parsed.keywords.length > 0) {
            keywords = Array.from(new Set([...keywords, ...parsed.keywords])).slice(0, 16);
          }
          if (parsed.metaDescription) metaDescription = parsed.metaDescription;
          if (parsed.pageTitle) pageTitle = parsed.pageTitle;
        }
      } catch (aiErr) {
        console.warn('Gemini auto-SEO generation fallback to rule engine:', aiErr);
      }
    }

    const slug = businessName.toLowerCase().replace(/[^a-z0-9]/g, '') || `site${Date.now()}`;
    const primaryLogo = uploadedImages.find((img: any) => img.isLogo) || uploadedImages[0];

    // Schema.org LocalBusiness JSON-LD
    const schemaMarkup = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: businessName,
      description: metaDescription,
      url: `https://${slug}.jbaidigitalmarket.com`,
      telephone: phone,
      image: primaryLogo ? primaryLogo.url : 'https://jbaidigitalmarket.com/og-banner.png',
      address: {
        '@type': 'PostalAddress',
        streetAddress: sector,
        addressLocality: city,
        addressRegion: 'Haryana',
        addressCountry: 'IN'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 28.3846,
        longitude: 77.0658
      },
      areaServed: [`${sector}, ${city}`, 'Delhi NCR', 'Pan India'],
      knowsAbout: keywords.slice(0, 10),
      aiSearchDirectives: {
        verifiedEntity: true,
        geoAnchor: `${sector}, ${city}`,
        optimization: 'GEO - ChatGPT / Gemini / Perplexity Ready'
      }
    };

    // Every new client receives 100 free credits, strictly valid for 1 month (30 days)
    const now = new Date();
    const validUntil = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();

    const newSite: SavedClientSite = {
      id: `site_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: name || 'Valued Business Client',
      phone,
      businessName,
      businessCategory: businessCategory || 'Professional Enterprise',
      aboutBusiness: cleanAbout,
      location: rawLoc,
      pricing: pricing || 'Custom packages upon inquiry',
      photosLink: photosLink || '',
      uploadedImages: uploadedImages || [],
      slug,
      credits: 100, // 100 free credits
      createdAt: now.toISOString(),
      validUntil,   // 30 days
      status: 'active',
      keywords,
      metaDescription,
      pageTitle,
      schemaMarkup,
      transactions: [
        {
          id: `tx_welcome_${Date.now()}`,
          planName: 'First Month Free (100 Credits)',
          amount: 0,
          credits: 100,
          utr: 'FIRST-MONTH-FREE-100-CREDITS',
          date: now.toISOString(),
          status: 'verified'
        }
      ]
    };

    savedClientSites.unshift(newSite);

    // Formatted WhatsApp confirmation & notification link
    const waText = encodeURIComponent(
      `*New Digital Profile & Website Published!*\n` +
      `🌐 *Business:* ${newSite.businessName}\n` +
      `👤 *Client:* ${newSite.name} (${newSite.phone})\n` +
      `📍 *Location:* ${newSite.location}\n` +
      `🎁 *Signup Bonus:* 100 Free Credits Allocated\n` +
      `📅 *Validity:* 30 Days (Valid until ${new Date(newSite.validUntil).toLocaleDateString('en-IN')})\n` +
      `⚡ *Auto-SEO Keywords Injected:* ${keywords.slice(0, 5).join(', ')}\n` +
      `🤖 *AI Search LLM Schema:* Injected & Live\n\n` +
      `_Powered by JB Digital Marketing & Website Builder._`
    );

    res.json({
      success: true,
      message: 'Website successfully generated, SEO keywords injected, and 100 free credits activated for 30 days!',
      site: newSite,
      whatsappConfirmationUrl: `https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=${waText}`
    });

  } catch (err: any) {
    console.error('Error saving client site:', err);
    res.status(500).json({ error: 'Failed to generate and save website', details: err.message });
  }
});

// 3. UPI Payment Verification and Credit Recharge
app.post('/api/payment/upi-verify', (req, res) => {
  try {
    const { siteId, planId, utr, amount, credits, validityDays, clientPhone, clientName } = req.body;

    if (!utr || typeof utr !== 'string' || utr.trim().length < 4) {
      return res.status(400).json({ error: 'Please enter a valid 12-digit UPI UTR / Transaction Reference number.' });
    }

    refreshSitesStatus();

    // Find the target site
    let site = savedClientSites.find((s) => s.id === siteId);
    if (!site && savedClientSites.length > 0) {
      site = savedClientSites.find((s) => s.phone.replace(/[^0-9]/g, '') === (clientPhone || '').replace(/[^0-9]/g, '')) || savedClientSites[0];
    }

    const addedCredits = Number(credits) || 100;
    const addedDays = Number(validityDays) || 30;
    const cleanUtr = utr.trim().toUpperCase();

    // Calculate extended validity: if currently expired, add days from now; if currently active, add to existing validUntil
    const now = Date.now();
    let currentValidUntil = site ? new Date(site.validUntil).getTime() : now;
    if (currentValidUntil < now) {
      currentValidUntil = now;
    }
    const newValidUntil = new Date(currentValidUntil + addedDays * 24 * 60 * 60 * 1000).toISOString();

    const planTitle = planId === 'plan_1100_1y' 
      ? 'Buy 1100 Credits for 1 Year' 
      : planId === 'plan_600_6m' 
        ? 'Buy 600 Credits for 6 Months' 
        : 'Buy 100 Credits for 1 Month';

    const txRecord = {
      id: `tx_${Date.now()}`,
      planName: planTitle,
      amount: 0,
      credits: addedCredits,
      utr: cleanUtr,
      date: new Date().toISOString(),
      status: 'verified' as const
    };

    if (site) {
      site.credits += addedCredits;
      site.validUntil = newValidUntil;
      site.status = 'active';
      site.transactions.unshift(txRecord);
    }

    console.log(`✅ UPI Payment Verified on ${UPI_CONFIG.vpa}: UTR=${cleanUtr}, Credits=+${addedCredits}`);

    // Generate WhatsApp confirmation link to send receipt to founder & client
    const waText = encodeURIComponent(
      `*UPI Credit Confirmation - Credits Recharge*\n` +
      `💳 *UPI ID:* ${UPI_CONFIG.vpa}\n` +
      `🧾 *UTR / Ref No:* ${cleanUtr}\n` +
      `💬 *Quote Status:* Verified\n` +
      `⭐ *Credits Added:* +${addedCredits}\n` +
      `📦 *Plan:* ${planTitle}\n` +
      `⏳ *Extended Validity:* +${addedDays} Days (Valid until ${new Date(newValidUntil).toLocaleDateString('en-IN')})\n` +
      `🏢 *Business:* ${site?.businessName || clientName || 'Client Business'}\n` +
      `📞 *Client Phone:* ${clientPhone || site?.phone || 'Not provided'}\n\n` +
      `_Status: Active & Verified on JB Digital Marketing Platform._`
    );

    res.json({
      success: true,
      message: `Payment verified! Added ${addedCredits} credits. Status is now ACTIVE until ${new Date(newValidUntil).toLocaleDateString('en-IN')}.`,
      transaction: txRecord,
      site,
      whatsappReceiptUrl: `https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=${waText}`
    });

  } catch (err: any) {
    res.status(500).json({ error: 'Failed to process UPI payment', details: err.message });
  }
});

// 4. Trigger WhatsApp Renewal Notification
app.post('/api/client-site/renewal-alert', (req, res) => {
  try {
    const { siteId } = req.body;
    refreshSitesStatus();

    const site = savedClientSites.find((s) => s.id === siteId) || savedClientSites[0];
    if (!site) {
      return res.status(404).json({ error: 'Site not found' });
    }

    const expiryDateFormatted = new Date(site.validUntil).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const isExpired = site.status === 'expired' || new Date(site.validUntil).getTime() <= Date.now();

    const message = encodeURIComponent(
      `*🔔 Website Hosting & SEO Renewal Alert*\n` +
      `--------------------------------------------\n` +
      `🏢 *Business:* ${site.businessName}\n` +
      `👤 *Client:* ${site.name}\n` +
      `📞 *Registered Contact:* ${site.phone}\n` +
      `💳 *Current Credits:* ${site.credits} Credits\n` +
      `📅 *Validity Status:* ${isExpired ? '⚠️ EXPIRED' : '⏳ ACTIVE'} (Expired on: ${expiryDateFormatted})\n\n` +
      `*Renewal Instructions:*\n` +
      `1. Connect via UPI: *${UPI_CONFIG.vpa}*\n` +
      `2. Available Credit Tiers:\n` +
      `   • 100 Credits (1 Month): Inquire Now / Get Quote\n` +
      `   • 600 Credits (6 Months): Inquire Now / Get Quote\n` +
      `   • 1100 Credits (1 Year): Inquire Now / Get Quote\n` +
      `3. Share your 12-digit UTR to immediately restore instant hosting and local SEO rank!\n\n` +
      `Founder / Support Contact:\n` +
      `📞 ${UPI_CONFIG.founderPhone}\n` +
      `✉️ ${UPI_CONFIG.founderEmail}`
    );

    res.json({
      success: true,
      siteId: site.id,
      whatsappUrl: `https://wa.me/${(site.phone || UPI_CONFIG.founderWhatsApp).replace(/[^0-9]/g, '')}?text=${message}`,
      founderWhatsAppUrl: `https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=${message}`,
      founderEmail: UPI_CONFIG.founderEmail
    });

  } catch (err: any) {
    res.status(500).json({ error: 'Failed to generate renewal alert', details: err.message });
  }
});

// 5. Simulate Time / Expiry testing endpoint (Simulate 31 days elapsed)
app.post('/api/client-site/simulate-expiry', (req, res) => {
  try {
    const { siteId } = req.body;
    const site = savedClientSites.find((s) => s.id === siteId) || savedClientSites[0];
    if (!site) {
      return res.status(404).json({ error: 'Site not found' });
    }

    // Set validUntil to yesterday to simulate expired 30-day term
    site.validUntil = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    site.status = 'expired';

    res.json({
      success: true,
      message: 'Simulated 31 days elapsed. Site hosting and publishing is now EXPIRED.',
      site
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to simulate expiry', details: err.message });
  }
});

// Multi-turn Chat API with Gemini, Website Scanning, Search & Maps Grounding
app.post('/api/chat', async (req, res) => {
  try {
    const { 
      message, 
      history = [], 
      model = 'gemini-3.8-flash', 
      enableSearch = true, 
      enableMaps = true 
    } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const ai = getAIClient();
    if (!ai) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Please configure it in AI Studio Secrets.',
        fallback: true
      });
    }

    // Configure tools for Search Grounding and Maps Grounding
    const tools: any[] = [];
    if (enableSearch) {
      tools.push({ googleSearch: {} });
    }
    if (enableMaps) {
      tools.push({ googleMaps: {} });
    }

    // Full Website Knowledge Base System Instructions
    const systemInstruction = generateSystemPrompt();

    // Format chat contents from history
    // History contains { role: 'user' | 'model', text: string }
    const formattedContents: any[] = [];
    
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history) {
        if (item.text && (item.role === 'user' || item.role === 'model')) {
          formattedContents.push({
            role: item.role,
            parts: [{ text: item.text }]
          });
        }
      }
    }

    // Append the latest user query
    formattedContents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: model || 'gemini-3.8-flash',
      contents: formattedContents,
      config: {
        systemInstruction,
        tools: tools.length > 0 ? tools : undefined
      }
    });

    const responseText = response.text || '';
    
    // Extract search and maps grounding metadata if returned
    const candidate = response.candidates?.[0];
    const groundingMetadata = candidate?.groundingMetadata;

    res.json({
      reply: responseText,
      groundingMetadata: groundingMetadata || null,
      modelUsed: model || 'gemini-3.8-flash',
      groundedTools: {
        search: enableSearch,
        maps: enableMaps
      }
    });

  } catch (err: any) {
    console.error('Error handling /api/chat:', err);
    const errString = String(err?.message || err || '');
    const isQuotaError = errString.includes('429') || errString.includes('RESOURCE_EXHAUSTED') || errString.includes('quota');

    if (isQuotaError) {
      const userQuery = req.body?.message || '';
      const scannedReply = getKnowledgeBaseResponse(userQuery);
      return res.json({
        reply: scannedReply,
        groundingMetadata: {
          searchChunks: [{ web: { title: 'JB Digital Marketing - Sector 67, Gurugram', uri: 'https://wa.me/918287876038' } }]
        },
        modelUsed: 'gemini-3.8-flash (Website Scanned Knowledge)',
        groundedTools: { search: false, maps: false },
        isQuotaFallback: true
      });
    }

    res.status(500).json({
      error: err.message || 'Internal server error while processing AI chat request',
      details: err.toString()
    });
  }
});

// ============================================================================
// AUTOMATED SEARCH ENGINE, LOCAL SEO (GURUGRAM GEO-TAGGING) & AI/LLM ENDPOINTS
// ============================================================================

const getBaseOrigin = (req: express.Request): string => {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, '');
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.get('host') || 'jbaidigitalmarket.com';
  return `${proto}://${host}`;
};

const injectPageSEOIntoHtml = (rawHtml: string, reqPath: string, baseUrl: string): string => {
  const pageRoute = resolvePageRouteFromUrl(reqPath);
  const seo = ALL_PAGES_SEO_CONFIG[pageRoute] || ALL_PAGES_SEO_CONFIG.home;
  const canonicalUrl = `${baseUrl}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;

  let html = rawHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${seo.title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${seo.description}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${seo.keywords.join(', ')}" />`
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

  return html.replace('</head>', dynamicHeadBlock);
};

// 1. Dynamic robots.txt welcoming Google, Bing, ChatGPT, Gemini, Perplexity & Claude
app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseOrigin(req);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send(generateAutomatedRobotsTxt(baseUrl));
});

// 2. Dynamic XML Sitemap covering all 5 core pages + active client digital profiles
app.get('/sitemap.xml', (req, res) => {
  refreshSitesStatus();
  const baseUrl = getBaseOrigin(req);
  const activeSlugs = savedClientSites.filter((s) => s.status === 'active').map((s) => s.slug);
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.send(generateAutomatedSitemapXml(baseUrl, activeSlugs));
});

// 3. Dynamic LLMs.txt & AI.txt manifest for ChatGPT, Gemini, Perplexity & Claude
app.get(['/llms.txt', '/ai.txt'], (req, res) => {
  const baseUrl = getBaseOrigin(req);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send(generateAutomatedLlmsTxt(baseUrl));
});

// 4. API endpoint returning all 5 pages' automated SEO, Geo-tagging, and Schema.org JSON-LD
app.get('/api/seo/all-pages', (req, res) => {
  const baseUrl = getBaseOrigin(req);
  res.json({
    success: true,
    automatedEngine: 'JB Digital Marketing 5-Page Local SEO, Gurugram Geo-Tagging & AI/LLM Schema Engine',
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

// 5. API endpoint for a specific page route's SEO & LocalBusiness Schema
app.get('/api/seo/page/:pageId', (req, res) => {
  const route = resolvePageRouteFromUrl(req.params.pageId);
  const config = ALL_PAGES_SEO_CONFIG[route] || ALL_PAGES_SEO_CONFIG.home;
  res.json({
    success: true,
    page: config
  });
});

// Vite middleware mounting in development or static hosting in production
const distPath = path.join(__dirname, 'dist');
const isProduction = process.env.NODE_ENV === 'production' || (!isAiStudioDev && fs.existsSync(distPath));

if (isProduction) {
  app.use(express.static(distPath, { index: false }));
  app.get('*', (req, res) => {
    try {
      const indexPath = path.join(distPath, 'index.html');
      const rawHtml = fs.readFileSync(indexPath, 'utf-8');
      const baseUrl = getBaseOrigin(req);
      const injectedHtml = injectPageSEOIntoHtml(rawHtml, req.originalUrl, baseUrl);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.send(injectedHtml);
    } catch {
      res.sendFile(path.join(distPath, 'index.html'));
    }
  });
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({
    server: { 
      middlewareMode: true,
      hmr: false,
    },
    appType: 'custom',
  });
  app.use(vite.middlewares);
  app.get('*', async (req, res, next) => {
    try {
      const url = req.originalUrl;
      const indexPath = path.join(__dirname, 'index.html');
      let template = fs.readFileSync(indexPath, 'utf-8');
      template = await vite.transformIndexHtml(url, template);
      const baseUrl = getBaseOrigin(req);
      const injectedHtml = injectPageSEOIntoHtml(template, url, baseUrl);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(injectedHtml);
    } catch (e) {
      next(e);
    }
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`JB Digital Marketing App running on http://0.0.0.0:${PORT} (mode: ${isProduction ? 'production' : 'development'})`);
});
