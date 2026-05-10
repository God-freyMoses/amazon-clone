export interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  description: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'name-az';
export type ThemeMode = 'light' | 'dark';
export type Page = 'home' | 'checkout' | 'wishlist';
