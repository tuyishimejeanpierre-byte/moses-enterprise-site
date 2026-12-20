export interface Item {
  name: string;
  category: string; // matches a category slug in site.ts
  price?: number;
  unit?: string; // e.g. "per kg", "5 kg bag"
  image?: string;
  description?: string;
  featured: boolean;
  available: boolean;
}

export interface Offer {
  title: string;
  price: number;
  oldPrice?: number;
  unit?: string;
  image?: string;
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  active: boolean;
}