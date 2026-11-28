import React from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Globe, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Award, 
  ExternalLink, 
  CheckCircle2,
  Calendar,
  Building2,
  Compass
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';
import { LeadInquiryForm } from '../components/LeadInquiryForm';
import { FounderSection } from '../components/FounderSection';
import { SiteLogo } from '../components/SiteLogo';

interface ContactPageProps {
  onOpenInquiry: (servicePrefill?: string) => void;
  onNavigate: (page: 'home' | 'services' | 'creative' | 'builder' | 'contact') => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenInquiry, onNavigate }) => {
  return (
    <div className="py-12 bg-[#070B19] text-left space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page 5 Header */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#0F1735] via-[#091026] to-[#070B19] border border-amber-500/30 p-8 sm:p-14 text-center space-y-6 shadow-2xl glow-gold overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-amber-500/15 blur-3xl rounded-full pointer-events-none" />

          <div className="flex justify-center mb-2">
            <SiteLogo className="w-16 h-16" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <MapPin className="w-4 h-4 text-amber-400" />
            Page 5: Contact & Sector 67 Gurugram Headquarters
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Get In Touch With <span className="gold-gradient-text">JBAI Digital</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Headquartered in <strong className="text-white">Sector 67, Gurugram, Haryana (122102)</strong>, serving ambitious clients across <strong className="text-amber-400">Pan India & Worldwide</strong>. Connect directly with Founder Gurvinder Singh Barmi for immediate consultations, quotations, and live strategy roadmaps.
          </p>

          {/* Quick Direct Call & WhatsApp CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-6 py-3.5 rounded-xl bg-slate-900 border-2 border-amber-500/60 text-amber-300 hover:text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Direct Calling: {BUSINESS_INFO.phone}</span>
            </a>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/25 hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-950" />
              <span>WhatsApp: {BUSINESS_INFO.whatsapp}</span>
            </a>

            <a
              href="#inquiry-form-section"
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-500/30 transition-all cursor-pointer"
            >
              Fill Quick Inquiry Form ↓
            </a>
          </div>

          {/* Page Switcher Navigation */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
            <span>Jump to:</span>
            <button
              onClick={() => onNavigate('home')}
              className="text-amber-400 hover:underline font-semibold cursor-pointer"
            >
              Page 1: Home
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('services')}
              className="text-amber-400 hover:underline font-semibold cursor-pointer"
            >
              Page 2: Services & QR Hub
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('creative')}
              className="text-amber-400 hover:underline font-semibold cursor-pointer"
            >
              Page 3: Creative & Costumes
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('builder')}
              className="text-amber-400 hover:underline font-semibold cursor-pointer"
            >
              Page 4: Instant Builder
            </button>
          </div>
        </div>

        {/* Official Credentials & Business Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Official Contact Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#0A1024] border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-xl font-extrabold text-white">
                    {BUSINESS_INFO.name}
                  </h2>
                  <p className="text-xs text-amber-400 font-semibold">{BUSINESS_INFO.alternateName}</p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                  SECTOR 67 GURUGRAM
                </span>
              </div>

              {/* Founder Spotlight Card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#0E1738] to-[#0A1128] border border-slate-800">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5 shadow-lg shrink-0">
                  <div className="w-full h-full bg-[#080E24] rounded-[14px] flex items-center justify-center text-amber-400 font-black text-lg">
                    GSB
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-amber-400 uppercase font-mono tracking-wider block font-bold">
                    Founder & Technical Marketing Lead
                  </span>
                  <h3 className="text-lg font-black text-white">
                    {BUSINESS_INFO.founder}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Direct oversight on every client project & technical architecture.
                  </p>
                </div>
              </div>

              {/* Comprehensive Contact Rows */}
              <div className="space-y-3.5 text-xs sm:text-sm">
                
                {/* Direct Phone Call */}
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-amber-400 flex items-center justify-between transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block font-medium">
                        Primary Calling Number
                      </span>
                      <strong className="text-base text-white group-hover:text-amber-300 font-sans">
                        {BUSINESS_INFO.phone}
                      </strong>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    Call Now →
                  </span>
                </a>

                {/* Direct WhatsApp */}
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-emerald-950/20 hover:bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 flex items-center justify-between transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                      <MessageCircle className="w-5 h-5 fill-emerald-400" />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-400/80 uppercase font-mono block font-medium">
                        Official WhatsApp Support
                      </span>
                      <strong className="text-base text-white group-hover:text-emerald-300 font-sans">
                        {BUSINESS_INFO.whatsapp}
                      </strong>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    Chat on WhatsApp →
                  </span>
                </a>

                {/* Physical Location */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-orange-500/15 text-orange-400 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block font-medium">
                      Physical Registered Office
                    </span>
                    <strong className="text-sm sm:text-base text-white block">
                      {BUSINESS_INFO.location}
                    </strong>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Postal Code: {BUSINESS_INFO.pinCode} • Haryana, India
                    </span>
                  </div>
                </div>

                {/* Delivery Scope */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 mt-0.5">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block font-medium">
                      Operational Reach
                    </span>
                    <strong className="text-sm sm:text-base text-white block">
                      {BUSINESS_INFO.scope}
                    </strong>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Serving Sector 67, Gurugram local enterprises, Delhi NCR, Pan-India manufacturers & global export clients.
                    </span>
                  </div>
                </div>

                {/* Office Timing */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block font-medium">
                      Business Hours
                    </span>
                    <strong className="text-sm sm:text-base text-slate-200 block">
                      {BUSINESS_INFO.operatingHours}
                    </strong>
                    <span className="text-xs text-emerald-400 font-medium block mt-0.5">
                      24/7 Monitoring for Live Broadcast CRM & Emergency Campaigns
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* Founder Message Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-b from-[#0D1533] to-[#070B19] border border-amber-500/20 text-xs text-slate-300 space-y-3">
              <span className="font-bold text-amber-400 uppercase tracking-wider block">
                A Note from Gurvinder Singh Barmi:
              </span>
              <p className="leading-relaxed">
                "When you contact JB Digital Marketing, you speak directly with technical decision-makers who build your SEO architecture, web templates, and CRM pipelines. No middlemen, no delayed agency bureaucracy."
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Sector 67, Gurugram • Direct founder accountability</span>
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps Location Pin & Pan-India Coverage */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Interactive Map Preview Card */}
            <div className="rounded-3xl bg-[#0A1024] border border-slate-800 p-6 sm:p-8 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Interactive Sector 67 Gurugram Location
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${BUSINESS_INFO.googleMapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Map Canvas */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-[#060A17] h-72 sm:h-80 flex flex-col items-center justify-center text-center p-6">
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px]" />

                <div className="relative z-10 flex flex-col items-center space-y-2">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-amber-500/20 animate-ping absolute inset-0" />
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 shadow-2xl shadow-amber-500/40 relative z-10">
                      <MapPin className="w-7 h-7 stroke-[2.5]" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/95 border border-amber-500/40 shadow-2xl backdrop-blur-md max-w-xs">
                    <h4 className="text-sm font-extrabold text-white">
                      JB Digital Marketing HQ
                    </h4>
                    <p className="text-xs text-amber-300 font-semibold mt-0.5">
                      Sector 67, Gurugram, Haryana - 122102
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Founder: {BUSINESS_INFO.founder}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Phone: {BUSINESS_INFO.phone} | WA: {BUSINESS_INFO.whatsapp}
                    </p>
                  </div>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${BUSINESS_INFO.googleMapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 z-20 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg"
                >
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                </a>
              </div>

              {/* Delivery Scope Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-amber-400 font-bold block">Sector 67, Gurugram</span>
                  <span className="text-[11px] text-slate-400">In-person client meetings & local Google 3-Pack rank acceleration</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-cyan-400 font-bold block">Delhi NCR</span>
                  <span className="text-[11px] text-slate-400">Gurgaon, Noida, Delhi, Faridabad fast landing pages</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-emerald-400 font-bold block">Pan India</span>
                  <span className="text-[11px] text-slate-400">Cloud delivery, Smart QR cards, Netlify CRM broadcast tools</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-orange-400 font-bold block">Global Scope</span>
                  <span className="text-[11px] text-slate-400">International B2B SEO & GenAI commercial creative kits</span>
                </div>
              </div>
            </div>

            {/* Quick Consultation CTA */}
            <div className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-orange-500/10 border border-amber-500/30 p-6 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-white">Prefer to talk directly on the phone?</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Call now to discuss your business requirements with Gurvinder Singh Barmi.
                </p>
              </div>
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shrink-0 transition-colors"
              >
                Call: {BUSINESS_INFO.phone}
              </a>
            </div>

          </div>

        </div>

        {/* Embedded Full Lead Generation Inquiry Form */}
        <div id="inquiry-form-section" className="pt-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
            <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold">
              Direct Online Booking
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Send Your Inquiry & Project Details
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Your message is forwarded directly to Gurvinder Singh Barmi's WhatsApp for priority response.
            </p>
          </div>

          <LeadInquiryForm />
        </div>

        {/* Founder Bio Component */}
        <FounderSection onOpenInquiry={() => onOpenInquiry('1-on-1 Founder Consultation')} />

      </div>
    </div>
  );
};
