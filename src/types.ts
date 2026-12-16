export interface Product {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  note: string;
}