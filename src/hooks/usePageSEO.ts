import { useEffect } from 'react';
import {
  ALL_PAGES_SEO_CONFIG,
  AutomatedPageSEO,
  SitePageRoute
} from '../data/seoAutomationEngine';

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLdScript(id: string, schemaObject: Record<string, any>) {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObject, null, 2);
}

export function usePageSEO(currentPage: SitePageRoute): AutomatedPageSEO {
  const config = ALL_PAGES_SEO_CONFIG[currentPage] || ALL_PAGES_SEO_CONFIG.home;

  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://jbaidigitalmarket.com';
    const canonicalUrl = `${origin}${config.canonicalPath === '/' ? '/' : config.canonicalPath}`;

    // 1. Update Document Title
    document.title = config.title;

    // 2. Primary SEO Meta Tags
    upsertMetaTag('name', 'description', config.description);
    upsertMetaTag('name', 'keywords', config.keywords.join(', '));
    upsertMetaTag('name', 'author', 'Gurvinder Singh Barmi — JB Digital Marketing Sector 67 Gurugram');
    upsertCanonicalLink(canonicalUrl);

    // 3. Automated Gurugram Geo-Tagging Meta Tags across all 5 pages
    upsertMetaTag('name', 'geo.region', config.geoTags.region);
    upsertMetaTag('name', 'geo.placename', config.geoTags.placename);
    upsertMetaTag('name', 'geo.position', config.geoTags.position);
    upsertMetaTag('name', 'ICBM', config.geoTags.icbm);
    upsertMetaTag('name', 'city', config.geoTags.city);
    upsertMetaTag('name', 'state', config.geoTags.state);
    upsertMetaTag('name', 'postal-code', config.geoTags.postalCode);
    upsertMetaTag('name', 'country', config.geoTags.country);

    // 4. AI (LLM) & Search Engine Directives across all 5 pages
    upsertMetaTag('name', 'robots', config.aiDirectives.robots);
    upsertMetaTag('name', 'googlebot', config.aiDirectives.googlebot);
    upsertMetaTag('name', 'bingbot', config.aiDirectives.bingbot);
    upsertMetaTag('name', 'OAI-SearchBot', config.aiDirectives.oaiSearchBot);
    upsertMetaTag('name', 'GPTBot', config.aiDirectives.oaiSearchBot);
    upsertMetaTag('name', 'PerplexityBot', config.aiDirectives.perplexityBot);
    upsertMetaTag('name', 'Google-Extended', config.aiDirectives.googleExtended);
    upsertMetaTag('name', 'ClaudeBot', config.aiDirectives.claudeBot);
    upsertMetaTag('name', 'ai-search-optimized', 'true');
    upsertMetaTag('name', 'llm-citation-summary', config.llmCitationSummary);

    // 5. OpenGraph & Business Contact Metadata
    upsertMetaTag('property', 'og:type', 'business.business');
    upsertMetaTag('property', 'og:title', config.title);
    upsertMetaTag('property', 'og:description', config.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:site_name', 'JB Digital Marketing — Sector 67, Gurugram');
    upsertMetaTag('property', 'business:contact_data:street_address', config.geoTags.sector);
    upsertMetaTag('property', 'business:contact_data:locality', config.geoTags.city);
    upsertMetaTag('property', 'business:contact_data:region', config.geoTags.state);
    upsertMetaTag('property', 'business:contact_data:postal_code', config.geoTags.postalCode);
    upsertMetaTag('property', 'business:contact_data:country_name', config.geoTags.country);

    // 6. Twitter Cards
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', config.title);
    upsertMetaTag('name', 'twitter:description', config.description);

    // 7. Dynamic LocalBusiness + Page-Specific Schema.org JSON-LD injection
    upsertJsonLdScript('dynamic-page-jsonld', config.schemaGraph);
  }, [currentPage, config]);

  return config;
}
