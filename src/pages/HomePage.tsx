import React from 'react';
import { 
  Phone, 
  MessageCircle, 
  ArrowRight, 
  CheckCircle2, 
  Globe, 
  MapPin, 
  QrCode, 
  Send, 
  Palette, 
  Clock, 
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';
import { LeadInquiryForm } from '../components/LeadInquiryForm';
import { FAQSection } from '../components/FAQSection';

interface HomePageProps {
  onOpenInquiry: (servicePrefill?: string) => void;
  onNavigate: (page: 'home' | 'services' | 'creative' | 'builder' | 'contact') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenInquiry, onNavigate }) => {
  return (
    <div className="space-y-16 sm:space-y-24 bg-[#070B19] text-slate-100 pb-16">
      
      {/* 1. Short Hero Section */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden border-b border-slate-800/80">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            JB Digital Marketing • Sector 67, Gurugram
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.12]">
            Grow Your Business Online with <span className="gold-gradient-text">JB Digital Marketing</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            We help local businesses get more customers with fast websites, Google Maps visibility, digital visiting cards, and instant WhatsApp lead alerts.
          </p>

          {/* Main WhatsApp Button with Gentle Pulse & Call Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${BUSINESS_INFO.whatsappDefaultMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-extrabold text-base shadow-xl shadow-emerald-500/30 hover:brightness-110 transition-all transform hover:scale-105 animate-bounce-slow"
              style={{ animationDuration: '3s' }}
            >
              <MessageCircle className="w-6 h-6 fill-emerald-950" />
              <span>Chat on WhatsApp Now</span>
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 border-2 border-amber-500/60 text-amber-300 hover:text-white hover:bg-slate-800 text-base font-bold shadow-lg transition-all"
            >
              <Phone className="w-5 h-5 text-amber-400" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
          </div>

          <p className="text-xs text-slate-400 pt-2">
            Led by Gurvinder Singh Barmi • Serving Sector 67, Gurugram, Delhi NCR & Pan India
          </p>
        </div>
      </section>

      {/* 2. 3 Simple Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
            Easy & Hassle-Free
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            3 Simple Steps to Get Started
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            No technical knowledge required. We handle everything from setup to launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-3xl bg-gradient-to-b from-slate-900/90 to-[#0A1126] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-lg">
              01
            </div>
            <h3 className="text-xl font-bold text-white">Share Your Business Details</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Tell us your business name, services, and contact details via WhatsApp or our simple inquiry form.
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-b from-slate-900/90 to-[#0A1126] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-lg">
              02
            </div>
            <h3 className="text-xl font-bold text-white">We Build & Set Up Everything</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Our team sets up your fast website, Google Maps local SEO, digital visiting card, and WhatsApp alerts.
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-b from-slate-900/90 to-[#0A1126] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-lg">
              03
            </div>
            <h3 className="text-xl font-bold text-white">Receive Direct Inquiries</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Start receiving customer calls and WhatsApp messages directly on your phone every day.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Services as Icon Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
            Our Core Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Everything Your Business Needs Online
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Simple, effective tools designed to bring you more local customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Service 1: Website in 15 min */}
          <div className="rounded-3xl bg-[#090F24] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <Globe className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Website in 15 Min</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Get a professional, mobile-friendly single-page website ready in just 15 minutes to showcase your business.
            </p>
            <button
              onClick={() => onOpenInquiry('Website in 15 min')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 pt-2 cursor-pointer"
            >
              <span>Inquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 2: Google Maps / Local SEO */}
          <div className="rounded-3xl bg-[#090F24] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
              <MapPin className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Google Maps / Local SEO</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Optimize your Google Business Profile so local customers in Sector 67 and Gurugram find and call you first.
            </p>
            <button
              onClick={() => onOpenInquiry('Google Maps / Local SEO')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 pt-2 cursor-pointer"
            >
              <span>Inquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 3: QR Digital Card */}
          <div className="rounded-3xl bg-[#090F24] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
              <QrCode className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">QR Digital Card</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Replace paper cards with a scannable digital profile that saves your contact number and WhatsApp into customer phones instantly.
            </p>
            <button
              onClick={() => onOpenInquiry('QR Digital Card')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 pt-2 cursor-pointer"
            >
              <span>Inquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 4: WhatsApp CRM (built on Netlify) */}
          <div className="rounded-3xl bg-[#090F24] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
              <Send className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">WhatsApp CRM (built on Netlify)</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Automated message broadcast system built on Netlify that instantly sends lead alerts to your WhatsApp when someone fills your form.
            </p>
            <button
              onClick={() => onOpenInquiry('WhatsApp CRM')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 pt-2 cursor-pointer"
            >
              <span>Inquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 5: Poster Design */}
          <div className="rounded-3xl bg-[#090F24] border border-slate-800 p-8 text-left space-y-4 hover:border-amber-500/40 transition-all group md:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform">
              <Palette className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Poster Design</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Professional promotional flyers, festival banners, and social media graphics designed to attract attention and boost engagement.
            </p>
            <button
              onClick={() => onOpenInquiry('Poster Design')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 pt-2 cursor-pointer"
            >
              <span>Inquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. Portfolio / Client Results */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-b from-[#0C142E] to-[#090F24] border border-amber-500/30 p-8 sm:p-12 text-center space-y-4 shadow-xl">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
            Client Results & Portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Sample Digital Card Design
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Real client results coming soon.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenInquiry('Digital Profile Setup')}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
            >
              Get Your Digital Card
            </button>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <FAQSection />

      {/* 6. Contact / Lead Form */}
      <div id="contact" className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-8">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
            Get In Touch
          </span>
          <h2 className="text-3xl font-extrabold text-white">
            Contact JB Digital Marketing
          </h2>
          <p className="text-slate-300 text-sm">
            Fill out the form below or WhatsApp us directly for a free consultation.
          </p>
        </div>

        <LeadInquiryForm isModal={false} />
      </div>

    </div>
  );
};
