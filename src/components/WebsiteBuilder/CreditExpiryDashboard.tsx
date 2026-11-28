import React, { useState } from 'react';
import { 
  CreditCard, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCw, 
  MessageCircle, 
  PlusCircle, 
  ShieldAlert, 
  Calendar,
  Sparkles,
  Zap
} from 'lucide-react';
import { ClientSiteRecord, UPI_CONFIG } from '../../types/clientSite';

interface CreditExpiryDashboardProps {
  currentSite: ClientSiteRecord | null;
  onOpenPricing: () => void;
  onRefreshSite: () => void;
  onSimulateExpiry?: () => void;
}

export const CreditExpiryDashboard: React.FC<CreditExpiryDashboardProps> = ({
  currentSite,
  onOpenPricing,
  onRefreshSite,
  onSimulateExpiry
}) => {
  const [sendingAlert, setSendingAlert] = useState(false);
  const [alertSuccess, setAlertSuccess] = useState<string | null>(null);

  if (!currentSite) return null;

  const validUntilDate = new Date(currentSite.validUntil);
  const now = new Date();
  const diffTime = validUntilDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const isExpired = currentSite.status === 'expired' || diffDays <= 0;

  const handleSendRenewalAlert = async () => {
    setSendingAlert(true);
    setAlertSuccess(null);
    try {
      const res = await fetch('/api/client-site/renewal-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ siteId: currentSite.id })
      });
      const data = await res.json();
      if (data.success && data.whatsappUrl) {
        setAlertSuccess('Renewal notification prepared! Redirecting to WhatsApp...');
        window.open(data.whatsappUrl, '_blank');
      }
    } catch (err: any) {
      console.error('Failed to trigger renewal alert:', err);
    } finally {
      setSendingAlert(false);
      setTimeout(() => setAlertSuccess(null), 4000);
    }
  };

  return (
    <div className={`rounded-3xl p-6 border shadow-xl transition-all ${
      isExpired 
        ? 'bg-gradient-to-r from-rose-950/40 via-[#1C0E1A] to-[#0A1128] border-rose-500/50 shadow-rose-950/20' 
        : 'bg-gradient-to-r from-[#0A1128] via-[#102046] to-[#0A1128] border-blue-500/40 shadow-blue-950/20'
    }`}>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left Side: Status Info */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Client Profile Engine
            </span>
            <span className="text-slate-600">•</span>
            {isExpired ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                EXPIRED - Action Required
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ACTIVE & PUBLISHED
              </span>
            )}
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <span>{currentSite.businessName}</span>
              <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {currentSite.slug}.jbaidigitalmarket.com
              </span>
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              {isExpired ? (
                <span className="text-rose-300 font-semibold">
                  ⚠️ 1-Month free hosting term has completed. Active SEO visibility paused. Recharge via UPI ({UPI_CONFIG.vpa}) to renew.
                </span>
              ) : (
                <span>
                  Every new client receives <strong>100 free credits</strong> for 1 month (30 days). Publishing auto-expires when term ends.
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Center & Right: Credit Counter & Actions */}
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Credit Counter Pill */}
          <div className="bg-[#070B19] border border-slate-700 rounded-2xl px-5 py-3 text-center min-w-[130px]">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Credits Balance</span>
            <div className="text-2xl font-black text-amber-400 flex items-center justify-center gap-1">
              <Zap className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span>{currentSite.credits}</span>
            </div>
            <span className="text-[10px] text-slate-400 block">Platform Credits</span>
          </div>

          {/* Expiry Countdown Pill */}
          <div className={`rounded-2xl px-5 py-3 text-center min-w-[140px] border ${
            isExpired 
              ? 'bg-rose-950/40 border-rose-500/40 text-rose-300' 
              : 'bg-[#070B19] border-slate-700 text-slate-300'
          }`}>
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Validity Status</span>
            <div className={`text-sm font-black flex items-center justify-center gap-1 my-1 ${
              isExpired ? 'text-rose-400' : 'text-emerald-400'
            }`}>
              <Clock className="w-4 h-4" />
              <span>{isExpired ? 'Term Expired' : `${diffDays} Days Left`}</span>
            </div>
            <span className="text-[10px] text-slate-400 block truncate">
              Until {validUntilDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 min-w-[170px]">
            <button
              type="button"
              onClick={onOpenPricing}
              className="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              {isExpired ? 'Renew via UPI' : 'Buy More Credits'}
            </button>

            <button
              type="button"
              onClick={handleSendRenewalAlert}
              disabled={sendingAlert}
              className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>{sendingAlert ? 'Sending...' : 'Trigger WhatsApp Notice'}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Developer/Testing Simulation Bar */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500">Auto-Expiry Engine:</span>
          {alertSuccess && (
            <span className="text-emerald-400 text-xs font-semibold animate-pulse">
              ✓ {alertSuccess}
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRefreshSite}
            className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-[11px] font-medium flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            Refresh Status
          </button>
        </div>
      </div>

    </div>
  );
};
