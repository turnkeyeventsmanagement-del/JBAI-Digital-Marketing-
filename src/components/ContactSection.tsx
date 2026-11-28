import React from 'react';
import { Phone, MessageCircle, MapPin, Globe, Mail, Clock, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';

interface ContactSectionProps {
  onOpenInquiry: (service?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="contact" className="py-20 bg-[#070B19] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <MapPin className="w-3.5 h-3.5" />
            Official Business Details
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact & Location: <span className="gold-gradient-text">JB Digital Marketing</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Connect directly with Gurvinder Singh Barmi for immediate campaign launches, audits, and business inquiries.
          </p>
        </div>

        {/* 2-Column Layout: Left Business Details & Direct Action, Right Map & Operational Scope */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* Left Column: Direct Business Card */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-3xl bg-[#0A1024] border border-slate-800 p-6 sm:p-8 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-xl font-extrabold text-white">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold">{BUSINESS_INFO.alternateName}</p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  GURUGRAM HQ
                </span>
              </div>

              {/* Founder Information Row */}
              <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-black text-slate-950 text-base shrink-0">
                  GSB
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 uppercase font-mono block">Founder & Business Head</span>
                  <strong className="text-base text-white">{BUSINESS_INFO.founder}</strong>
                </div>
              </div>

              {/* Contact Details List */}
              <div className="space-y-3.5 text-xs sm:text-sm">
                
                {/* Direct Calling */}
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="p-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/60 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Direct Phone Call</span>
                      <span className="font-bold text-white group-hover:text-amber-300 text-sm">
                        {BUSINESS_INFO.phone}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-amber-400 font-semibold flex items-center gap-1">
                    Call Now →
                  </span>
                </a>

                {/* Direct WhatsApp */}
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-emerald-950/20 hover:bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-400 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                      <MessageCircle className="w-4 h-4 fill-emerald-400" />
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-400/80 block font-medium">WhatsApp Direct Chat</span>
                      <span className="font-bold text-white group-hover:text-emerald-300 text-sm">
                        {BUSINESS_INFO.whatsapp}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    Message Now →
                  </span>
                </a>

                {/* Physical Location */}
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-orange-500/15 text-orange-400 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Headquarters Location</span>
                    <span className="font-bold text-white text-sm">
                      {BUSINESS_INFO.location}
                    </span>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      PIN Code: {BUSINESS_INFO.pinCode}
                    </span>
                  </div>
                </div>

                {/* Scope Coverage */}
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/15 text-blue-400 mt-0.5">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Service Delivery Scope</span>
                    <span className="font-bold text-white text-sm">
                      {BUSINESS_INFO.scope}
                    </span>
                    <span className="text-xs text-slate-400 block mt-0.5">
                      Serving Gurugram, Delhi NCR, Tier-1/Tier-2 Indian cities & overseas international clients
                    </span>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Operational Hours</span>
                    <span className="font-semibold text-slate-200 text-xs">
                      {BUSINESS_INFO.operatingHours}
                    </span>
                    <span className="text-[11px] text-emerald-400 block mt-0.5 font-medium">
                      24/7 Monitoring for Live Broadcast CRM & Paid Funnels
                    </span>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="flex-1 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Google Maps Location Card & Service Scope Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#0A1024] border border-slate-800 p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Sector 67, Gurugram Location Map
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${BUSINESS_INFO.googleMapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Stylized Interactive Map Preview Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 bg-[#060A17] h-64 sm:h-72 flex flex-col items-center justify-center text-center p-6">
                
                {/* Background Map Grid Pattern */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Animated Pulsing Location Pin */}
                <div className="relative z-10 flex flex-col items-center space-y-2">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 animate-ping absolute inset-0" />
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 shadow-xl shadow-amber-500/40 relative z-10">
                      <MapPin className="w-6 h-6 stroke-[2.5]" />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/90 border border-amber-500/40 shadow-xl backdrop-blur-md">
                    <h5 className="text-xs font-extrabold text-white">
                      JB Digital Marketing HQ
                    </h5>
                    <p className="text-[11px] text-amber-300 font-semibold">
                      Sector 67, Gurugram, Haryana - 122102
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Gurvinder Singh Barmi • +91 8287876038
                    </p>
                  </div>
                </div>

                {/* Direct Directions Button */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${BUSINESS_INFO.googleMapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 z-20 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white text-[11px] font-semibold flex items-center gap-1.5 shadow-md"
                >
                  <span>Get Driving Directions</span>
                  <ExternalLink className="w-3 h-3 text-amber-400" />
                </a>
              </div>

              {/* Pan India & Global Service Coverage Breakdown */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold text-slate-300 block">
                  Service Delivery Zones:
                </span>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <strong className="text-amber-400 block">Sector 67 & Gurugram</strong>
                    <span className="text-[11px] text-slate-400">On-site consultation & Google 3-Pack Local SEO</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <strong className="text-cyan-400 block">Delhi NCR</strong>
                    <span className="text-[11px] text-slate-400">Noida, Delhi, Faridabad, Ghaziabad business funnels</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <strong className="text-emerald-400 block">Pan India</strong>
                    <span className="text-[11px] text-slate-400">Fast HTML/Blogger web systems & Smart QR Profiles</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    <strong className="text-orange-400 block">Global Clients</strong>
                    <span className="text-[11px] text-slate-400">Export B2B campaigns for USA, UAE, UK & Canada</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
