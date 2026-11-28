export interface ServiceItem {
  id: string;
  category: 'core' | 'branding' | 'operations';
  title: string;
  shortDesc: string;
  badge: string;
  iconName: string;
  deliverables: string[];
  techStack: string[];
  conversionImpact: string;
  recommendedFor: string;
}

export interface InquiryFormData {
  fullName: string;
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  scope: 'Gurugram' | 'Delhi NCR' | 'Pan India' | 'Global';
  services: string[];
  budget: string;
  requirements: string;
}

export interface CaseStudy {
  id: string;
  clientTitle: string;
  industry: string;
  location: string;
  challenge: string;
  solution: string;
  results: {
    label: string;
    value: string;
    increase: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  company: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
