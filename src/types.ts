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

export type DeliveryType = "domicilio" | "recoger";
export type PaymentMethod = "efectivo" | "transferencia";

export interface OrderForm {
  name: string;
  delivery: DeliveryType;
  address: string;
  payment: PaymentMethod;
  comments: string;
}