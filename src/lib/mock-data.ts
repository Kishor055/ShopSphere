import { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const CATEGORIES = ['All', 'Audio', 'Wearables', 'Computing', 'Accessories'];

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
    features: ['Noise Cancellation', '40h Battery', 'Spatial Audio']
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
    features: ['Heart Rate Monitor', 'Sleep Tracking', 'OLED Display']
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
    features: ['Hot-swappable', 'Aluminum Frame', 'Custom Keys']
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
    features: ['4K Resolution', 'Auto-focus', 'Dual Mic']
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
    features: ['M2 Chip', '16GB RAM', '512GB SSD']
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
    features: ['Water Resistant', 'Touch Controls', '24h Total Playtime']
  }
];