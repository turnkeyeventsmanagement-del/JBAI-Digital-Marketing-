import React, { useState } from 'react';
import { 
  Palette, 
  Sparkles, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ShoppingBag,
  Plus,
  Trash2,
  Layers
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';
import { SiteLogo } from '../components/SiteLogo';
import {
  DualWhatsAppAutomationResult,
  triggerDualWhatsAppAutomation
} from '../utils/whatsappAutomation';
import { DualWhatsAppDispatchCard } from '../components/DualWhatsAppDispatchCard';

interface CreativePageProps {
  onOpenInquiry: (servicePrefill?: string) => void;
  onNavigate: (page: 'home' | 'services' | 'creative' | 'builder' | 'contact') => void;
}

export const CreativePage: React.FC<CreativePageProps> = ({ onOpenInquiry, onNavigate }) => {
  const [selectedAssetType, setSelectedAssetType] = useState<'all' | 'flyers' | 'genai' | 'seo'>('all');
  const [selectedCostumeCategory, setSelectedCostumeCategory] = useState<string>('all');
  const [cartItems, setCartItems] = useState<string[]>([
    'Canva Pro Master Templates',
    'Bollywood & Wedding Sangeet Costumes'
  ]);
  const [checkoutClientName, setCheckoutClientName] = useState('');
  const [checkoutClientPhone, setCheckoutClientPhone] = useState('');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [checkoutSubmitting, setCheckoutSubmitting] = useState(false);
  const [cartAutomation, setCartAutomation] = useState<DualWhatsAppAutomationResult | null>(null);

  const handleCartCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutClientName.trim() || !checkoutClientPhone.trim() || checkoutSubmitting) return;
    setCheckoutSubmitting(true);
    try {
      const result = await triggerDualWhatsAppAutomation(
        {
          source: 'Creative & Costume Cart Checkout',
          clientName: checkoutClientName.trim(),
          clientPhone: checkoutClientPhone.trim(),
          clientWhatsapp: checkoutClientPhone.trim(),
          location: 'Sector 67, Gurugram / Pan India',
          selectedItems: cartItems.length > 0 ? cartItems : ['Custom Creative & Costume Consultation'],
          inquiryType: 'Inquire Now / Get Quote',
          requirements:
            checkoutNotes.trim() ||
            `Requesting custom quote for ${cartItems.length} selected creative/costume items.`
        },
        true
      );
      setCartAutomation(result);
    } finally {
      setCheckoutSubmitting(false);
    }
  };

  const creativeItems = [
    {
      id: 'festive-flyers',
      type: 'flyers',
      title: 'Festival Greetings & Launch Flyers',
      subtitle: 'Canva Pro + Ultra-HD Export',
      desc: 'High-conversion WhatsApp status posters, festival greetings (Diwali, New Year, Independence Day), and promotional alerts with custom business branding.',
      specs: '1080x1080 (Square) & 1080x1920 (Story/Status) • 300 DPI Print PDF',
      deliverables: ['Custom Brand Logo & Colors', 'Editable Canva Pro Source Link', 'Print-Ready PDF', 'WhatsApp Optimized PNG'],
      turnaround: '24 - 48 Hours',
      impact: '+45% Status Views & WhatsApp Replies',
      quoteBadge: 'Inquire Now'
    },
    {
      id: 'genai-photoshoot',
      type: 'genai',
      title: 'GenAI Commercial Product Mockups & Posters',
      subtitle: 'Hyper-Realistic AI Synthetic Imagery',
      desc: 'Eliminate physical studio overhead for model shoots. We synthesize luxury studio backdrops, Indian and global lifestyle scenes, and realistic product stages.',
      specs: '4K Ultra HD Resolution • Transparent PNG Cutouts • Commercial Rights',
      deliverables: ['100% Unique AI-Generated Backdrops', 'Zero Copyright Clashes', 'Optimized for Catalogs & Ads', 'Multi-Angle Mockups'],
      turnaround: '24 - 72 Hours',
      impact: 'Streamlined Studio-Grade Production',
      quoteBadge: 'Get Quote'
    },
    {
      id: 'content-seo-articles',
      type: 'seo',
      title: 'High-Ranking Articles & Topical SEO Content',
      subtitle: 'Natural Language & Search Intent Optimization',
      desc: 'Topical cluster articles crafted to capture intent-rich buyer queries. Includes programmatic meta titles, meta descriptions, FAQ schema markup, and internal linking structure.',
      specs: '1,200 - 2,500 Words/Article • Semantic Keyword Mapping • Zero Fluff',
      deliverables: ['Transactional Keyword List', 'CTR-Engineered Meta Descriptions', 'Schema Markup Integration', 'Ready for Blogger / HTML'],
      turnaround: '3 - 5 Days',
      impact: 'Ranks on Google Page #1 Organically',
      quoteBadge: 'Inquire Now'
    },
    {
      id: 'social-carousel-kit',
      type: 'flyers',
      title: 'High-Engagement Social Media Carousels',
      subtitle: 'Instagram & LinkedIn Thought Leadership',
      desc: 'Multi-slide educational swipe graphics that build trust and position your business as the undisputed leader in Gurugram, Delhi NCR and Pan India.',
      specs: '5 to 10 Slide Seamless Carousels • High Contrast Dark/Gold Palette',
      deliverables: ['Cohesive Slide Narratives', 'Actionable Save/Share Triggers', 'Canva Pro Editable Template', 'Mobile-First Typography'],
      turnaround: '48 Hours',
      impact: '3.4x Higher Social Saves & Inquiries',
      quoteBadge: 'Get Quote'
    },
    {
      id: 'programmatic-seo',
      type: 'seo',
      title: 'Local SEO Geo-Keyword Blueprints',
      subtitle: 'Gurugram & Pan-India City Domination',
      desc: 'Deep keyword matrices mapping local search phrases across Sector 67 Gurugram, Cyber City, Golf Course Road, Sohna Road, and multi-tier cities across India.',
      specs: 'Localized Search Console Sitemaps • Geo-Coordinates Structured Data',
      deliverables: ['50+ Hyper-Local Keyword Clusters', 'Google Search Console Audit', 'Competitor Gap Matrix', 'Local Landing Page Copy'],
      turnaround: '3 - 5 Days',
      impact: 'Dominates "Near Me" Searches',
      quoteBadge: 'Inquire Now'
    },
    {
      id: 'brand-identity-suite',
      type: 'genai',
      title: 'Complete Digital Brand Identity Kit',
      subtitle: 'Modern Luxury Logo, Color Tokens & Watermarks',
      desc: 'A complete visual kit including high-resolution vector logos, watermarks for WhatsApp photos, social banners, and digital signature headers.',
      specs: 'Vector SVG • Transparent PNGs • Dark & Light Variants',
      deliverables: ['Logo & Monogram Variations', 'Color Hex Code Palette', 'Typography Pairing Guide', 'Visiting Card & Letterhead Files'],
      turnaround: '3 Days',
      impact: 'Instantly Elevates Brand Authority',
      quoteBadge: 'Get Quote'
    }
  ];

  const costumeCategories = [
    {
      id: 'bollywood-sangeet',
      category: 'wedding',
      title: 'Bollywood & Wedding Sangeet Costumes',
      subtitle: 'Bridal, Groom & Group Dance Ensembles',
      desc: 'Designer sequenced lehengas, Indo-western sherwanis, and coordinated family group dance outfits tailored for luxury Sangeet and stage productions.',
      features: ['Custom Size Fitting', 'Dry-Cleaned & Sanitized', 'Complete Accessories Included'],
      statusLabel: 'Inquire Now'
    },
    {
      id: 'classical-folk',
      category: 'traditional',
      title: 'Classical & Indian Folk Dance Costumes',
      subtitle: 'Kathak, Bharatanatyam, Bhangra & Garba',
      desc: 'Authentic traditional attire including stitched classical sarees, Bhangrapagri & kurta sets, Rajasthani folk ghagras, and temple jewelry sets.',
      features: ['Authentic Regional Fabrics', 'Full Jewelry & Headgear', 'Bulk Group Availability'],
      statusLabel: 'Get Quote'
    },
    {
      id: 'hiphop-urban',
      category: 'modern',
      title: 'Hip-Hop, Contemporary & Western Stage Wear',
      subtitle: 'Urban Street, Jazz, Salsa & Lyrical',
      desc: 'High-energy metallic jackets, neon streetwear, flowy contemporary dresses, and Latin ballroom outfits designed for stage lighting and movement.',
      features: ['Stretchable Performance Fabric', 'Stage-Ready Visual Pop', 'Youth & Adult Sizes'],
      statusLabel: 'Inquire Now'
    },
    {
      id: 'school-annual-day',
      category: 'institutional',
      title: 'School, College & Corporate Event Costumes',
      subtitle: 'Annual Day, Patriotic & Theme Productions',
      desc: 'Complete bulk costume coordination for school annual days, kids fancy dress, patriotic themes, and corporate cultural performances across Delhi NCR.',
      features: ['Bulk Institutional Dispatch', 'Doorstep Delivery in Gurugram', 'Dedicated Event Coordinator'],
      statusLabel: 'Get Quote'
    }
  ];

  const filteredItems = creativeItems.filter((item) => {
    if (selectedAssetType === 'all') return true;
    return item.type === selectedAssetType;
  });

  const filteredCostumes = costumeCategories.filter((c) => {
    if (selectedCostumeCategory === 'all') return true;
    return c.category === selectedCostumeCategory;
  });

  const toggleCartItem = (title: string) => {
    if (cartItems.includes(title)) {
      setCartItems(cartItems.filter((a) => a !== title));
    } else {
      setCartItems([...cartItems, title]);
    }
  };

  return (
    <div className="py-12 bg-[#070B19] text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page 2 Hero Header */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0F1735] via-[#091026] to-[#070B19] border border-amber-500/30 p-8 sm:p-14 text-center space-y-6 shadow-2xl glow-gold overflow-hidden">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-500/15 blur-3xl rounded-full pointer-events-none" />

          <div className="flex justify-center mb-2">
            <SiteLogo className="w-16 h-16" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
            <Palette className="w-4 h-4 text-rose-400" />
            Page 2: Solutions, Creative & Costume Hub
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Branding, <span className="gold-gradient-text">Canva Pro & GenAI Visuals</span>, Costumes & <span className="orange-gradient-text">Content Strategy</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Stand out in crowded feeds, stage productions, and search results. JB Digital Marketing & JBDC combine high-end visual aesthetics, performance costume collections, and data-backed SEO copywriting in Sector 67 Gurugram, Pan India, and global markets.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-6 py-3.5 rounded-xl bg-slate-900 border-2 border-amber-500/60 text-amber-300 hover:text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent('Hi Gurvinder Ji, I want to Inquire Now / Get Quote for Creative Solutions and Costume Categories.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/25 hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-950" />
              <span>Inquire Now on WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenInquiry('Custom Branding, Costume & SEO Quote')}
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-500/30 transition-all cursor-pointer"
            >
              Get Quote
            </button>
          </div>

          {/* Page Switcher Quick Links */}
          <div className="pt-4 flex items-center justify-center gap-3 text-xs text-slate-400">
            <span>Jump to:</span>
            <button
              onClick={() => onNavigate('home')}
              className="text-amber-400 hover:underline font-semibold"
            >
              Page 1: Home / Core Services
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('contact')}
              className="text-amber-400 hover:underline font-semibold"
            >
              Page 3: Contact & Business Details
            </button>
          </div>
        </div>

        {/* Section 1: Graphic & Digital Design Products */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs uppercase font-mono tracking-wider text-rose-400 font-bold flex items-center gap-1.5">
                <Palette className="w-4 h-4" />
                Creative Pillar 01
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Graphic & Digital Design Products (Canva Pro & GenAI)
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1">
                Flyers, launch posters, commercial GenAI photoshoots, and retina social banners engineered to increase click-through rates.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSelectedAssetType('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedAssetType === 'all'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                All Solutions ({creativeItems.length})
              </button>
              <button
                onClick={() => setSelectedAssetType('flyers')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedAssetType === 'flyers'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                Flyers & Posters
              </button>
              <button
                onClick={() => setSelectedAssetType('genai')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedAssetType === 'genai'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                GenAI Visuals
              </button>
              <button
                onClick={() => setSelectedAssetType('seo')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedAssetType === 'seo'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                Content & SEO
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const inCart = cartItems.includes(item.title);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-gradient-to-b from-[#0B132B] to-[#080E24] border border-slate-800 p-6 flex flex-col justify-between hover:border-amber-500/50 transition-all hover:-translate-y-1 group shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700 font-semibold">
                        {item.subtitle}
                      </span>
                      <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {item.quoteBadge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>

                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-[11px] text-slate-400 font-mono">
                      <span className="text-amber-400 font-semibold">Specs: </span>
                      {item.specs}
                    </div>

                    {/* Deliverables */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">
                        Included in Delivery:
                      </span>
                      {item.deliverables.map((del, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>

                    {/* Impact */}
                    <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-300">
                      <strong className="text-emerald-400">Conversion Proof: </strong>
                      {item.impact}
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-slate-800 flex items-center gap-2">
                    <button
                      onClick={() => onOpenInquiry(`Get Quote: ${item.title}`)}
                      className="flex-1 py-2 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{item.quoteBadge}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCartItem(item.title)}
                      className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        inCart
                          ? 'bg-blue-600/20 border-blue-400 text-blue-300'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400'
                      }`}
                    >
                      {inCart ? '✓ In Cart' : '+ Inquiry Cart'}
                    </button>

                    <a
                      href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(`Hi Gurvinder Ji, I want to Inquire Now / Get Quote for: ${item.title}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/40"
                      title="Inquire on WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4 fill-emerald-400" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Costume & Performance Categories (No Pricing Shown — Inquire Now / Get Quote) */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                Costume & Stage Categories
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Dance, Wedding & Event Costume Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1">
                Explore our curated performance and event costume collections. Select any category to request availability and a custom quote.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {[
                { id: 'all', label: 'All Categories' },
                { id: 'wedding', label: 'Bollywood & Sangeet' },
                { id: 'traditional', label: 'Classical & Folk' },
                { id: 'modern', label: 'Hip-Hop & Western' },
                { id: 'institutional', label: 'School & Corporate' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCostumeCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCostumeCategory === tab.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCostumes.map((costume) => {
              const inCart = cartItems.includes(costume.title);
              return (
                <div
                  key={costume.id}
                  className="rounded-2xl bg-gradient-to-b from-[#0E1735] to-[#080E24] border border-slate-800 p-6 flex flex-col justify-between hover:border-amber-500/50 transition-all shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700 font-semibold">
                        {costume.subtitle}
                      </span>
                      <span className="text-xs font-extrabold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/30">
                        {costume.statusLabel}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {costume.title}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {costume.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                      {costume.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300 bg-slate-900/70 px-2.5 py-1.5 rounded-lg border border-slate-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onOpenInquiry(`Costume Category Inquiry: ${costume.title}`)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{costume.statusLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCartItem(costume.title)}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        inCart
                          ? 'bg-blue-600/20 border-blue-400 text-blue-300'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400'
                      }`}
                    >
                      {inCart ? '✓ Added to Cart' : '+ Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Content & SEO Strategy Pillar */}
        <div className="rounded-3xl bg-gradient-to-b from-[#0D1533] to-[#070B19] border border-slate-800 p-8 sm:p-12 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              Creative Pillar 02
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Content & SEO Strategy Architecture
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Why rank on page 2 when you can dominate page 1? Our technical content strategy bridges user search intent with Google's latest ranking algorithms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-base">
                01
              </div>
              <h3 className="text-base font-bold text-white">High-Ranking Keyword Architecture</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                We identify high commercial-intent search phrases that your ideal clients type in Sector 67 Gurugram, Delhi NCR and across India before hiring a service or ordering products.
              </p>
              <div className="text-[11px] text-amber-400 font-mono">
                Keyword volume • High buyer intent • Fast rank velocity
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-base">
                02
              </div>
              <h3 className="text-base font-bold text-white">Programmatic Meta & OpenGraph</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                CTR-engineered meta titles, descriptions, and OpenGraph social cards that dramatically boost Google click-through rates by up to 48% over generic snippets.
              </p>
              <div className="text-[11px] text-orange-400 font-mono">
                Schema.org • Twitter cards • WhatsApp rich link preview
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-base">
                03
              </div>
              <h3 className="text-base font-bold text-white">Targeted Authority Articles</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Original, research-backed articles and niche guides tailored for Blogger websites and custom HTML landing pages. Written to turn readers into active inquiries.
              </p>
              <div className="text-[11px] text-teal-400 font-mono">
                0% Fluff • Clear CTAs • Top Google placement
              </div>
            </div>

          </div>
        </div>

        {/* Section 4: Interactive Inquiry Cart & Custom Package Checkout View (No Prices — Inquire Now / Get Quote) */}
        <div className="rounded-3xl bg-[#090F24] border border-amber-500/30 p-8 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" />
                Inquiry Cart & Custom Quote Builder
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Select Products, Creative Modules & Costume Categories
              </h3>
            </div>
            <span className="text-xs text-amber-300 font-mono font-bold bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/30">
              Checkout Status: Inquire Now / Get Quote
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              'Canva Pro Master Templates',
              'Festival Greetings Bundle (12 designs)',
              '10 GenAI Commercial Mockups',
              'High-Ranking SEO Keyword Matrix',
              'Bollywood & Wedding Sangeet Costumes',
              'Classical & Indian Folk Dance Costumes',
              'Hip-Hop, Contemporary & Western Stage Wear',
              'School, College & Corporate Event Costumes'
            ].map((addon) => {
              const selected = cartItems.includes(addon);
              return (
                <div
                  key={addon}
                  onClick={() => toggleCartItem(addon)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selected
                      ? 'bg-amber-500/15 border-amber-400 text-white font-semibold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <span className="block">{addon}</span>
                    <span className="text-[10px] text-amber-400 font-mono">Get Quote</span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ml-2 ${
                      selected ? 'bg-amber-400 border-amber-400 text-slate-950 font-bold' : 'border-slate-700'
                    }`}
                  >
                    {selected ? '✓' : <Plus className="w-3 h-3" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart Summary & Dual WhatsApp Checkout Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#060A17] border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Selected Cart Items ({cartItems.length})
              </span>
              <span className="text-xs font-extrabold text-emerald-400">
                Checkout Status: Inquire Now / Get Quote
              </span>
            </div>

            {cartItems.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {cartItems.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200"
                  >
                    <span>{item}</span>
                    <span className="text-[10px] text-amber-400 font-bold">• Get Quote</span>
                    <button
                      type="button"
                      onClick={() => toggleCartItem(item)}
                      className="text-slate-500 hover:text-rose-400 cursor-pointer"
                      title="Remove from inquiry cart"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                No items in your inquiry cart yet. Click any product or costume category above to add it for a custom quote.
              </p>
            )}

            {/* Instant Dual-WhatsApp Cart Checkout Form */}
            {!cartAutomation ? (
              <form
                onSubmit={handleCartCheckoutSubmit}
                className="pt-4 border-t border-slate-800 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-white">
                    Instant Cart Quote Checkout (Dual WhatsApp Automation)
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    Sends 1 message to Business Owner &amp; 1 &apos;Thank You&apos; confirmation to your WhatsApp
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={checkoutClientName}
                    onChange={(e) => setCheckoutClientName(e.target.value)}
                    placeholder="Your Full Name *"
                    className="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                  <input
                    type="tel"
                    required
                    value={checkoutClientPhone}
                    onChange={(e) => setCheckoutClientPhone(e.target.value)}
                    placeholder="Your WhatsApp Number (+91...) *"
                    className="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                  <input
                    type="text"
                    value={checkoutNotes}
                    onChange={(e) => setCheckoutNotes(e.target.value)}
                    placeholder="Event Date / Quantity / Custom Notes"
                    className="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                  <div className="text-xs text-slate-300">
                    Checkout Total: <strong className="text-amber-400">Inquire Now / Get Quote</strong> (Zero upfront checkout fees)
                  </div>

                  <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={checkoutSubmitting}
                      className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-emerald-500/20 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-slate-950" />
                      <span>
                        {checkoutSubmitting
                          ? 'Dispatching...'
                          : 'Inquire Now & Trigger Dual WhatsApp'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInquiry(
                          `Cart Quote Request: ${cartItems.join(', ') || 'General Consultation'}`
                        )
                      }
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs sm:text-sm hover:brightness-105 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
                    >
                      Get Quote Modal
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="pt-4 border-t border-slate-800">
                <DualWhatsAppDispatchCard
                  automation={cartAutomation}
                  clientName={checkoutClientName}
                  onReset={() => setCartAutomation(null)}
                  compact={true}
                />
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
