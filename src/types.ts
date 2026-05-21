export interface Product {
  id: string;
  nameCn: string; // Hangul
  nameEn: string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  category: 'soboro' | 'bread' | 'cake' | 'pastry';
  isBest?: boolean;
  history?: string;
  ingredients: string[];
  allergens: string[];
  calories: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  content: string;
  rating: number;
  date: string;
  source: string;
}
