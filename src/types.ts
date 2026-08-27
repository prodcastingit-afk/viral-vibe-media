export interface PackageItem {
  id: string;
  name: string;
  badge?: string;
  price: string;
  priceNumeric: number;
  period?: string;
  description: string;
  pointers: string[];
  whatsappText: string;
  whatsappLink: string;
  isPopular?: boolean;
  accentColor: 'blue' | 'purple' | 'cyan';
  icon: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  category: string;
  icon: string;
  color: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
