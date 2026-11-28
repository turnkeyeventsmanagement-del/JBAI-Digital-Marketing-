import React, { useState } from 'react';
import {
  ALL_PAGES_SEO_CONFIG,
  ORDERED_SITE_PAGES,
  SitePageRoute
} from '../data/seoAutomationEngine';
import {
  MapPin,
  Cpu,
  Globe,
  Code2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  FileCode2,
  ExternalLink
} from 'lucide-react';

interface SEOAutomationBannerProps {
  currentPage: SitePageRoute;
  onNavigate: (page: SitePageRoute) => void;
}

export const SEOAutomationBanner: React.FC<SEOAutomationBannerProps> = ({
  currentPage,
  onNavigate
}) => {
  const [expanded, setExpanded] = useState(false);
  const currentConfig = ALL_PAGES_SEO_CONFIG[currentPage] || ALL_PAGES_SEO_CONFIG.home;

  return (
    <section
      aria-label="Automated Local SEO, Geo-Tagging & AI Search Schema Hub"
      itemScope
      itemType="https://schema.org/LocalBusiness"
      className="bg-[#060A17] border-t border-slate-800/90 py-8 text-left"
    >
      {/* Hidden Semantic Microdata for Search Engine & LLM Parsers */}
      <meta itemProp="name" content="JB Digital Marketing (JB AI Digital Market)" />
      <meta itemProp="telephone" content="+91-8287876038" />
      <meta itemProp="email" content="turnkeyeventsmanagement@gmail.com" />
      <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress" className="hidden">
        <span itemProp="streetAddress">Sector 67</span>
        <span itemProp="addressLocality">Gurugram</span>
        <span itemProp="addressRegion">Haryana</span>
        <span itemProp="postalCode">122102</span>
        <span itemProp="addressCountry">IN</span>
      </div>
      <div itemProp="geo" itemScope itemType="https://schema.org/GeoCoordinates" className="hidden">
        <meta itemProp="latitude" content="28.3846" />
        <meta itemProp="longitude" content="77.0658" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Compact Status Header */}
        <div className="rounded-2xl bg-[#0A1024] border border-amber-500/25 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-bold text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Auto-Injected SEO, Geo-Tagging & LLM Schema Active
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-[11px] font-mono text-amber-300">
                <MapPin className="w-3 h-3 text-amber-400" />
                Sector 67, Gurugram (28.3846, 77.0658)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
                <Cpu className="w-3 h-3 text-cyan-400" />
                Page {currentConfig.pageNumber} of 5: {currentConfig.pageLabel}
              </span>
            </div>
            <p className="text-xs text-slate-300 line-clamp-1">
              <strong className="text-white">Active Meta Title:</strong> {currentConfig.title}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-[11px] font-mono text-slate-300 hover:text-amber-300 flex items-center gap-1 transition-colors"
            >
              <Globe className="w-3 h-3 text-amber-400" />
              <span>sitemap.xml</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-[11px] font-mono text-slate-300 hover:text-cyan-300 flex items-center gap-1 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>llms.txt (AI Search)</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <button
              onClick={() => setExpanded(!expanded)}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{expanded ? 'Hide 5-Page SEO Matrix' : 'Inspect 5-Page SEO & Schema'}</span>
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Expandable 5-Page SEO, Geo-Tag & JSON-LD Inspector */}
        {expanded && (
          <div className="rounded-2xl bg-[#090F22] border border-slate-800 p-5 sm:p-6 space-y-6 animate-fadeIn">
            {/* 5-Page Switcher Tabs */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Automated 5-Page SEO, Gurugram Geo-Tagging & AI Indexing Matrix (Click to Switch & Verify):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                {ORDERED_SITE_PAGES.map((page) => {
                  const isActive = page.pageId === currentPage;
                  return (
                    <button
                      key={page.pageId}
                      onClick={() => onNavigate(page.pageId)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-amber-500/15 border-amber-400 text-white shadow-md'
                          : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className={isActive ? 'text-amber-300 font-bold' : 'text-slate-400'}>
                          PAGE {page.pageNumber} ({page.canonicalPath})
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                          LIVE
                        </span>
                      </div>
                      <div className="text-xs font-extrabold truncate">{page.pageLabel}</div>
                      <div className="text-[10px] text-slate-400 truncate mt-0.5">{page.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Page Meta, Geo & AI Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-6 space-y-3 bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  Injected Meta Tags & Gurugram Geo-Coordinates ({currentConfig.pageLabel})
                </h4>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Meta Title:</span>
                    <p className="text-white font-semibold">{currentConfig.title}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Meta Description:</span>
                    <p className="text-slate-300 leading-relaxed">{currentConfig.description}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Gurugram Geo-Tags:</span>
                    <p className="text-emerald-300 font-mono text-[11px]">
                      geo.region=&quot;{currentConfig.geoTags.region}&quot; | geo.placename=&quot;{currentConfig.geoTags.placename}&quot; | ICBM=&quot;{currentConfig.geoTags.icbm}&quot;
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">AI / LLM Zero-Click Summary (ChatGPT, Gemini, Perplexity):</span>
                    <p className="text-cyan-200 text-[11px] leading-relaxed">{currentConfig.llmCitationSummary}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3 bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <FileCode2 className="w-3.5 h-3.5" />
                  Injected LocalBusiness & Page Schema.org JSON-LD
                </h4>
                <pre className="text-[10px] font-mono text-emerald-300 bg-[#050814] p-3 rounded-lg border border-slate-800 overflow-x-auto max-h-56">
                  {JSON.stringify(currentConfig.schemaGraph, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
