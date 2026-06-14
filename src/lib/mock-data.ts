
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
  'Toys & Games'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'iphone-15-pro',
    name: 'Apple iPhone 15 Pro Max (256GB, Blue Titanium)',
    description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and a more versatile Pro camera system.',
    price: 1199.00,
    category: 'Electronics',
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
    shipsFrom: 'NexCart'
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
    shipsFrom: 'NexCart'
  },
  {
    id: 'macbook-m3-pro',
    name: 'Apple 2023 MacBook Pro Laptop M3 Pro chip',
    description: '14.2-inch Liquid Retina XDR Display, 18GB Unified Memory, 512GB SSD Storage. Works with iPhone/iPad; Space Black.',
    price: 1999.00,
    category: 'Electronics',
    brand: 'Apple',
    image: PlaceHolderImages.find(img => img.id === 'macbook-m3-pro')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 450,
    features: ['M3 Pro Chip', 'Liquid Retina XDR', '18GB RAM', 'MagSafe Charging'],
    onSale: false,
    stock: 12,
    specifications: { 'Processor': 'Apple M3 Pro', 'Display': '14.2"', 'RAM': '18GB', 'SSD': '512GB' },
    soldBy: 'Apple Store',
    shipsFrom: 'NexCart'
  },
  {
    id: 'lg-oled-c3',
    name: 'LG C3 Series 65-Inch Class OLED evo 4K Smart TV',
    description: 'AI-Powered 4K TV with Alexa Built-in, 120Hz Refresh Rate, and Dolby Vision.',
    price: 2499.00,
    category: 'Electronics',
    brand: 'LG',
    image: PlaceHolderImages.find(img => img.id === 'lg-oled-c3')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 3100,
    features: ['OLED evo', 'α9 AI Processor Gen6', 'WebOS 23', 'Gaming Hub'],
    onSale: true,
    discountPrice: 1596.99,
    stock: 15,
    specifications: { 'Resolution': '4K OLED', 'Refresh Rate': '120Hz', 'HDMI Ports': '4 (2.1)' },
    soldBy: 'Electronics Direct',
    shipsFrom: 'NexCart'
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
    shipsFrom: 'NexCart'
  },
  {
    id: 'nike-air-max',
    name: 'Nike Men Air Max 270 Running Shoes',
    description: 'Nike Air Max 270 combines the exaggerated tongue from Air Max 180 and classic elements from Air Max 93.',
    price: 160.00,
    category: 'Fashion',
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
    shipsFrom: 'NexCart'
  },
  {
    id: 'stanley-quencher',
    name: 'Stanley Quencher H2.0 FlowState Stainless Steel Tumbler',
    description: 'Vacuum Insulated Tumbler with Lid and Straw for Water, Iced Tea or Coffee.',
    price: 45.00,
    category: 'Home & Kitchen',
    brand: 'Stanley',
    image: PlaceHolderImages.find(img => img.id === 'stanley-quencher')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 22000,
    features: ['Double-wall Vacuum', 'FlowState Lid', 'Dishwasher Safe', 'Car Cup Compatible'],
    onSale: false,
    stock: 500,
    specifications: { 'Capacity': '40 oz', 'Material': 'Stainless Steel', 'Insulation': '2 days cold' },
    soldBy: 'Stanley Store',
    shipsFrom: 'NexCart'
  },
  {
    id: 'lego-millennium',
    name: 'LEGO Star Wars Millennium Falcon Starship Building Set',
    description: 'Build and display an icon of the Star Wars universe with this highly detailed Millennium Falcon.',
    price: 169.99,
    category: 'Toys & Games',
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
    shipsFrom: 'NexCart'
  },
  {
    id: 'hp-book-set',
    name: 'Harry Potter Paperback Box Set (Books 1-7)',
    description: 'All seven books in J.K. Rowling\'s world-renowned series in a beautifully designed paperback box set.',
    price: 100.00,
    category: 'Books',
    brand: 'Scholastic',
    image: PlaceHolderImages.find(img => img.id === 'hp-book-set')?.imageUrl || '',
    rating: 5.0,
    reviewsCount: 85000,
    features: ['Complete Collection', 'Collectible Box', 'Original Artwork'],
    onSale: true,
    discountPrice: 52.16,
    stock: 1000,
    specifications: { 'Format': 'Paperback', 'Genre': 'Fantasy', 'Author': 'J.K. Rowling' },
    soldBy: 'Book Haven',
    shipsFrom: 'NexCart'
  },
  {
    id: 'airpods-pro-2',
    name: 'Apple AirPods Pro (2nd Generation) with MagSafe Case (USB-C)',
    description: 'Up to 2x more Active Noise Cancellation, Transparency mode, and Personalized Spatial Audio.',
    price: 249.00,
    category: 'Electronics',
    brand: 'Apple',
    image: PlaceHolderImages.find(img => img.id === 'airpods-pro-2')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 18200,
    features: ['H2 Chip', 'Active Noise Cancellation', 'Adaptive Audio', 'MagSafe Charging'],
    onSale: true,
    discountPrice: 189.99,
    stock: 300,
    specifications: { 'Processor': 'Apple H2', 'Battery': '6h (Headphones)', 'Case': 'MagSafe/USB-C' },
    soldBy: 'Apple Store',
    shipsFrom: 'NexCart'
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
