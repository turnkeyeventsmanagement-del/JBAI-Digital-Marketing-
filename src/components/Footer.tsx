import React from 'react';
import { Phone, MessageCircle, MapPin, Globe, Mail, Heart, Sparkles, ArrowUp, Shield } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '../data/servicesData';
import { PageRoute } from './Navbar';
import { SiteLogo } from './SiteLogo';

interface FooterProps {
  onNavigate?: (page: PageRoute) => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageClick = (page: PageRoute) => {
    if (onNavigate) {
      onNavigate(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050814] text-slate-400 text-xs border-t border-slate-800/80 pt-16 pb-28 md:pb-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex-shrink-0">
                <SiteLogo className="w-12 h-12" />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-white tracking-tight">
                  JBAI DIGITAL
                </h4>
                <p className="text-xs text-amber-400 font-medium">
                  {BUSINESS_INFO.name} ({BUSINESS_INFO.alternateName})
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Advanced digital marketing, lightweight SEO/Blogger web systems, Google Maps 3-Pack rank dominance, smart scannable QR profiles, and Netlify message broadcast CRM.
            </p>

            <div className="space-y-1.5 pt-1 text-slate-300">
              <p>
                <strong className="text-white">Founder: </strong>
                <span className="text-amber-400 font-semibold">{BUSINESS_INFO.founder}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{BUSINESS_INFO.location}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Scope: {BUSINESS_INFO.scope}</span>
              </p>
            </div>
          </div>

          {/* Multi-Page Portal Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              All Website Pages
            </h5>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handlePageClick('home')}
                  className="hover:text-amber-400 text-left transition-colors block text-xs cursor-pointer"
                >
                  → <strong>Home</strong> & Digital Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('services')}
                  className="hover:text-amber-400 text-left transition-colors block text-xs cursor-pointer"
                >
                  → <strong>Services</strong>, Local SEO & QR Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('creative')}
                  className="hover:text-amber-400 text-left transition-colors block text-xs cursor-pointer"
                >
                  → <strong>Creative</strong>, GenAI & Costumes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('builder')}
                  className="hover:text-amber-400 text-left transition-colors block text-xs cursor-pointer text-[#FF6B00] font-semibold"
                >
                  → <strong>List Your Business</strong> (15 Mins ⚡)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('plans')}
                  className="hover:text-amber-400 text-left transition-colors block text-xs cursor-pointer"
                >
                  → <strong>Plans & Packages</strong>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('directory')}
                  className="hover:text-amber-400 text-left transition-colors block text-xs cursor-pointer"
                >
                  → <strong>Business Directory</strong>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('contact')}
                  className="hover:text-amber-400 text-left transition-colors block text-xs cursor-pointer"
                >
                  → <strong>Contact</strong> & Sector 67 HQ
                </button>
              </li>
            </ul>
          </div>

          {/* Core Services Column */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Core Capabilities
            </h5>
            <ul className="space-y-1.5 text-slate-400 text-[11px]">
              <li>• Web Optimization</li>
              <li>• Local Google 3-Pack SEO</li>
              <li>• Smart QR vCards</li>
              <li>• Netlify Broadcast CRM</li>
              <li>• Canva Pro Flyers</li>
              <li>• GenAI Product Posters</li>
              <li>• Content & SEO Strategy</li>
            </ul>
          </div>

          {/* Quick Contact & Action Column */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h5>
            
            <div className="space-y-2 text-xs">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:border-amber-400 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Call: {BUSINESS_INFO.phone}</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-950/60 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-emerald-400" />
                <span>WhatsApp: {BUSINESS_INFO.whatsapp}</span>
              </a>

              <div className="pt-1 text-[11px] text-slate-500">
                Sector 67, Gurugram, Haryana. Serving Pan India & Worldwide.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {BUSINESS_INFO.name} ({BUSINESS_INFO.alternateName}).</span>
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-400 font-extrabold text-xs flex items-center gap-1.5 hover:bg-slate-800 transition-colors cursor-pointer shadow-sm"
                title="Admin Panel"
              >
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-6">
            <span>Sector 67, Gurugram, Haryana</span>
            <span>•</span>
            <span>Pan India & Global Reach</span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:text-amber-400 text-slate-400 transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
