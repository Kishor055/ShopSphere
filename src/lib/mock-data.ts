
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
    name: 'NexAudio Studio Pro',
    description: 'Reference-grade wireless studio headphones with 50mm beryllium drivers and active hybrid noise cancellation.',
    price: 349.99,
    category: 'Electronics',
    brand: 'NexAudio',
    image: PlaceHolderImages.find(img => img.id === 'prod1')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 420,
    features: ['Beryllium Drivers', '60h Battery', 'LDAC Support', 'Transparency Mode'],
    onSale: false,
    stock: 25,
    specifications: { 'Driver Size': '50mm', 'Bluetooth': '5.3', 'Codec': 'LDAC, aptX Adaptive' }
  },
  {
    id: 'prod7',
    name: 'NexPhone 15 Ultra',
    description: 'Titanium-forged smartphone with the industry-leading NexCore A2 chip and a 200MP periscope zoom camera.',
    price: 1199.99,
    category: 'Electronics',
    brand: 'NexTech',
    image: PlaceHolderImages.find(img => img.id === 'prod7')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 1250,
    features: ['Titanium Frame', 'NexCore A2', '200MP Camera', 'ProMotion Display'],
    onSale: true,
    discountPrice: 1099.00,
    stock: 12,
    specifications: { 'Display': '6.7" OLED', 'Storage': '512GB', 'Battery': '5000mAh' }
  },
  {
    id: 'prod5',
    name: 'Atlas Workstation X1',
    description: 'Aerospace-grade laptop designed for creative professionals. 16-core processing with liquid cooling technology.',
    price: 2499.00,
    category: 'Electronics',
    brand: 'Atlas',
    image: PlaceHolderImages.find(img => img.id === 'prod5')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 120,
    features: ['Liquid Cooling', '16-Core CPU', 'RTX 4090 Mobile', '100% DCI-P3'],
    onSale: false,
    stock: 8,
    specifications: { 'Processor': 'NexCore i9', 'RAM': '64GB', 'Screen': '16" 4K Mini-LED' }
  },
  {
    id: 'prod13',
    name: 'NexStation 5 Pro',
    description: '8K gaming console with haptic feedback controllers and ultra-high-speed SSD for instantaneous loading.',
    price: 499.99,
    category: 'Electronics',
    brand: 'NexGaming',
    image: PlaceHolderImages.find(img => img.id === 'prod13')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 3400,
    features: ['8K Resolution', 'Ray Tracing', 'Haptic Feedback', '1TB NVMe SSD'],
    onSale: false,
    stock: 5,
    specifications: { 'GPU': '12 TFLOPS', 'Output': 'HDMI 2.1', 'Storage': '1TB' }
  },
  {
    id: 'prod6',
    name: 'CloudStrider V3 Sneakers',
    description: 'Elite marathon-ready running shoes with carbon-fiber plate technology and responsive nitro-foam cushioning.',
    price: 189.00,
    category: 'Fashion',
    brand: 'CloudStrider',
    image: PlaceHolderImages.find(img => img.id === 'prod6')?.imageUrl || '',
    rating: 4.6,
    reviewsCount: 850,
    features: ['Carbon Plate', 'Nitro Foam', 'Breathable Mesh', 'High Traction'],
    onSale: true,
    discountPrice: 145.00,
    stock: 55,
    specifications: { 'Weight': '190g', 'Drop': '8mm', 'Terrain': 'Road' }
  },
  {
    id: 'prod9',
    name: 'Heritage Denim Jacket',
    description: 'Rugged 14oz Japanese selvedge denim jacket, built to last a lifetime and age beautifully.',
    price: 220.00,
    category: 'Fashion',
    brand: 'UrbanHeritage',
    image: PlaceHolderImages.find(img => img.id === 'prod9')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 145,
    features: ['Selvedge Denim', 'Brass Hardware', 'Hidden Pockets', 'Triple Stitched'],
    onSale: false,
    stock: 20,
    specifications: { 'Material': '100% Cotton', 'Weight': '14oz', 'Origin': 'Japan' }
  },
  {
    id: 'prod20',
    name: 'Skyward Aviators',
    description: 'Polarized aviation-grade sunglasses with scratch-resistant coating and lightweight titanium frames.',
    price: 150.00,
    category: 'Fashion',
    brand: 'Skyward',
    image: PlaceHolderImages.find(img => img.id === 'prod20')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 630,
    features: ['Polarized Lenses', 'Titanium Frame', 'UV400 Protection', 'Case Included'],
    onSale: true,
    discountPrice: 125.00,
    stock: 100,
    specifications: { 'Lens Width': '58mm', 'Frame Color': 'Gunmetal', 'Lens Color': 'Dark Grey' }
  },
  {
    id: 'prod8',
    name: 'Barista Elite One',
    description: 'Fully automatic espresso center with ceramic burr grinder and customizable milk frothing technology.',
    price: 899.99,
    category: 'Home & Kitchen',
    brand: 'BrewMaster',
    image: PlaceHolderImages.find(img => img.id === 'prod8')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 210,
    features: ['Ceramic Grinder', 'Touch Interface', 'Automatic Cleaning', '15-Bar Pressure'],
    onSale: false,
    stock: 15,
    specifications: { 'Water Tank': '2L', 'Bean Hopper': '250g', 'Power': '1450W' }
  },
  {
    id: 'prod12',
    name: 'Titanium Chef Knife',
    description: '8-inch professional chef knife forged from VG10 Damascus steel with a G10 ergonomic handle.',
    price: 129.99,
    category: 'Home & Kitchen',
    brand: 'BladePro',
    image: PlaceHolderImages.find(img => img.id === 'prod12')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 450,
    features: ['67-Layer Damascus', 'G10 Handle', 'Razor Sharp', 'Lifetime Warranty'],
    onSale: true,
    discountPrice: 99.00,
    stock: 40,
    specifications: { 'Blade Length': '8"', 'Steel': 'VG10', 'Hardness': '62 HRC' }
  },
  {
    id: 'prod16',
    name: 'NexLight Smart Lamp',
    description: 'Voice-controlled LED desk lamp with 16 million colors and circadian rhythm synchronization.',
    price: 79.99,
    category: 'Home & Kitchen',
    brand: 'NexHome',
    image: PlaceHolderImages.find(img => img.id === 'prod16')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 1100,
    features: ['RGBW LED', 'WiFi Enabled', 'Touch Control', 'Adjustable Arm'],
    onSale: false,
    stock: 85,
    specifications: { 'Brightness': '800lm', 'CRI': '>90', 'Lifespan': '50,000h' }
  },
  {
    id: 'prod17',
    name: 'AI Engineering Blueprint',
    description: 'Comprehensive guide to building production-grade LLM applications and agentic workflows.',
    price: 49.99,
    category: 'Books',
    brand: 'NexPress',
    image: PlaceHolderImages.find(img => img.id === 'prod17')?.imageUrl || '',
    rating: 5.0,
    reviewsCount: 88,
    features: ['Hardcover', 'Python Examples', 'Digital Access', 'Best Seller'],
    onSale: false,
    stock: 150,
    specifications: { 'Pages': '520', 'Edition': '2024', 'Language': 'English' }
  },
  {
    id: 'prod11',
    name: 'BioRadiance Skin Serum',
    description: 'Advanced vitamin C and hyaluronic acid complex for professional-grade skin rejuvenation.',
    price: 65.00,
    category: 'Beauty',
    brand: 'BioGlow',
    image: PlaceHolderImages.find(img => img.id === 'prod11')?.imageUrl || '',
    rating: 4.8,
    reviewsCount: 2200,
    features: ['Vegan', 'Paraben Free', 'Dermatologist Tested', 'Recyclable Glass'],
    onSale: true,
    discountPrice: 49.99,
    stock: 300,
    specifications: { 'Size': '30ml', 'Key Ingredient': '20% Vitamin C', 'Type': 'Serum' }
  },
  {
    id: 'prod10',
    name: 'ZenPath Pro Yoga Mat',
    description: 'Ultra-grip natural rubber yoga mat with alignment lines and high-density cushioning.',
    price: 85.00,
    category: 'Fitness',
    brand: 'ZenPath',
    image: PlaceHolderImages.find(img => img.id === 'prod10')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 1400,
    features: ['Natural Rubber', 'Non-Slip', 'Alignment Map', 'Odor Resistant'],
    onSale: false,
    stock: 60,
    specifications: { 'Thickness': '5mm', 'Length': '72"', 'Weight': '2.5kg' }
  },
  {
    id: 'prod18',
    name: 'Titan adjustable Weights',
    description: 'Space-saving adjustable dumbbells that replace 15 sets of weights in one compact design.',
    price: 399.00,
    category: 'Fitness',
    brand: 'TitanFit',
    image: PlaceHolderImages.find(img => img.id === 'prod18')?.imageUrl || '',
    rating: 4.7,
    reviewsCount: 340,
    features: ['Adjustable Dial', 'Safe-Lock System', 'Iron Plates', 'Ergonomic Grip'],
    onSale: true,
    discountPrice: 349.00,
    stock: 15,
    specifications: { 'Range': '5-52.5 lbs', 'Base Included': 'Yes', 'Warranty': '2 Years' }
  },
  {
    id: 'prod19',
    name: 'Ceremonial Matcha Tin',
    description: 'First-harvest ceremonial grade matcha green tea powder from Uji, Japan. Rich, umami flavor.',
    price: 35.00,
    category: 'Groceries',
    brand: 'NipponTeas',
    image: PlaceHolderImages.find(img => img.id === 'prod19')?.imageUrl || '',
    rating: 4.9,
    reviewsCount: 720,
    features: ['Organic', 'Shade Grown', 'Stone Ground', 'High Antioxidants'],
    onSale: false,
    stock: 200,
    specifications: { 'Weight': '30g', 'Origin': 'Uji, Japan', 'Grade': 'Ceremonial' }
  }
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'rev1', productId: 'prod1', userName: 'Alex Rivera', rating: 5, comment: 'Exceptional noise cancellation. I use these for 10 hours a day and they never get uncomfortable.', date: '2024-02-15' },
  { id: 'rev2', productId: 'prod7', userName: 'Jordan Lee', rating: 5, comment: 'The camera zoom is absolute magic. Best phone I have ever owned.', date: '2024-02-10' },
  { id: 'rev3', productId: 'prod13', userName: 'Casey Chen', rating: 5, comment: 'Finally got my hands on one. The graphics on a 4K OLED are mind-blowing.', date: '2024-01-22' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'NX-2024-001',
    userId: 'user1',
    items: [
      { ...MOCK_PRODUCTS[0], quantity: 1 }
    ],
    total: 349.99,
    status: 'Delivered',
    createdAt: '2024-01-05T14:30:00Z',
    paymentMethod: 'NexPay',
    shippingAddress: { street: '123 Silicon Blvd', city: 'San Francisco', zip: '94107' }
  }
];
