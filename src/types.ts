export type Language = 'ru' | 'uz' | 'en';
export interface LocalizedString {
  ru: string;
  uz: string;
  en: string;
}

export interface LocalizedStringList {
  ru: string[];
  uz: string[];
  en: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: string;
  phone?: string;
  companyName?: string;
  bio?: string;
  createdAt: string;
  bookmarks?: string[];
  inquiries?: {
    id: string;
    productId: string;
    productTitle: string;
    status: 'pending' | 'processing' | 'completed';
    createdAt: string;
  }[];
}

export interface Product {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  detailedDescription: LocalizedString;
  category: 'erp' | 'crm' | 'hr' | 'accounting' | 'warehouse' | 'telegram-bot' | 'website' | 'mobile-app' | 'other';
  priceMin: number;
  priceMax: number;
  priceFormatted: LocalizedString;
  tags: string[];
  features: LocalizedStringList;
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  title: LocalizedString;
  summary: LocalizedString;
  content: LocalizedString;
  category: 'it-trends' | 'tutorials' | 'case-studies' | 'operonix-news';
  imageUrl: string;
  author: string;
  date: string;
  tags: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  serviceId?: string;
  createdAt: string;
  status: 'new' | 'read' | 'answered';
}

export interface PricingTier {
  id: string;
  name: LocalizedString;
  priceMonthly: number;
  priceAnnually: number;
  description: LocalizedString;
  features: LocalizedStringList;
  ctaText: LocalizedString;
  isPopular?: boolean;
}
