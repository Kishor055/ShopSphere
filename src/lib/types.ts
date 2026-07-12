
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  images: string[];
  image: string; // Keep for backward compat
  rating: number;
  reviewsCount: number;
  features: string[];
  onSale?: boolean;
  discountPrice?: number;
  stock: number;
  specifications: Record<string, string>;
  soldBy?: string;
  shipsFrom?: string;
  coinReward?: number;
  resellCommission?: number;
  videoUrl?: string;
  variants?: {
    colors?: string[];
    sizes?: string[];
  };
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface User {
  uid: string;
  displayName: string | null;
  email: string | null;
  role: 'customer' | 'seller' | 'admin';
  avatar?: string;
  nexCoins?: number;
  phoneNumber?: string;
  addresses?: Address[];
}

export interface Address {
  id: string;
  type: 'Home' | 'Work' | 'Other';
  street: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
  paymentMethod: string;
  shippingAddress: Address;
}
