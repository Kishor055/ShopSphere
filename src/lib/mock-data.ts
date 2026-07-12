
import { Product, Review, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES = [
  'All', 
  'Electronics', 
  'Mobiles',
  'Laptops',
  'Fashion', 
  'Beauty', 
  'Home & Kitchen', 
  'Grocery', 
  'Furniture',
  'Books', 
  'Sports', 
  'Automotive', 
  'Pet Supplies',
  'Toys',
  'Accessories'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'iphone-15-pro',
    sku: 'SPH-APL-15PM-256',
    barcode: '194253702111',
    name: 'Apple iPhone 15 Pro Max (256GB, Blue Titanium)',
    description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip.',
    price: 1199.00,
    category: 'Mobiles',
    brand: 'Apple',
    image: 'https://picsum.photos/seed/iphone15/600/400',
    images: ['https://picsum.photos/seed/iphone15/600/400', 'https://picsum.photos/seed/iphone15b/600/400'],
    rating: 4.8,
    reviewsCount: 15420,
    features: ['Titanium Design', 'A17 Pro Chip', '48MP Main Camera', 'USB-C Support'],
    onSale: true,
    discountPrice: 1099.00,
    stock: 45,
    specifications: { 'Display': '6.7" Super Retina XDR', 'Chip': 'A17 Pro', 'Storage': '256GB' },
    soldBy: 'Apple Store',
    shipsFrom: 'ShopSphere HQ',
    coinReward: 50,
    resellCommission: 120,
    warehouseId: 'WH-CAL-01'
  },
  {
    id: 'sony-wh1000xm5',
    sku: 'SPH-SNY-XM5-BLK',
    barcode: '027242923294',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    description: 'Industry-leading noise cancellation and crystal-clear hands-free calling.',
    price: 399.99,
    category: 'Electronics',
    brand: 'Sony',
    image: 'https://picsum.photos/seed/sony-xm5/600/400',
    images: ['https://picsum.photos/seed/sony-xm5/600/400'],
    rating: 4.9,
    reviewsCount: 8200,
    features: ['Noise Cancelling', '30-hour Battery', 'Fast Charging'],
    onSale: true,
    discountPrice: 348.00,
    stock: 120,
    specifications: { 'Battery Life': '30h', 'Bluetooth': '5.2' },
    soldBy: 'Sony Official',
    shipsFrom: 'ShopSphere NJ',
    coinReward: 20,
    resellCommission: 45,
    warehouseId: 'WH-NJ-02'
  }
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'rev1', productId: 'iphone-15-pro', userName: 'Sarah Jenkins', rating: 5, comment: 'The titanium build feels so light. Amazing camera!', date: '2024-03-01' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-99210',
    userId: 'user1',
    items: [{ ...MOCK_PRODUCTS[0], quantity: 1 }],
    subtotal: 1099,
    tax: 131.88,
    shipping: 15,
    total: 1245.88,
    status: 'Delivered',
    createdAt: '2024-10-12T14:30:00Z',
    paymentMethod: 'Credit Card',
    shippingAddress: { id: 'addr1', type: 'Home', street: '123 Tech Blvd', city: 'San Francisco', state: 'CA', zip: '94107', isDefault: true }
  }
];
