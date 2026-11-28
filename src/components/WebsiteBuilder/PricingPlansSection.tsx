import React from 'react';
import { Check, Sparkles, Zap, ShieldCheck, Gift, Clock, CreditCard } from 'lucide-react';
import { PRICING_PLANS, PricingPlan } from '../../types/clientSite';

interface PricingPlansSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
  onGetFreePlan?: () => void;
  activePlanId?: string;
}

export const PricingPlansSection: React.FC<PricingPlansSectionProps> = ({
  onSelectPlan,
  onGetFreePlan,
  activePlanId
}) => {
  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
          <CreditCard className="w-3.5 h-3.5" />
          Automated Credit & Renewal System
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Flexible Credit & Hosting Tiers
        </h2>
        <p className="text-sm text-slate-300 max-w-2xl mx-auto">
          Start with 100 credits for 30 days, or choose a credit renewal plan for uninterrupted local SEO ranking and continuous hosting.
        </p>
      </div>

      {/* 4-Column Credit Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {PRICING_PLANS.map((plan) => {
          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                plan.isPopular
                  ? 'bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#0A1128] border-2 border-amber-400 shadow-xl shadow-amber-500/10 scale-[1.02]'
                  : plan.isBestValue
                  ? 'bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#0A1128] border-2 border-emerald-400 shadow-xl shadow-emerald-500/10'
                  : plan.isFree
                  ? 'bg-[#0F172A] border border-blue-500/40 shadow-lg'
                  : 'bg-[#0F172A] border border-slate-700/80 hover:border-slate-500 shadow-lg'
              }`}
            >
              {/* Badge for Popular or Best Value */}
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-black text-[11px] tracking-wide uppercase shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 fill-slate-950" />
                  Most Popular Tier
                </div>
              )}
              {plan.isBestValue && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-[11px] tracking-wide uppercase shadow-md flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-slate-950" />
                  Best Value (100 Bonus Credits)
                </div>
              )}
              {plan.isFree && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-blue-600 text-white font-black text-[11px] tracking-wide uppercase shadow-md flex items-center gap-1">
                  <Gift className="w-3 h-3" />
                  Welcome Allocation
                </div>
              )}

              {/* Column Content */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Tier {plan.column}
                  </span>
                  <h3 className="text-lg font-extrabold text-white leading-tight">
                    {plan.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed min-h-[32px]">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Inquire Now / Get Quote Display (No Pricing Shown) */}
                <div className="py-2 border-y border-slate-800/80">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-black text-amber-400">
                      {plan.quoteText}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      • {plan.validityDays === 30 ? '1 Month' : plan.validityDays === 180 ? '6 Months' : '1 Year'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                    <span className="px-2 py-0.5 rounded-md bg-amber-400/10 text-amber-300 font-bold border border-amber-400/20">
                      ⚡ {plan.credits} Credits
                    </span>
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {plan.validityLabel}
                    </span>
                  </div>
                </div>

                {/* Feature Bullet Points */}
                <ul className="space-y-2.5 pt-2 text-xs text-slate-300">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call-To-Action Button */}
              <div className="pt-6 mt-4 border-t border-slate-800">
                {plan.isFree ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (onGetFreePlan) {
                        onGetFreePlan();
                      } else {
                        onSelectPlan(plan);
                      }
                    }}
                    className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Gift className="w-4 h-4" />
                    Get Now
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan)}
                    className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    {plan.buttonLabel}
                  </button>
                )}
                <div className="text-center mt-2">
                  <span className="text-[10px] text-slate-400">
                    {plan.isFree ? 'No credit card required • Instant activation' : 'Secure UPI checkout on tap'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>
            <strong>Secure UPI Transaction Assurance:</strong> All payments routed securely with instant credit top-up.
          </span>
        </div>
        <div className="text-slate-400 text-xs">
          Support: <a href="tel:+918287876038" className="text-amber-400 font-semibold hover:underline">+91 8287876038</a>
        </div>
      </div>
    </div>
  );
};
