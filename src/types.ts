export interface Product {
  id: string;
  title: string;
  titleTelugu: string;
  price: number;
  unit: string;
  subtitle?: string;
  subtitleTelugu?: string;
  image: string;
  category: string;
  categoryTelugu?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethod = 'UPI' | 'COD';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

export interface PlacedOrder {
  orderId: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  upiId?: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  orderDate: string;
  estimatedDelivery: string;
}
