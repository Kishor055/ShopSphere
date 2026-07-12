
import { Product, Review, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES = [
  'All', 
  'Electronics', 
  'Fashion', 
  'Home & Kitchen', 
  'Grocery', 
  'Beauty', 
  'Books', 
  'Furniture',
  'Mobiles',
  'Laptops',
  'Watches',
  'Shoes',
  'Toys',
  'Sports',
  'Automotive',
  'Pet Supplies'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'iphone-15-pro',
    name: 'Apple iPhone 15 Pro Max (256GB, Blue Titanium)',
    description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and a more versatile Pro camera system.',
    price: 1199.00,
    category: 'Mobiles',
    brand: 'Apple',
    image: PlaceHolderImages.find(img => img.id === 'iphone-15-pro')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 15420,
    features: ['Titanium Design', 'A17 Pro Chip', '48MP Main Camera', 'USB-C Support'],
    onSale: true,
    discountPrice: 1099.00,
    stock: 45,
    specifications: { 'Display': '6.7" Super Retina XDR', 'Chip': 'A17 Pro', 'Storage': '256GB', 'Camera': '48MP Main' },
    soldBy: 'Apple Store',
    shipsFrom: 'ShopSphere',
    coinReward: 50,
    resellCommission: 120
  },
  {
    id: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    description: 'Industry-leading noise cancellation, crystal-clear hands-free calling, and Alexa Voice Control.',
    price: 399.99,
    category: 'Electronics',
    brand: 'Sony',
    image: PlaceHolderImages.find(img => img.id === 'sony-wh1000xm5')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 8200,
    features: ['Noise Cancelling', '30-hour Battery', 'Fast Charging', 'Smart Listening'],
    onSale: true,
    discountPrice: 348.00,
    stock: 120,
    specifications: { 'Battery Life': 'Up to 30h', 'Connection': 'Bluetooth 5.2', 'Weight': '250g' },
    soldBy: 'Sony Official',
    shipsFrom: 'ShopSphere',
    coinReward: 20,
    resellCommission: 45
  },
  {
    id: 'nike-air-max',
    name: 'Nike Men Air Max 270 Running Shoes',
    description: 'Nike Air Max 270 combines the exaggerated tongue from Air Max 180 and classic elements from Air Max 93.',
    price: 160.00,
    category: 'Shoes',
    brand: 'Nike',
    image: PlaceHolderImages.find(img => img.id === 'nike-air-max')?.imageUrl || '',
    rating: 4.6,
    reviewsCount: 5400,
    features: ['Max Air Unit', 'Breathable Mesh', 'Foam Midsole', 'Rubber Outsole'],
    onSale: true,
    discountPrice: 129.95,
    stock: 200,
    specifications: { 'Material': 'Mesh/Synthetic', 'Sole': 'Rubber', 'Category': 'Running' },
    soldBy: 'Nike Official',
    shipsFrom: 'ShopSphere',
    coinReward: 10,
    resellCommission: 25
  },
  {
    id: 'lego-millennium',
    name: 'LEGO Star Wars Millennium Falcon Starship Building Set',
    description: 'Build and display an icon of the Star Wars universe with this highly detailed Millennium Falcon.',
    price: 169.99,
    category: 'Toys',
    brand: 'LEGO',
    image: PlaceHolderImages.find(img => img.id === 'lego-millennium')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 12000,
    features: ['1351 Pieces', 'Minifigures Included', 'Opening Cockpit', 'Spring Loaded Shooters'],
    onSale: true,
    discountPrice: 135.99,
    stock: 45,
    specifications: { 'Age': '9+', 'Pieces': '1351', 'Theme': 'Star Wars' },
    soldBy: 'LEGO Official',
    shipsFrom: 'ShopSphere',
    coinReward: 15,
    resellCommission: 30
  },
  {
    id: 'dyson-v15',
    name: 'Dyson V15 Detect Cordless Vacuum Cleaner',
    description: 'The most powerful, intelligent cordless vacuum. With laser illumination and HEPA filtration.',
    price: 749.99,
    category: 'Home & Kitchen',
    brand: 'Dyson',
    image: PlaceHolderImages.find(img => img.id === 'dyson-v15')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 1240,
    features: ['Laser Detection', 'HEPA Filtration', '60m Runtime', 'Piezo Sensor'],
    onSale: false,
    stock: 30,
    specifications: { 'Suction Power': '230AW', 'Weight': '3kg', 'Runtime': '60 min' },
    soldBy: 'Dyson Home',
    shipsFrom: 'ShopSphere',
    coinReward: 40,
    resellCommission: 100
  }
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'rev1', productId: 'iphone-15-pro', userName: 'Sarah Jenkins', rating: 5, comment: 'The titanium build feels so light compared to the 14 Pro. The camera is out of this world!', date: '2024-03-01' },
  { id: 'rev2', productId: 'sony-wh1000xm5', userName: 'David Miller', rating: 4, comment: 'Best noise cancellation I\'ve ever experienced. Slightly uncomfortable for long flights though.', date: '2024-02-15' },
  { id: 'rev3', productId: 'macbook-m3-pro', userName: 'Emily Watson', rating: 5, comment: 'Absolute beast for video editing. The battery lasts all day.', date: '2024-03-10' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-12345',
    userId: 'user1',
    items: [
      { ...MOCK_PRODUCTS[0], quantity: 1 }
    ],
    total: 1099.00,
    status: 'Delivered',
    createdAt: '2024-02-28T10:00:00Z',
    paymentMethod: 'Credit Card',
    shippingAddress: { street: '456 Tech Park', city: 'Seattle', zip: '98101' }
  }
];
