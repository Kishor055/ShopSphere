
import { Product, Review, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES = [
  'All', 
  'Electronics', 
  'Fashion', 
  'Home & Kitchen', 
  'Books', 
  'Beauty', 
  'Fitness', 
  'Groceries'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod1',
    name: 'Chart-X Wireless Headphones',
    description: 'Immersive spatial audio with industry-leading noise cancellation and 40-hour battery life.',
    price: 299.99,
    category: 'Electronics',
    brand: 'ChartHub Elite',
    image: PlaceHolderImages.find(img => img.id === 'prod1')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 124,
    features: ['Noise Cancellation', '40h Battery', 'Spatial Audio'],
    onSale: false,
    stock: 15,
    specifications: { 'Weight': '250g', 'Bluetooth': '5.2', 'Charging': 'USB-C' }
  },
  {
    id: 'prod2',
    name: 'Nebula Smart Watch Gen 2',
    description: 'Monitor your health and stay connected with a stunning OLED display and advanced heart rate sensors.',
    price: 199.99,
    category: 'Electronics',
    brand: 'Nebula Tech',
    image: PlaceHolderImages.find(img => img.id === 'prod2')?.imageUrl || '',
    rating: 4.5,
    reviewsCount: 89,
    features: ['Heart Rate Monitor', 'Sleep Tracking', 'OLED Display'],
    onSale: true,
    discountPrice: 169.99,
    stock: 45,
    specifications: { 'Battery': '7 Days', 'Waterproof': '5ATM', 'Display': '1.4 inch OLED' }
  },
  {
    id: 'prod5',
    name: 'Atlas Ultra Laptop X',
    description: 'Powerhouse performance in a lightweight, titanium-chassis design for professionals on the go.',
    price: 1299.99,
    category: 'Electronics',
    brand: 'Atlas Systems',
    image: PlaceHolderImages.find(img => img.id === 'prod5')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 42,
    features: ['M2 Chip', '16GB RAM', '512GB SSD'],
    onSale: false,
    stock: 8,
    specifications: { 'Processor': 'M2 Ultra', 'RAM': '16GB DDR5', 'Storage': '512GB NVMe' }
  },
  {
    id: 'prod6',
    name: 'Vintage Denim Trucker Jacket',
    description: 'Classic oversized fit denim jacket with premium reinforced stitching and eco-friendly wash.',
    price: 89.00,
    category: 'Fashion',
    brand: 'Urban Thread',
    image: PlaceHolderImages.find(img => img.id === 'prod6')?.imageUrl || '',
    rating: 4.6,
    reviewsCount: 215,
    features: ['100% Cotton', 'Oversized Fit', 'Machine Washable'],
    onSale: true,
    discountPrice: 65.00,
    stock: 120,
    specifications: { 'Material': 'Heavyweight Denim', 'Style': 'Vintage', 'Closure': 'Button' }
  },
  {
    id: 'prod7',
    name: 'Nordic Ceramic Vase Set',
    description: 'Hand-crafted ceramic vases with a matte finish, perfect for modern minimalist interiors.',
    price: 45.99,
    category: 'Home & Kitchen',
    brand: 'Norden Home',
    image: PlaceHolderImages.find(img => img.id === 'prod7')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 78,
    features: ['Handmade', 'Matte Finish', 'Waterproof'],
    onSale: false,
    stock: 30,
    specifications: { 'Material': 'Ceramic', 'Height': '12 inches', 'Color': 'Matte White' }
  }
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'rev1', productId: 'prod1', userName: 'John Doe', rating: 5, comment: 'Absolutely incredible sound quality. Best purchase of the year!', date: '2023-11-15' },
  { id: 'rev2', productId: 'prod1', userName: 'Sarah Jenkins', rating: 4, comment: 'Very comfortable for long sessions, though a bit pricey.', date: '2023-11-10' },
  { id: 'rev3', productId: 'prod2', userName: 'Mike Smith', rating: 4, comment: 'The display is bright and the tracking is accurate.', date: '2023-10-22' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-8821',
    userId: 'user1',
    items: [
      { ...MOCK_PRODUCTS[0], quantity: 1 }
    ],
    total: 299.99,
    status: 'Delivered',
    createdAt: '2023-10-05T14:30:00Z',
    paymentMethod: 'Credit Card',
    shippingAddress: { street: '123 Tech Lane', city: 'San Francisco', zip: '94107' }
  },
  {
    id: 'ORD-9912',
    userId: 'user1',
    items: [
      { ...MOCK_PRODUCTS[1], quantity: 2 }
    ],
    total: 339.98,
    status: 'Shipped',
    createdAt: '2023-11-12T09:15:00Z',
    paymentMethod: 'PayPal',
    shippingAddress: { street: '456 Innovation Way', city: 'Austin', zip: '78701' }
  }
];
