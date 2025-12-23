export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  stock: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  tags: string[];
  weight?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}