import { PackageItem, ClientLogo, FAQItem } from '../types';

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 'mobile-hub',
    name: 'MOBILE HUB',
    category: 'Retail & Electronics',
    icon: 'fa-solid fa-mobile-screen-button',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'phonewalla',
    name: 'PHONEWALLA',
    category: 'Smart Gadgets & Accessories',
    icon: 'fa-solid fa-store',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'mobiletek',
    name: 'MOBILETEK',
    category: 'Tech Solutions & Hardware',
    icon: 'fa-solid fa-microchip',
    color: 'from-purple-500 to-pink-600',
  },
  {
    id: 'dr-dy-patil',
    name: 'DR DY PATIL SCHOOL',
    category: 'Premier Educational Institution',
    icon: 'fa-solid fa-graduation-cap',
    color: 'from-cyan-400 to-emerald-500',
  },
  {
    id: 'paras-hospital',
    name: 'PARAS HOSPITAL',
    category: 'Healthcare & Multispecialty Care',
    icon: 'fa-solid fa-hospital',
    color: 'from-indigo-500 to-purple-600',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'only-website',
    name: 'Only Website',
    price: 'Rs. 20,000',
    priceNumeric: 20000,
    description: 'High-speed, custom-crafted website tailored for local brands, businesses, and stores.',
    pointers: [
      'Includes 1 Year Free Domain',
      'Supports up to 30k Monthly Visitors',
      'Includes first 100 products',
      'Extension offer: Just Rs. 5,000 add-on for every next 50 products',
    ],
    whatsappText: 'I am interested in the Only Website Package',
    whatsappLink: 'https://wa.me?text=I%20am%20interested%20in%20the%20Only%20Website%20Package',
    accentColor: 'blue',
    icon: 'fa-solid fa-laptop-code',
  },
  {
    id: 'combo-promo-website',
    name: 'Combo Promotion + Website',
    badge: 'MOST POPULAR & HIGHEST ROI',
    isPopular: true,
    price: 'Rs. 25,000',
    priceNumeric: 25000,
    description: 'Our all-in-one flagship package: launch your modern website and ignite viral traffic simultaneously.',
    pointers: [
      'Includes EVERYTHING in the 1st Package (1 Yr Free Domain, 30k visitors, 100 products, Rs. 5k/50 add-on)',
      'Featured promotion across our network',
      'Leverage our page leverage: 279k+ Followers',
      'Gain access to 500k+ Average Views per video',
    ],
    whatsappText: 'I am interested in the Combo Promotion + Website Package',
    whatsappLink: 'https://wa.me?text=I%20am%20interested%20in%20the%20Combo%20Promotion%20%2B%20Website%20Package',
    accentColor: 'cyan',
    icon: 'fa-solid fa-bolt-lightning',
  },
  {
    id: 'only-promotion',
    name: 'Only Promotion',
    price: 'Rs. 20,000',
    priceNumeric: 20000,
    description: 'Supercharge your existing brand with viral social media spotlight campaigns and massive organic viewership.',
    pointers: [
      'Dedicated promotional campaigns',
      'Direct exposure to 279k+ active Followers',
      'Capitalize on 500k+ Average Views per video to scale your brand quickly',
    ],
    whatsappText: 'I am interested in the Only Promotion Package',
    whatsappLink: 'https://wa.me?text=I%20am%20interested%20in%20the%20Only%20Promotion%20Package',
    accentColor: 'purple',
    icon: 'fa-solid fa-bullhorn',
  },
];

export const AGENCY_STATS = [
  {
    label: 'Audience Reach',
    value: '279k+',
    sub: 'Active Social Followers',
    icon: 'fa-solid fa-users-rays',
  },
  {
    label: 'Average Video Views',
    value: '500k+',
    sub: 'Consistent Viral Engagement',
    icon: 'fa-solid fa-chart-line',
  },
  {
    label: 'Client Satisfaction',
    value: '100%',
    sub: 'Transparent, Direct Work',
    icon: 'fa-solid fa-handshake-angle',
  },
  {
    label: 'Domain & Hosting',
    value: '1 Year Free',
    sub: 'Included with Website Builds',
    icon: 'fa-solid fa-server',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How fast can our website be built and launched?',
    answer: 'Most custom website projects are completed and deployed within 4 to 7 working days, including 1 year free domain setup, mobile responsiveness testing, and product uploads.',
  },
  {
    question: 'How does the social media promotion reach 500k+ views?',
    answer: 'We feature your brand, products, and offerings directly on our established media channel boasting 279,000+ real followers, creating high-impact reels/videos that average over 500k+ organic views.',
  },
  {
    question: 'What if we have more than 100 products to showcase?',
    answer: 'Both our website packages include your first 100 products. You can easily add more anytime with our transparent extension add-on rate of just Rs. 5,000 for every additional 50 products.',
  },
  {
    question: 'How do I start or book a package?',
    answer: 'Simply click "Enquire Now" on any package or click "Reach Us" to message directly on WhatsApp. We will discuss your exact requirements and get started immediately.',
  },
];
