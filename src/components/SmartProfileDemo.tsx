import React, { useState } from 'react';
import { QrCode, Phone, MessageCircle, Globe, Share2, Download, Check, Sparkles, UserCheck, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';

interface SmartProfileDemoProps {
  onOrderProfile: () => void;
}

export const SmartProfileDemo: React.FC<SmartProfileDemoProps> = ({ onOrderProfile }) => {
  const [profileName, setProfileName] = useState('Gurvinder Singh Barmi');
  const [businessName, setBusinessName] = useState('JB AI Digital Market');
  const [designation, setDesignation] = useState('Founder & Tech Lead');
  const [phoneNumber, setPhoneNumber] = useState('+91 8287876038');
  const [city, setCity] = useState('Sector 67, Gurugram');
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedContact, setSavedContact] = useState(false);

  // Generate SVG QR Code representation dynamically
  const profileUrl = `https://card.jbaidigitalmarket.com/${encodeURIComponent(profileName.toLowerCase().replace(/\s+/g, '-'))}`;

  const handleSimulateSaveContact = () => {
    // Generate simple vCard blob for instant download or notification
    const vcardData = `BEGIN:VCARD
VERSION:3.0
FN:${profileName}
ORG:${businessName}
TITLE:${designation}
TEL;TYPE=CELL:${phoneNumber}
ADR;TYPE=WORK:;;Sector 67;Gurugram;Haryana;122102;India
URL:${profileUrl}
END:VCARD`;

    const blob = new Blob([vcardData], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${profileName.replace(/\s+/g, '_')}_contact.vcf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setSavedContact(true);
    setTimeout(() => setSavedContact(false), 3000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <section id="smart-qr" className="py-20 bg-[#0A1024] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <QrCode className="w-3.5 h-3.5 text-cyan-400" />
            Feature In Focus: Smart Digital Profiles & QR Codes
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Stop Losing Leads With <span className="gold-gradient-text">Paper Business Cards</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Upgrade to a scannable digital profile. Anyone scanning your QR code or tapping your card can call you, WhatsApp you, save your full contact details into their phonebook with one click.
          </p>
        </div>

        {/* Interactive Workspace: Left Editor, Right Live Phone Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-12">
          
          {/* Left Column: Live Customizer */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="p-6 rounded-2xl bg-[#070D1E] border border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs uppercase font-bold text-amber-400 tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Live Digital Card Simulator
                </span>
                <span className="text-[11px] text-slate-400">Type below to see live preview</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Your Full Name</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Business / Brand Name</label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                    placeholder="Company or Clinic name"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Designation / Role</label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                    placeholder="Director / Specialist"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Contact / WhatsApp Number</label>
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
                    placeholder="+91 XXXXXXXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1">Location / City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  placeholder="e.g. Sector 67, Gurugram"
                />
              </div>

              <div className="pt-2 text-xs text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Unlimited updates anytime. No reprint costs when phone or address changes.</span>
              </div>
            </div>

            {/* Value checklist */}
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[10px]">1</div>
                <span>One-tap .vcf download saves directly into iOS & Android contact books</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[10px]">2</div>
                <span>Direct WhatsApp button opens pre-filled greeting message</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[10px]">3</div>
                <span>Print QR on packaging, acrylic counter standees, or name badges</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOrderProfile}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-black text-xs sm:text-sm hover:brightness-105 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                Order Your Custom Smart QR Profile
              </button>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(`Hi Gurvinder Ji, I want to create a Smart Digital Profile and QR Code for my business: ${businessName}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Realistic Mobile Phone Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[340px] rounded-[36px] p-3 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 shadow-2xl border-4 border-slate-700 glow-gold">
              
              {/* Phone Speaker Notch */}
              <div className="w-24 h-4 bg-slate-950 rounded-full mx-auto mb-2 flex items-center justify-center">
                <div className="w-8 h-1 bg-slate-800 rounded-full" />
              </div>

              {/* Phone Screen Canvas */}
              <div className="rounded-[28px] bg-[#070B19] p-5 text-center space-y-4 border border-slate-800 overflow-hidden relative">
                
                {/* Background glow in card */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-amber-500/20 blur-2xl rounded-full pointer-events-none" />

                {/* Avatar / Monogram */}
                <div className="relative mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 via-amber-500 to-orange-500 p-0.5 shadow-lg shadow-amber-500/30">
                  <div className="w-full h-full rounded-full bg-[#091024] flex items-center justify-center font-black text-amber-400 text-lg">
                    {profileName ? profileName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'JB'}
                  </div>
                </div>

                {/* Profile Identity Details */}
                <div className="space-y-0.5">
                  <div className="flex items-center justify-center gap-1">
                    <h4 className="text-base font-extrabold text-white">
                      {profileName || 'Your Name'}
                    </h4>
                    <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                  <p className="text-xs text-amber-400 font-semibold">{designation || 'Your Designation'}</p>
                  <p className="text-[11px] text-slate-400 font-medium">{businessName || 'Your Company'}</p>
                  <p className="text-[10px] text-slate-500">{city || 'Location'}</p>
                </div>

                {/* Interactive Dynamic QR Code Box */}
                <div className="p-3 bg-white rounded-2xl mx-auto w-36 h-36 flex flex-col items-center justify-center shadow-lg">
                  <svg className="w-28 h-28" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* SVG Stylized QR Matrix */}
                    <rect x="5" y="5" width="28" height="28" rx="4" fill="#0B132B" />
                    <rect x="9" y="9" width="20" height="20" rx="2" fill="white" />
                    <rect x="13" y="13" width="12" height="12" rx="2" fill="#0B132B" />

                    <rect x="67" y="5" width="28" height="28" rx="4" fill="#0B132B" />
                    <rect x="71" y="9" width="20" height="20" rx="2" fill="white" />
                    <rect x="75" y="13" width="12" height="12" rx="2" fill="#0B132B" />

                    <rect x="5" y="67" width="28" height="28" rx="4" fill="#0B132B" />
                    <rect x="9" y="71" width="20" height="20" rx="2" fill="white" />
                    <rect x="13" y="75" width="12" height="12" rx="2" fill="#0B132B" />

                    {/* Data modules */}
                    <circle cx="50" cy="20" r="3" fill="#D97706" />
                    <circle cx="40" cy="30" r="3" fill="#0B132B" />
                    <circle cx="60" cy="30" r="3" fill="#0B132B" />
                    <circle cx="50" cy="40" r="3" fill="#0B132B" />
                    <circle cx="35" cy="50" r="3" fill="#0B132B" />
                    <circle cx="50" cy="50" r="4" fill="#F59E0B" />
                    <circle cx="65" cy="50" r="3" fill="#0B132B" />
                    <circle cx="40" cy="65" r="3" fill="#0B132B" />
                    <circle cx="50" cy="65" r="3" fill="#0B132B" />
                    <circle cx="60" cy="65" r="3" fill="#0B132B" />
                    <circle cx="45" cy="80" r="3" fill="#D97706" />
                    <circle cx="55" cy="80" r="3" fill="#0B132B" />
                    <circle cx="75" cy="50" r="3" fill="#0B132B" />
                    <circle cx="85" cy="65" r="3" fill="#0B132B" />
                    <circle cx="75" cy="80" r="3" fill="#0B132B" />
                    <circle cx="85" cy="80" r="3" fill="#0B132B" />
                  </svg>
                  <span className="text-[9px] font-bold text-slate-800 tracking-tight mt-0.5">
                    SCAN TO CONNECT
                  </span>
                </div>

                {/* Instant Action Phone Buttons */}
                <div className="space-y-2 pt-1">
                  {/* Save Contact to Phone Button */}
                  <button
                    onClick={handleSimulateSaveContact}
                    className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20 hover:brightness-105 active:scale-95 transition-all cursor-pointer"
                  >
                    {savedContact ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />
                        <span>Saved to Contacts!</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5 text-slate-950" />
                        <span>Save Contact (.vcf)</span>
                      </>
                    )}
                  </button>

                  {/* Dual Call & WhatsApp */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <a
                      href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                      className="py-2 px-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-semibold flex items-center justify-center gap-1 hover:border-amber-400 transition-colors"
                    >
                      <Phone className="w-3 h-3 text-amber-400" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={`https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${profileName}, got your Smart Digital Card!`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold flex items-center justify-center gap-1 hover:bg-emerald-500/30 transition-colors"
                    >
                      <MessageCircle className="w-3 h-3 fill-emerald-300" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  {/* Share Link */}
                  <button
                    onClick={handleCopyLink}
                    className="w-full py-1.5 text-[11px] text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3 h-3" />
                    <span>{copiedLink ? 'Link Copied to Clipboard!' : 'Copy Digital Profile Link'}</span>
                  </button>
                </div>

                {/* Footer Brand Credit */}
                <div className="text-[9px] text-slate-600 pt-1">
                  Powered by JB Digital Marketing • Sector 67 Gurugram
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
