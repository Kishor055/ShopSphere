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
    description: 'Immersive spatial audio with industry-leading noise cancellation and 40-hour battery life for enterprise performance.',
    price: 299.99,
    category: 'Electronics',
    brand: 'NexElite',
    image: PlaceHolderImages.find(img => img.id === 'prod1')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 124,
    features: ['Active Noise Cancellation', '40h Battery', 'Spatial Audio', 'Fast Charging'],
    onSale: false,
    stock: 15,
    specifications: { 'Weight': '250g', 'Bluetooth': '5.2', 'Drivers': '40mm Custom' }
  },
  {
    id: 'prod2',
    name: 'Nebula Smart Watch Gen 2',
    description: 'Monitor health metrics in real-time with our advanced bio-sensor array and stunning AMOLED display.',
    price: 199.99,
    category: 'Electronics',
    brand: 'Nebula',
    image: PlaceHolderImages.find(img => img.id === 'prod2')?.imageUrl || '',
    rating: 4.5,
    reviewsCount: 89,
    features: ['Heart Rate Monitor', 'Sleep Tracking', 'AMOLED Display', 'Waterproof'],
    onSale: true,
    discountPrice: 169.99,
    stock: 45,
    specifications: { 'Battery': '14 Days', 'Waterproof': '5ATM', 'OS': 'NexOS' }
  },
  {
    id: 'prod3',
    name: 'Mechanical Tactile Keyboard',
    description: 'Ultra-responsive mechanical switches with customizable RGB lighting and premium aluminum frame.',
    price: 149.99,
    category: 'Electronics',
    brand: 'LogiTech',
    image: PlaceHolderImages.find(img => img.id === 'prod3')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 56,
    features: ['RGB Backlit', 'Hot-Swappable', 'USB-C Wired', 'Aluminum Case'],
    onSale: false,
    stock: 22,
    specifications: { 'Switch Type': 'Brown', 'Keys': '87 TKL', 'Weight': '1.2kg' }
  },
  {
    id: 'prod5',
    name: 'Atlas Ultra Laptop X',
    description: 'The ultimate professional workstation featuring the latest NexCore processor and aerospace-grade cooling.',
    price: 1599.99,
    category: 'Electronics',
    brand: 'Atlas',
    image: PlaceHolderImages.find(img => img.id === 'prod5')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 42,
    features: ['16-Core CPU', '32GB RAM', '2TB SSD', 'Liquid Cooling'],
    onSale: true,
    discountPrice: 1499.00,
    stock: 8,
    specifications: { 'Processor': 'NexCore i9', 'RAM': '32GB DDR5', 'Display': '16" 4K OLED' }
  },
  {
    id: 'prod6',
    name: 'Vintage Denim Trucker Jacket',
    description: 'Classic oversized fit denim jacket with premium reinforced stitching and sustainable wash technique.',
    price: 89.00,
    category: 'Fashion',
    brand: 'Urban',
    image: PlaceHolderImages.find(img => img.id === 'prod6')?.imageUrl || '',
    rating: 4.6,
    reviewsCount: 215,
    features: ['100% Organic Cotton', 'Reinforced Seams', 'Recycled Hardware'],
    onSale: true,
    discountPrice: 65.00,
    stock: 120,
    specifications: { 'Material': 'Heavyweight Denim', 'Style': 'Trucker', 'Fit': 'Oversized' }
  },
  {
    id: 'prod7',
    name: 'Modern Ceramic Vase Set',
    description: 'Hand-crafted minimalist vases that bring a touch of Nordic elegance to any contemporary living space.',
    price: 45.99,
    category: 'Home & Kitchen',
    brand: 'Norden',
    image: PlaceHolderImages.find(img => img.id === 'prod7')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 78,
    features: ['Hand-Thrown', 'Matte Finish', 'Waterproof Interior'],
    onSale: false,
    stock: 30,
    specifications: { 'Material': 'Ceramic', 'Height': '12in / 8in', 'Color': 'Bone White' }
  },
  {
    id: 'prod8',
    name: 'The Art of Modern Coding',
    description: 'A deep dive into scalable system architectures and future-proof development patterns for senior engineers.',
    price: 34.99,
    category: 'Books',
    brand: 'NexPublish',
    image: PlaceHolderImages.find(img => img.id === 'prod8')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 156,
    features: ['Hardcover', 'Interactive Examples', 'Lifetime Updates'],
    onSale: false,
    stock: 200,
    specifications: { 'Pages': '450', 'Topic': 'Software Architecture', 'Language': 'English' }
  },
  {
    id: 'prod9',
    name: 'Single Origin Arabica Beans',
    description: 'Ethically sourced high-altitude beans roasted in small batches for a complex, chocolatey flavor profile.',
    price: 24.00,
    category: 'Groceries',
    brand: 'RoastMasters',
    image: PlaceHolderImages.find(img => img.id === 'prod9')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 320,
    features: ['Fair Trade', 'Whole Bean', 'Micro-Lot', 'Medium Roast'],
    onSale: true,
    discountPrice: 19.99,
    stock: 150,
    specifications: { 'Origin': 'Ethiopia', 'Weight': '12oz', 'Process': 'Washed' }
  }
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'rev1', productId: 'prod1', userName: 'Alex Rivera', rating: 5, comment: 'Exceptional noise cancellation. I use these for 10 hours a day and they never get uncomfortable.', date: '2024-02-15' },
  { id: 'rev2', productId: 'prod1', userName: 'Jordan Lee', rating: 4, comment: 'The sound stage is wide and crisp. A bit heavy, but worth it for the battery life.', date: '2024-02-10' },
  { id: 'rev3', productId: 'prod2', userName: 'Casey Chen', rating: 5, comment: 'Best smartwatch I have owned. The sleep tracking is shockingly accurate.', date: '2024-01-22' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'NX-2024-001',
    userId: 'user1',
    items: [
      { ...MOCK_PRODUCTS[0], quantity: 1 }
    ],
    total: 299.99,
    status: 'Delivered',
    createdAt: '2024-01-05T14:30:00Z',
    paymentMethod: 'NexPay',
    shippingAddress: { street: '123 Silicon Blvd', city: 'San Francisco', zip: '94107' }
  }
];