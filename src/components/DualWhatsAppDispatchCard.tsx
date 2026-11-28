import React, { useState } from 'react';
import {
  DualWhatsAppAutomationResult,
  launchWhatsAppLinkSafely
} from '../utils/whatsappAutomation';
import {
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  UserCheck,
  HeartHandshake,
  Sparkles,
  Phone
} from 'lucide-react';

interface DualWhatsAppDispatchCardProps {
  automation: DualWhatsAppAutomationResult;
  clientName: string;
  onReset?: () => void;
  compact?: boolean;
}

export const DualWhatsAppDispatchCard: React.FC<DualWhatsAppDispatchCardProps> = ({
  automation,
  clientName,
  onReset,
  compact = false
}) => {
  const [copiedOwner, setCopiedOwner] = useState(false);
  const [copiedClient, setCopiedClient] = useState(false);

  const copyOwnerMsg = () => {
    navigator.clipboard.writeText(automation.ownerMessageText);
    setCopiedOwner(true);
    setTimeout(() => setCopiedOwner(false), 2000);
  };

  const copyClientMsg = () => {
    navigator.clipboard.writeText(automation.clientThankYouMessageText);
    setCopiedClient(true);
    setTimeout(() => setCopiedClient(false), 2000);
  };

  const triggerBothMessages = () => {
    launchWhatsAppLinkSafely(automation.ownerWhatsAppUrl);
    setTimeout(() => {
      launchWhatsAppLinkSafely(automation.clientThankYouWhatsAppUrl);
    }, 600);
  };

  return (
    <div
      className={`rounded-2xl bg-gradient-to-b from-[#0C1536] via-[#091026] to-[#060A17] border border-emerald-500/40 ${
        compact ? 'p-4 space-y-4' : 'p-6 sm:p-8 space-y-6'
      } text-left shadow-2xl`}
    >
      {/* Header Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
              Dual WhatsApp Lead Automation Triggered
            </span>
            <h4 className="text-base sm:text-xl font-black text-white">
              Thank You, {clientName || 'Valued Client'}! (Ref: {automation.referenceId})
            </h4>
          </div>
        </div>

        <button
          type="button"
          onClick={triggerBothMessages}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20 hover:brightness-105 transition-all cursor-pointer shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Dispatch Both WhatsApp Messages</span>
        </button>
      </div>

      {/* Two Pre-Formatted WhatsApp Messages Side by Side */}
      <div className={`grid grid-cols-1 ${compact ? ' gap-3' : 'lg:grid-cols-2 gap-5'}`}>
        {/* MESSAGE 1: To Business Owner */}
        <div className="rounded-2xl bg-[#070B19] border border-amber-500/35 p-4 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                1. Message to Business Owner
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                To: {automation.ownerPhone}
              </span>
            </div>

            <p className="text-[11px] text-slate-400">
              Contains client&apos;s name, contact details, selected items &amp; requirements for Founder Gurvinder Singh Barmi.
            </p>

            <pre className="text-[11px] font-sans text-slate-200 bg-slate-900/90 border border-slate-800 rounded-xl p-3 whitespace-pre-wrap max-h-40 overflow-y-auto leading-relaxed">
              {automation.ownerMessageText}
            </pre>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <a
              href={automation.ownerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shadow-md transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
              <span>Send to Business Owner WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={copyOwnerMsg}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs cursor-pointer"
              title="Copy Owner WhatsApp Message"
            >
              {copiedOwner ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* MESSAGE 2: Thank You Confirmation to Client's WhatsApp */}
        <div className="rounded-2xl bg-[#070B19] border border-emerald-500/35 p-4 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                <HeartHandshake className="w-3.5 h-3.5 text-emerald-400" />
                2. &apos;Thank You&apos; Message to Client
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                To: {automation.clientPhoneNormalized}
              </span>
            </div>

            <p className="text-[11px] text-slate-400">
              Professional &apos;Thank You&apos; confirmation receipt sent directly to the client&apos;s WhatsApp number.
            </p>

            <pre className="text-[11px] font-sans text-slate-200 bg-slate-900/90 border border-slate-800 rounded-xl p-3 whitespace-pre-wrap max-h-40 overflow-y-auto leading-relaxed">
              {automation.clientThankYouMessageText}
            </pre>
          </div>

          <div className="pt-2 flex items-center gap-2">
            <a
              href={automation.clientThankYouWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 font-black text-xs flex items-center justify-center gap-1.5 shadow-md transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-300" />
              <span>Send &apos;Thank You&apos; to Client WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={copyClientMsg}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs cursor-pointer"
              title="Copy Client Thank You Message"
            >
              {copiedClient ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 text-xs">
        <a
          href="tel:+918287876038"
          className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Direct Helpline: +91 8287876038 (Sector 67, Gurugram)</span>
        </a>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
          >
            Submit Another Enquiry / Checkout
          </button>
        )}
      </div>
    </div>
  );
};
