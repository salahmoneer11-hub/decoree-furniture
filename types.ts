
export enum Category {
  SOFA = 'كنب',
  SALON = 'صالون',
  CHAIRS = 'كراسي',
  TABLES = 'طاولات',
  BEDROOM = 'غرف نوم',
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string; // Lifestyle image
  isolatedImageUrl?: string; // White background image
  isFeatured?: boolean;
}

export interface User {
  id: string;
  username: string; // used as email/login
  password: string; // In a real app, this would be hashed
  role: 'admin' | 'superadmin';
  name: string;
  recoveryPhrase?: string; // Secret phrase to reset password
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'twitter' | 'whatsapp';
  url: string;
}

export interface SiteSettings {
  heroImageUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  // About Section
  aboutTitle: string;
  aboutText: string;
  // Contact & Social
  socialInstagram: string;
  socialFacebook: string;
  socialWhatsapp: string;
  phoneNumber: string;
  // Payment Info
  paymentIban: string;
  paymentBankName: string;
}