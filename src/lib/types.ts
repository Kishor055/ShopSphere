
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  image: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  onSale?: boolean;
  discountPrice?: number;
  stock: number;
  specifications: Record<string, string>;
  soldBy?: string;
  shipsFrom?: string;
  coinReward?: number; // Flipkart style SuperCoins
  resellCommission?: number; // Meesho style Resell commission
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  uid: string;
  displayName: string | null;
  email: string | null;
  role: 'customer' | 'seller' | 'admin';
  avatar?: string;
  nexCoins?: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
  paymentMethod: string;
  shippingAddress: {
    street: string;
    city: string;
    zip: string;
  };
}
