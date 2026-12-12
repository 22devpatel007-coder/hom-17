export type FeatureIconName = 'coffee' | 'flame' | 'heart' | 'smile';

export interface CafeInfo {
  name: string;
  tagline: string;
  intro: string;
  about: string;
  logoUrl: string | null;
  heroImage: string | null;
  address: string;
  hours: string;
  phone: string;
  rating: number;
  ratingCount: number;
  currency: string;
}

export interface LinkAction {
  label: string;
  url: string;
}

export interface SiteLinks {
  order: LinkAction;
  platforms: LinkAction[];
  whatsapp: string;
  instagram: string;
  directions: string;
  reviews: string;
}

export interface SiteFeature {
  icon: FeatureIconName;
  title: string;
  text: string;
}

export interface SiteReview {
  author: string;
  text: string;
  when: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string | null;
  price: string;
  imageUrl: string | null;
  isPopular: boolean;
  isNew: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  items: MenuItem[];
}

export interface SiteData {
  cafe: CafeInfo;
  links: SiteLinks;
  features: SiteFeature[];
  reviews: SiteReview[];
  categories: MenuCategory[];
}

export interface EnquiryFormValues {
  name: string;
  date: string;
  time: string;
  guests: string;
  note: string;
}

export interface EnquiryFormErrors {
  name?: string;
  date?: string;
  guests?: string;
  note?: string;
}
