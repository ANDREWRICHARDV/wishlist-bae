export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  inStock: boolean;
  isPriceDrop: boolean;
  description: string;
  specs: string; // e.g. "Space Black, 1TB"
  brand: string;
  colorOptions?: string[]; // hex codes
}

export type FilterType = 'all' | 'price-drop' | 'in-stock';

export type SortType = 'date' | 'price-asc' | 'price-desc' | 'rating';