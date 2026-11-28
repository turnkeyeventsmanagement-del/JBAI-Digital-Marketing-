import React, { useState } from 'react';
import { 
  Globe, 
  MapPin, 
  QrCode, 
  Send, 
  Palette, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  PhoneCall, 
  MessageCircle,
  ExternalLink,
  Layers,
  Cpu
} from 'lucide-react';
import { SERVICES_DATA, BUSINESS_INFO } from '../data/servicesData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenInquiry: (servicePrefill?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenInquiry }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'core' | 'branding' | 'operations'>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-6 h-6 text-amber-400" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-orange-400" />;
      case 'QrCode': return <QrCode className="w-6 h-6 text-cyan-400" />;
      case 'Send': return <Send className="w-6 h-6 text-teal-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-rose-400" />;
      case 'FileText': return <FileText className="w-6 h-6 text-yellow-400" />;
      default: return <Sparkles className="w-6 h-6 text-amber-400" />;
    }
  };

  const filteredServices = SERVICES_DATA.filter((srv) => {
    if (activeTab === 'all') return true;
    return srv.category === activeTab;
  });

  return (
    <section id="services" className="py-20 bg-[#070B19] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Cpu className="w-3.5 h-3.5" />
            End-to-End Technical Operations & Marketing
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Comprehensive Growth Services by <span className="gold-gradient-text">JB Digital Marketing</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            We engineer high-performance digital assets that turn cold search traffic into booked calls and paid orders. Based in Sector 67, Gurugram, deploying Pan-India and internationally.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            All Offerings ({SERVICES_DATA.length})
          </button>
          <button
            onClick={() => setActiveTab('core')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'core'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            Core Web, Local SEO & QR
          </button>
          <button
            onClick={() => setActiveTab('branding')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'branding'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            Branding, GenAI & Content
          </button>
          <button
            onClick={() => setActiveTab('operations')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'operations'
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            Automated Netlify CRM
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-[#0A1126] border border-slate-800/90 hover:border-amber-500/50 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10 text-left"
            >
              <div className="space-y-4">
                {/* Header: Icon + Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="text-[11px] font-bold tracking-wide uppercase px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    {service.badge}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Deliverables Checklist */}
                <div className="pt-2 space-y-2 border-t border-slate-800/70">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">
                    Key Deliverables:
                  </div>
                  <ul className="space-y-1.5">
                    {service.deliverables.slice(0, 4).map((del, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Tags */}
                <div className="pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {service.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-800/60 text-slate-400 border border-slate-700/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Conversion Impact Badge */}
                <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/20 text-[11px] text-amber-200">
                  <span className="font-bold text-amber-400">Impact: </span>
                  {service.conversionImpact}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-5 mt-4 border-t border-slate-800/80 flex items-center gap-2">
                <button
                  onClick={() => onOpenInquiry(service.title)}
                  className="flex-1 py-2 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(`Hi Gurvinder Ji, I want to book the service: ${service.title} with JB Digital Marketing.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/40 transition-colors"
                  title="Discuss on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 fill-emerald-400" />
                </a>

                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition-colors"
                  title="Call Founder Directly"
                >
                  <PhoneCall className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Callout Banner */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-[#0C1533] via-[#111C44] to-[#171638] border border-amber-500/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-2">
            <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">
              Need a Custom Multi-Service Growth Package?
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Combine Web Optimization + Local SEO + Smart QR Cards + CRM
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Streamline your entire digital growth by combining all operations into a unified package. Gurvinder Singh Barmi personally designs and oversees execution for your brand.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="px-5 py-2.5 rounded-xl bg-slate-900 border border-amber-500/50 text-amber-300 font-bold text-xs sm:text-sm hover:bg-slate-800 transition-colors flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>Call +91 8287876038</span>
            </a>
            <button
              onClick={() => onOpenInquiry('Custom All-in-One Growth Bundle')}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm transition-colors cursor-pointer shadow-lg shadow-amber-500/20"
            >
              Get Quote
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
