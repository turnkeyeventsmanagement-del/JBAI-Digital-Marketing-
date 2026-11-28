import React, { useState } from 'react';
import { Send, CheckCircle2, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwtRXKvVXvqWNtkA3mcpFyv07RQJQS6BZtwQjb2KkgaDcyBcth28t8aCpjI1JZ5TtKJpw/exec';

interface LeadInquiryFormProps {
  isModal?: boolean;
  onClose?: () => void;
  preselectedService?: string;
}

export const LeadInquiryForm: React.FC<LeadInquiryFormProps> = ({
  isModal = false,
  onClose,
  preselectedService
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(preselectedService || 'Website Builder');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const serviceOptions = [
    'Website Builder',
    'Local SEO',
    'QR Digital Profile',
    'WhatsApp Automation',
    'Google/Meta Ads'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validate 10-digit mobile number
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);

    try {
      // 1. POST JSON to SHEET_URL using fetch with mode: "no-cors" and header Content-Type "text/plain"
      await fetch(SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain'
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          interest,
          source: 'JB Digital site',
          sentTo: '918287876038'
        })
      });
    } catch (err) {
      console.warn('Sheet submission network notice:', err);
    } finally {
      setSubmitting(false);
      setSubmitted(true);

      // 2. Open https://wa.me/918287876038 with prefilled message containing name, interest and phone
      const waMsg = encodeURIComponent(
        `Hi, my name is ${name.trim()}. I am interested in ${interest}. My mobile number is ${cleanPhone}. Please connect with me for a free consultation.`
      );
      const waUrl = `https://wa.me/918287876038?text=${waMsg}`;
      window.open(waUrl, '_blank');
    }
  };

  const content = (
    <div className="text-left">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1 pb-3 border-b border-slate-800">
            <span className="text-xs uppercase font-mono tracking-wider text-amber-400 font-bold">
              Free Consultation & Quote
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Connect With Gurvinder Singh Barmi
            </h3>
            <p className="text-xs text-slate-300">
              Fill in your details below for instant WhatsApp routing and priority response.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Your Full Name <span className="text-amber-400">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ramesh Verma"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              10-Digit Mobile Number <span className="text-amber-400">*</span>
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="9876543210"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 font-mono"
            />
            <span className="text-[10px] text-slate-500 block mt-1">
              Enter 10-digit mobile number without country code (+91 added automatically)
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Service Interest <span className="text-amber-400">*</span>
            </label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
            >
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs">
              {errorMsg}
            </div>
          )}

          {/* Consent line */}
          <div className="text-[11px] text-slate-400 leading-relaxed pt-1">
            By continuing, you agree that JB Digital Marketing may contact you on WhatsApp/phone.
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.99] transition-all shadow-xl shadow-amber-500/25 cursor-pointer disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? 'Sending Request...' : 'Get Free Consultation on WhatsApp'}</span>
          </button>
        </form>
      ) : (
        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-[#0A1024] border border-emerald-500/40 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h4 className="text-xl font-extrabold text-white">Inquiry Sent Successfully!</h4>
            <p className="text-xs text-slate-300">
              We have opened WhatsApp to connect you directly with Gurvinder Singh Barmi.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/918287876038?text=${encodeURIComponent(`Hi, my name is ${name}. I am interested in ${interest}. My mobile is ${phone}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>Open WhatsApp Chat</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                if (isModal && onClose) onClose();
              }}
              className="px-4 py-3 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
        <div className="relative w-full max-w-md bg-[#090F24] border border-amber-500/30 rounded-3xl p-6 shadow-2xl">
          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          {content}
        </div>
      </div>
    );
  }

  return (
    <section id="inquiry" className="py-16 bg-[#070B19] relative border-b border-slate-800">
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-b from-[#0C142E] via-[#090F24] to-[#070B19] border border-amber-500/30 p-6 sm:p-8 shadow-2xl">
          {content}
        </div>
      </div>
    </section>
  );
};
