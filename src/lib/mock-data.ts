
import { Product } from './types';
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
    description: 'Immersive spatial audio with industry-leading noise cancellation.',
    price: 299.99,
    category: 'Electronics',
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
    category: 'Electronics',
    brand: 'Nebula Tech',
    image: PlaceHolderImages.find(img => img.id === 'prod2')?.imageUrl || '',
    rating: 4.5,
    reviews: 89,
    features: ['Heart Rate Monitor', 'Sleep Tracking', 'OLED Display'],
    onSale: true,
    discountPrice: 169.99
  },
  {
    id: 'prod5',
    name: 'Atlas Ultra Laptop',
    description: 'Powerhouse performance in a lightweight, titanium-chassis design.',
    price: 1299.99,
    category: 'Electronics',
    brand: 'Atlas Systems',
    image: PlaceHolderImages.find(img => img.id === 'prod5')?.imageUrl || '',
    rating: 4.7,
    reviews: 42,
    features: ['M2 Chip', '16GB RAM', '512GB SSD'],
    onSale: false
  },
  {
    id: 'prod6',
    name: 'Vintage Denim Trucker Jacket',
    description: 'Classic oversized fit denim jacket with premium reinforced stitching.',
    price: 89.00,
    category: 'Fashion',
    brand: 'Urban Thread',
    image: PlaceHolderImages.find(img => img.id === 'prod6')?.imageUrl || '',
    rating: 4.6,
    reviews: 215,
    features: ['100% Cotton', 'Oversized Fit', 'Machine Washable'],
    onSale: true,
    discountPrice: 65.00
  },
  {
    id: 'prod7',
    name: 'Minimalist Nordic Ceramic Vase',
    description: 'Hand-crafted ceramic vase with a matte finish, perfect for modern interiors.',
    price: 45.99,
    category: 'Home & Kitchen',
    brand: 'Norden Home',
    image: PlaceHolderImages.find(img => img.id === 'prod7')?.imageUrl || '',
    rating: 4.9,
    reviews: 78,
    features: ['Handmade', 'Matte Finish', 'Waterproof'],
    onSale: false
  },
  {
    id: 'prod8',
    name: 'The Future of Web Development',
    description: 'A comprehensive guide to modern frontend frameworks and backend systems.',
    price: 34.50,
    category: 'Books',
    brand: 'TechPress',
    image: PlaceHolderImages.find(img => img.id === 'prod8')?.imageUrl || '',
    rating: 4.8,
    reviews: 312,
    features: ['Hardcover', 'Includes E-Book', 'Updated for 2024'],
    onSale: false
  },
  {
    id: 'prod9',
    name: 'Heritage Arabica Coffee Beans',
    description: 'Slow-roasted organic coffee beans sourced from high-altitude estates.',
    price: 24.99,
    category: 'Groceries',
    brand: 'Bean & Brew',
    image: PlaceHolderImages.find(img => img.id === 'prod9')?.imageUrl || '',
    rating: 4.7,
    reviews: 189,
    features: ['Organic', 'Medium Roast', 'Whole Bean'],
    onSale: true,
    discountPrice: 19.99
  },
  {
    id: 'prod10',
    name: 'Grip-Max Pro Yoga Mat',
    description: 'Eco-friendly, non-slip yoga mat with extra cushioning for high-impact workouts.',
    price: 55.00,
    category: 'Fitness',
    brand: 'ZenSport',
    image: PlaceHolderImages.find(img => img.id === 'prod10')?.imageUrl || '',
    rating: 4.9,
    reviews: 432,
    features: ['Non-slip', 'TPE Material', 'Carry Strap Included'],
    onSale: false
  },
  {
    id: 'prod11',
    name: 'Radiance Vitamin C Serum',
    description: 'Advanced brightening serum with hyaluronic acid and vitamin E.',
    price: 38.00,
    category: 'Beauty',
    brand: 'Glow Theory',
    image: PlaceHolderImages.find(img => img.id === 'prod11')?.imageUrl || '',
    rating: 4.5,
    reviews: 94,
    features: ['Dermatologist Tested', 'Vegan', 'Cruelty Free'],
    onSale: true,
    discountPrice: 29.00
  },
  {
    id: 'prod12',
    name: 'Professional Damascus Chef Knife',
    description: '67-layer hammered Damascus steel with an ergonomic G10 handle.',
    price: 115.00,
    category: 'Home & Kitchen',
    brand: 'Kuro Kitchen',
    image: PlaceHolderImages.find(img => img.id === 'prod12')?.imageUrl || '',
    rating: 4.8,
    reviews: 67,
    features: ['High Carbon Steel', 'Ultra-sharp', 'Lifetime Warranty'],
    onSale: false
  }
];
