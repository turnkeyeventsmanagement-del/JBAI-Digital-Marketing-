import React, { useState, useEffect } from 'react';
import { CreditCard, Sparkles } from 'lucide-react';
import { PricingPlansSection } from '../components/WebsiteBuilder/PricingPlansSection';
import { UpiPaymentModal } from '../components/WebsiteBuilder/UpiPaymentModal';
import { PricingPlan, ClientSiteRecord } from '../types/clientSite';

interface PlansAndPackagesPageProps {
  onNavigate: (page: any) => void;
}

export const PlansAndPackagesPage: React.FC<PlansAndPackagesPageProps> = ({ onNavigate }) => {
  const [currentSite, setCurrentSite] = useState<ClientSiteRecord | null>(null);
  const [selectedUpiPlan, setSelectedUpiPlan] = useState<PricingPlan | null>(null);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);

  const fetchLatestSite = async () => {
    try {
      const res = await fetch('/api/client-site/list');
      const data = await res.json();
      if (data.success && Array.isArray(data.sites) && data.sites.length > 0) {
        setCurrentSite(data.sites[0]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLatestSite();
  }, []);

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedUpiPlan(plan);
  };

  const handleGetFreePlan = () => {
    onNavigate('builder');
  };

  const handlePaymentSuccess = (updatedSite: ClientSiteRecord) => {
    setCurrentSite(updatedSite);
    setSaveSuccessMessage(`✅ Payment Verified! New balance: ${updatedSite.credits} Credits. Valid until ${new Date(updatedSite.validUntil).toLocaleDateString('en-IN')}.`);
    setTimeout(() => setSaveSuccessMessage(null), 6000);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <CreditCard className="w-4 h-4 text-amber-400" />
          <span>Flexible Hosting & Credit Tiers</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Plans & Packages
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Choose a credit plan to keep your website live and maintain local SEO ranking in Gurugram & Pan India.
        </p>
      </div>

      {saveSuccessMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs max-w-2xl mx-auto text-center">
          {saveSuccessMessage}
        </div>
      )}

      {/* Pricing Plans Tiers */}
      <div id="pricing-tiers-grid">
        <PricingPlansSection
          onSelectPlan={handleSelectPlan}
          onGetFreePlan={handleGetFreePlan}
        />
      </div>

      {/* UPI Payment Modal (Opens only when a plan button is tapped) */}
      {selectedUpiPlan && (
        <UpiPaymentModal
          plan={selectedUpiPlan}
          onClose={() => setSelectedUpiPlan(null)}
          currentSite={currentSite}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
};
