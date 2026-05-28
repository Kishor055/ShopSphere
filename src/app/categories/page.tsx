
"use client";

import Header from '@/components/layout/header';
import { CATEGORIES } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { 
  Laptop, 
  Shirt, 
  Utensils, 
  BookOpen, 
  Sparkles, 
  Dumbbell, 
  ShoppingBasket,
  LayoutGrid 
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, any> = {
  'Electronics': Laptop,
  'Fashion': Shirt,
  'Home & Kitchen': Utensils,
  'Books': BookOpen,
  'Beauty': Sparkles,
  'Fitness': Dumbbell,
  'Groceries': ShoppingBasket,
  'All': LayoutGrid
};

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-headline font-bold mb-4">Marketplace <span className="text-primary">Categories</span></h1>
        <p className="text-muted-foreground mb-12 max-w-2xl">Explore our vast collections of world-class products across every lifestyle need.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.filter(c => c !== 'All').map(category => {
            const Icon = CATEGORY_ICONS[category] || LayoutGrid;
            return (
              <Link key={category} href={`/?category=${encodeURIComponent(category)}`}>
                <Card className="group hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-10 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-headline font-bold mb-2">{category}</h3>
                    <p className="text-muted-foreground">Browse our premium selection of {category.toLowerCase()} items curated just for you.</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
