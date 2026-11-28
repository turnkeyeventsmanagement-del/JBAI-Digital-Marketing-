import React from 'react';
import { TrendingUp, Sparkles } from 'lucide-react';

interface CaseStudiesAndReviewsProps {
  onOpenInquiry: (casePrefill?: string) => void;
}

export const CaseStudiesAndReviews: React.FC<CaseStudiesAndReviewsProps> = ({ onOpenInquiry }) => {
  return (
    <section className="py-20 bg-[#070B19] relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <TrendingUp className="w-3.5 h-3.5" />
            Client Results
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Client Results & <span className="gold-gradient-text">Success Stories</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Real outcomes delivered for businesses across Sector 67 Gurugram, Pan India, and global markets.
          </p>
        </div>

        {/* Placeholder Box */}
        <div className="mt-12 max-w-xl mx-auto rounded-2xl bg-gradient-to-b from-slate-900 to-[#0A1126] border border-amber-500/30 p-8 shadow-xl">
          <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-white mb-2">Client Results</h3>
          <p className="text-slate-300 text-sm">
            Real client results coming soon.
          </p>
        </div>

      </div>
    </section>
  );
};
