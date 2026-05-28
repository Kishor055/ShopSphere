
import { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES = ['All', 'Audio', 'Wearables', 'Computing', 'Accessories', 'Smart Home', 'Photography'];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod1',
    name: 'Chart-X Wireless Headphones',
    description: 'Immersive spatial audio with industry-leading noise cancellation.',
    price: 299.99,
    category: 'Audio',
    brand: 'ChartHub Elite',
    image: PlaceHolderImages.find(img => img.id === 'prod1')?.imageUrl || '',
    rating: 4.8,
    reviews: 124,
    features: ['Noise Cancellation', '40h Battery', 'Spatial Audio'],
    onSale: false
  },
  {
    id: 'prod2',
    name: 'Nebula Smart Watch',
    description: 'Monitor your health and stay connected with a stunning OLED display.',
    price: 199.99,
    category: 'Wearables',
    brand: 'Nebula Tech',
    image: PlaceHolderImages.find(img => img.id === 'prod2')?.imageUrl || '',
    rating: 4.5,
    reviews: 89,
    features: ['Heart Rate Monitor', 'Sleep Tracking', 'OLED Display'],
    onSale: true,
    discountPrice: 169.99
  },
  {
    id: 'prod3',
    name: 'Tactic-K Mechanical Keyboard',
    description: 'Precision mechanical switches with customizable RGB lighting.',
    price: 149.99,
    category: 'Computing',
    brand: 'GearGrid',
    image: PlaceHolderImages.find(img => img.id === 'prod3')?.imageUrl || '',
    rating: 4.9,
    reviews: 210,
    features: ['Hot-swappable', 'Aluminum Frame', 'Custom Keys'],
    onSale: false
  },
  {
    id: 'prod4',
    name: 'Vision 4K Web Camera',
    description: 'Ultra HD clarity for your professional video conferencing needs.',
    price: 89.99,
    category: 'Accessories',
    brand: 'ProStream',
    image: PlaceHolderImages.find(img => img.id === 'prod4')?.imageUrl || '',
    rating: 4.2,
    reviews: 56,
    features: ['4K Resolution', 'Auto-focus', 'Dual Mic'],
    onSale: true,
    discountPrice: 69.99
  },
  {
    id: 'prod5',
    name: 'Atlas Ultra Laptop',
    description: 'Powerhouse performance in a lightweight, titanium-chassis design.',
    price: 1299.99,
    category: 'Computing',
    brand: 'Atlas Systems',
    image: PlaceHolderImages.find(img => img.id === 'prod5')?.imageUrl || '',
    rating: 4.7,
    reviews: 42,
    features: ['M2 Chip', '16GB RAM', '512GB SSD'],
    onSale: false
  },
  {
    id: 'prod6',
    name: 'Sonic Buds Pro',
    description: 'True wireless freedom with high-fidelity sound and transparency mode.',
    price: 159.99,
    category: 'Audio',
    brand: 'ChartHub Elite',
    image: PlaceHolderImages.find(img => img.id === 'prod6')?.imageUrl || '',
    rating: 4.6,
    reviews: 167,
    features: ['Water Resistant', 'Touch Controls', '24h Total Playtime'],
    onSale: true,
    discountPrice: 129.99
  },
  {
    id: 'prod7',
    name: 'Omni Home Hub',
    description: 'The central command for your entire smart home ecosystem.',
    price: 129.99,
    category: 'Smart Home',
    brand: 'OmniConnect',
    image: PlaceHolderImages.find(img => img.id === 'prod7')?.imageUrl || '',
    rating: 4.4,
    reviews: 31,
    features: ['Voice Control', 'Zigbee Support', '10" Touchscreen'],
    onSale: false
  },
  {
    id: 'prod8',
    name: 'Lumix Prime DSLR',
    description: 'Capture world-class imagery with a full-frame sensor and AI focus.',
    price: 2499.99,
    category: 'Photography',
    brand: 'Lumix',
    image: PlaceHolderImages.find(img => img.id === 'prod8')?.imageUrl || '',
    rating: 4.9,
    reviews: 18,
    features: ['Full Frame', '8K Video', 'Weather Sealed'],
    onSale: false
  },
  {
    id: 'prod9',
    name: 'Swift Gaming Mouse',
    description: 'Ultra-lightweight gaming mouse with zero latency wireless technology.',
    price: 79.99,
    category: 'Computing',
    brand: 'GearGrid',
    image: PlaceHolderImages.find(img => img.id === 'prod9')?.imageUrl || '',
    rating: 4.7,
    reviews: 412,
    features: ['68g Weight', '25K DPI Sensor', '100h Battery'],
    onSale: true,
    discountPrice: 59.99
  },
  {
    id: 'prod10',
    name: 'Nova Portable SSD',
    description: 'Blazing fast external storage for creators on the move.',
    price: 189.99,
    category: 'Accessories',
    brand: 'Nova Storage',
    image: PlaceHolderImages.find(img => img.id === 'prod10')?.imageUrl || '',
    rating: 4.8,
    reviews: 95,
    features: ['2TB Capacity', 'USB-C 3.2', 'Drop Proof'],
    onSale: false
  }
];
