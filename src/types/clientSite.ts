export interface ClientSiteRecord {
  id: string;
  name: string;
  phone: string;
  businessName: string;
  businessCategory: string;
  aboutBusiness: string;
  location: string;
  pricing: string;
  photosLink?: string;
  uploadedImages: Array<{
    id: string;
    name: string;
    url: string;
    size: string;
    isLogo: boolean;
  }>;
  slug: string;
  credits: number;
  createdAt: string;
  validUntil: string;
  status: 'active' | 'expired';
  keywords: string[];
  metaDescription: string;
  pageTitle: string;
  schemaMarkup: Record<string, any>;
  transactions: Array<{
    id: string;
    planName: string;
    amount: number;
    credits: number;
    utr: string;
    date: string;
    status: 'verified';
  }>;
}

export interface PricingPlan {
  id: string;
  column: number;
  title: string;
  subtitle: string;
  quoteText: 'Inquire Now' | 'Get Quote';
  credits: number;
  validityDays: number;
  validityLabel: string;
  buttonLabel: 'Get Now' | 'Inquire Now' | 'Get Quote';
  isFree?: boolean;
  isPopular?: boolean;
  isBestValue?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan_free_month',
    column: 1,
    title: 'First Month Free (100 Credits)',
    subtitle: 'Kickstart your business online with instant SEO',
    quoteText: 'Inquire Now',
    credits: 100,
    validityDays: 30,
    validityLabel: 'Strictly 1 Month (30 Days)',
    buttonLabel: 'Get Now',
    isFree: true,
    features: [
      '100 Free Platform Credits',
      'Valid Strictly for 1 Month (30 Days)',
      'Auto-SEO & Gurugram Geo-Targeting',
      'AI Search Schema.org JSON-LD',
      'Up to 1000 Words Business Profile',
      'Local Logo & Gallery Upload'
    ]
  },
  {
    id: 'plan_100_1m',
    column: 2,
    title: 'Buy 100 Credits for 1 Month',
    subtitle: 'Standard monthly renewal and active hosting',
    quoteText: 'Get Quote',
    credits: 100,
    validityDays: 30,
    validityLabel: '30 Days Extension',
    buttonLabel: 'Inquire Now',
    features: [
      '100 Fresh Credits Added',
      '+30 Days Active Hosting & SEO',
      'Direct UPI Routing (singhjswinder-5@okicici)',
      'Guaranteed Active Subdomain / Webpage',
      'Priority WhatsApp Support',
      'Instant UTR Verification'
    ]
  },
  {
    id: 'plan_600_6m',
    column: 3,
    title: 'Buy 600 Credits for 6 Months',
    subtitle: 'Half-yearly uninterrupted online visibility',
    quoteText: 'Get Quote',
    credits: 600,
    validityDays: 180,
    validityLabel: '180 Days (6 Months)',
    buttonLabel: 'Get Quote',
    isPopular: true,
    features: [
      '600 Platform Credits',
      '+180 Days Continuous Hosting & SEO',
      'Direct UPI Routing (singhjswinder-5@okicici)',
      'Priority Half-Yearly Continuity',
      'Quarterly Local Keyword Optimization',
      'Instant Auto-Reactivation'
    ]
  },
  {
    id: 'plan_1100_1y',
    column: 4,
    title: 'Buy 1100 Credits for 1 Year',
    subtitle: 'Annual enterprise presence with bonus credits',
    quoteText: 'Get Quote',
    credits: 1100,
    validityDays: 365,
    validityLabel: '365 Days (1 Full Year)',
    buttonLabel: 'Inquire Now',
    isBestValue: true,
    features: [
      '1,100 Credits (Includes 100 Bonus Credits)',
      '+365 Days Premium Guaranteed Hosting',
      'Direct UPI Routing (singhjswinder-5@okicici)',
      'Annual Priority Support & Updates',
      'Dedicated Founder Consultation',
      'Google My Business & Map Sync'
    ]
  }
];

export const UPI_CONFIG = {
  vpa: 'singhjswinder-5@okicici',
  name: 'JB Digital Marketing',
  founderPhone: '+91 8287876038',
  founderWhatsApp: '918287876038',
  founderEmail: 'turnkeyeventsmanagement@gmail.com'
};
