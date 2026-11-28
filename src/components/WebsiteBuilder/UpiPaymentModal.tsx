import React, { useState, useEffect } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  CreditCard, 
  QrCode, 
  ShieldCheck, 
  ExternalLink, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MessageCircle,
  Loader2
} from 'lucide-react';
import QRCode from 'qrcode';
import { PricingPlan, UPI_CONFIG, ClientSiteRecord } from '../../types/clientSite';
import {
  DualWhatsAppAutomationResult,
  triggerDualWhatsAppAutomation
} from '../../utils/whatsappAutomation';
import { DualWhatsAppDispatchCard } from '../DualWhatsAppDispatchCard';

interface UpiPaymentModalProps {
  plan: PricingPlan | null;
  onClose: () => void;
  currentSite?: ClientSiteRecord | null;
  onPaymentSuccess: (updatedSite: ClientSiteRecord, txData: any) => void;
}

export const UpiPaymentModal: React.FC<UpiPaymentModalProps> = ({
  plan,
  onClose,
  currentSite,
  onPaymentSuccess
}) => {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [utrNumber, setUtrNumber] = useState('');
  const [clientPhone, setClientPhone] = useState(currentSite?.phone || '');
  const [clientName, setClientName] = useState(currentSite?.name || '');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const [successReceipt, setSuccessReceipt] = useState<{
    tx: any;
    site: ClientSiteRecord;
    whatsappUrl: string;
    dualAutomation: DualWhatsAppAutomationResult;
  } | null>(null);

  if (!plan) return null;

  const upiUri = `upi://pay?pa=${UPI_CONFIG.vpa}&pn=${encodeURIComponent(UPI_CONFIG.name)}&tn=${encodeURIComponent(`${plan.title} - ${currentSite?.businessName || 'Client'}`)}`;

  // Generate high-resolution QR code
  useEffect(() => {
    let isMounted = true;
    QRCode.toDataURL(upiUri, {
      width: 280,
      margin: 2,
      color: {
        dark: '#0A1128',
        light: '#FFFFFF'
      }
    })
      .then((url) => {
        if (isMounted) setQrCodeDataUrl(url);
      })
      .catch((err) => {
        console.error('Failed to generate QR code:', err);
      });

    return () => {
      isMounted = false;
    };
  }, [upiUri]);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(UPI_CONFIG.vpa);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleVerifyPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!utrNumber.trim() || utrNumber.trim().length < 4) {
      setVerificationError('Please enter a valid UPI UTR / Transaction Reference number (usually 12 digits).');
      return;
    }

    setIsVerifying(true);
    setVerificationError(null);

    try {
      const response = await fetch('/api/payment/upi-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          siteId: currentSite?.id || 'site_jbdc_demo',
          planId: plan.id,
          utr: utrNumber.trim(),
          credits: plan.credits,
          validityDays: plan.validityDays,
          clientPhone: clientPhone || currentSite?.phone,
          clientName: clientName || currentSite?.name
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to verify payment reference');
      }

      const resolvedName = clientName || currentSite?.name || 'Valued Client';
      const resolvedPhone = clientPhone || currentSite?.phone || '+91 8287876038';

      const dualResult = await triggerDualWhatsAppAutomation(
        {
          referenceId: data.transaction?.utr || utrNumber.trim().toUpperCase(),
          source: 'Plan / Credit Checkout',
          clientName: resolvedName,
          clientPhone: resolvedPhone,
          clientWhatsapp: resolvedPhone,
          companyOrCategory: currentSite?.businessName || resolvedName,
          location: currentSite?.location || 'Sector 67, Gurugram',
          selectedItems: [`${plan.title} (+${plan.credits} Credits)`],
          inquiryType: plan.quoteText,
          requirements: `UTR Ref: ${utrNumber.trim().toUpperCase()} — Activated +${plan.credits} Credits (${plan.validityLabel}).`
        },
        true
      );

      setSuccessReceipt({
        tx: data.transaction,
        site: data.site,
        whatsappUrl: data.whatsappReceiptUrl,
        dualAutomation: dualResult
      });

      onPaymentSuccess(data.site, data.transaction);
    } catch (err: any) {
      setVerificationError(err.message || 'Verification failed. Please re-check your UTR.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0F172A] border border-slate-700 rounded-3xl shadow-2xl overflow-hidden text-left flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0A1128] via-[#1C2D5A] to-[#0A1128] border-b border-slate-800 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base leading-tight">Inquire Now & Credit Activation</h3>
              <p className="text-[11px] text-amber-300 font-medium">Payee VPA: {UPI_CONFIG.vpa}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-sm">
          
          {successReceipt ? (
            /* Success Receipt Screen with Dual WhatsApp Automation */
            <div className="space-y-5 py-2 animate-in zoom-in-95 duration-200">
              <DualWhatsAppDispatchCard
                automation={successReceipt.dualAutomation}
                clientName={clientName || currentSite?.name || 'Valued Client'}
                compact={true}
              />

              {/* Receipt Details Card */}
              <div className="bg-[#0A1128] border border-slate-800 rounded-2xl p-4 text-xs space-y-2 text-left">
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Transaction ID (UTR):</span>
                  <span className="font-mono font-bold text-amber-300">{successReceipt.tx.utr}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Selected Tier:</span>
                  <span className="font-bold text-white">{plan.title}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Checkout Status:</span>
                  <span className="font-black text-emerald-400">Verified Quote</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Total Credits Available:</span>
                  <span className="font-extrabold text-white">⚡ {successReceipt.site.credits} Credits</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">New Validity Date:</span>
                  <span className="font-bold text-emerald-300">
                    {new Date(successReceipt.site.validUntil).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Back to Website Builder
              </button>
            </div>
          ) : (
            /* Step-by-Step Instructions */
            <>
              {/* Selected Plan Summary Banner */}
              <div className="bg-gradient-to-r from-blue-900/30 to-indigo-900/30 border border-blue-500/30 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono text-blue-400 font-bold uppercase block">Selected Tier</span>
                  <h4 className="font-black text-white text-base">{plan.title}</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    +{plan.credits} Credits • {plan.validityLabel}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-amber-400">{plan.quoteText}</span>
                  <span className="text-[11px] text-slate-400 block font-medium">Custom Quote</span>
                </div>
              </div>

              {/* Step 1: Scan QR or Copy UPI ID */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    1
                  </div>
                  <h5 className="font-extrabold text-white text-sm">
                    Inquire for Quote or Connect via UPI ID
                  </h5>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-[#0A1128] border border-slate-800 rounded-2xl p-4">
                  {/* QR Code Container */}
                  <div className="flex flex-col items-center justify-center bg-white p-3 rounded-xl border border-slate-200">
                    {qrCodeDataUrl ? (
                      <img
                        src={qrCodeDataUrl}
                        alt="UPI QR Code"
                        className="w-44 h-44 object-contain rounded-lg"
                      />
                    ) : (
                      <div className="w-44 h-44 flex items-center justify-center text-slate-400 text-xs">
                        <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                      </div>
                    )}
                    <span className="text-[10px] text-slate-700 font-bold mt-1 tracking-tight">
                      Scan with any UPI App (GPay / PhonePe / Paytm / BHIM)
                    </span>
                  </div>

                  {/* Manual Copy Details */}
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-slate-400 block mb-1">Registered Payee UPI ID:</span>
                      <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2">
                        <span className="font-mono font-bold text-amber-300 select-all text-xs truncate">
                          {UPI_CONFIG.vpa}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyUpi}
                          className="ml-auto p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                          title="Copy UPI ID"
                        >
                          {copiedUpi ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-1">Checkout Option:</span>
                      <a
                        href={`https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=${encodeURIComponent(`Hi Gurvinder Ji, I want to Get Quote / Inquire Now for: ${plan.title} (+${plan.credits} Credits)`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 rounded-xl px-3 py-2.5 text-emerald-300 font-extrabold text-xs transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Get Quote on WhatsApp</span>
                      </a>
                    </div>

                    {/* Mobile Direct App Intent */}
                    <a
                      href={upiUri}
                      className="block w-full py-2.5 px-3 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 text-center font-bold text-xs transition-colors cursor-pointer"
                    >
                      📱 Open Directly in Mobile UPI App
                    </a>
                  </div>
                </div>
              </div>

              {/* Step 2: Enter Transaction UTR / Ref Number */}
              <form onSubmit={handleVerifyPayment} className="space-y-4 pt-1">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    2
                  </div>
                  <h5 className="font-extrabold text-white text-sm">
                    Enter 12-Digit UPI Transaction / UTR Ref Number
                  </h5>
                </div>

                <div className="space-y-3 bg-[#0A1128] border border-slate-800 rounded-2xl p-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      UPI UTR / Reference No. <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      placeholder="e.g. 412389104829 or UPI-12345"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-sm placeholder:text-slate-500 focus:outline-none focus:border-blue-500 uppercase"
                    />
                    <span className="text-[10px] text-slate-400 block mt-1">
                      Visible in your UPI app payment receipt / message (e.g. Google Pay, PhonePe, Paytm).
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Client Phone (WhatsApp)
                      </label>
                      <input
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+91 8287876038"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1">
                        Business / Name
                      </label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Your Business Name"
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {verificationError && (
                    <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                      <span>{verificationError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isVerifying}
                    className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying UPI Transaction & Adding Credits...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        Confirm Payment & Add {plan.credits} Credits
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}

        </div>

        {/* Modal Footer Note */}
        <div className="px-6 py-3 bg-[#0A1128] border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between shrink-0">
          <span>Need help with UPI payment?</span>
          <a
            href={`https://wa.me/${UPI_CONFIG.founderWhatsApp}?text=Hello%2C%20need%20help%20with%20UPI%20recharge%20to%20${UPI_CONFIG.vpa}`}
            target="_blank"
            rel="noreferrer"
            className="text-amber-400 font-bold hover:underline flex items-center gap-1"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp Support
          </a>
        </div>

      </div>
    </div>
  );
};
