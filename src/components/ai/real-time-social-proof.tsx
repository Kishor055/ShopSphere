'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingBag, Users, Zap, X } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const CITIES = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Miami', 'London', 'Berlin', 'Tokyo'];
const NAMES = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Lucas'];

export default function RealTimeSocialProof() {
  const [activeNotification, setActiveNotification] = useState<{
    name: string;
    city: string;
    product: string;
    type: 'purchase' | 'view' | 'deal';
  } | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showNotification = () => {
      const product = MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
      const name = NAMES[Math.floor(Math.random() * NAMES.length)];
      const city = CITIES[Math.floor(Math.random() * CITIES.length)];
      const types: ('purchase' | 'view' | 'deal')[] = ['purchase', 'view', 'deal'];
      const type = types[Math.floor(Math.random() * types.length)];

      setActiveNotification({ name, city, product: product.name, type });
      setIsVisible(true);

      setTimeout(() => {
        setIsVisible(false);
      }, 5000);
    };

    const interval = setInterval(() => {
      if (!isVisible) showNotification();
    }, 15000 + Math.random() * 10000);

    return () => clearInterval(interval);
  }, [isVisible]);

  if (!activeNotification) return null;

  return (
    <div className={cn(
      "fixed bottom-24 left-8 z-[90] transition-all duration-500 ease-in-out transform",
      isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
    )}>
      <Card className="w-[300px] glass-card border-l-4 border-l-primary overflow-hidden relative">
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-1 right-1 p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-3 h-3 text-muted-foreground" />
        </button>
        <CardContent className="p-4 flex items-center gap-4">
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
            activeNotification.type === 'purchase' ? "bg-emerald-100 text-emerald-600" :
            activeNotification.type === 'view' ? "bg-blue-100 text-blue-600" : "bg-amber-100 text-amber-600"
          )}>
            {activeNotification.type === 'purchase' ? <ShoppingBag className="w-5 h-5" /> :
             activeNotification.type === 'view' ? <Users className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">
              {activeNotification.type === 'purchase' ? 'Recent Purchase' :
               activeNotification.type === 'view' ? 'Trending Now' : 'Hot Deal Alert'}
            </p>
            <p className="text-xs font-medium text-foreground leading-tight">
              <span className="font-bold text-primary">{activeNotification.name}</span> in {activeNotification.city} 
              {activeNotification.type === 'purchase' ? ' just bought ' : 
               activeNotification.type === 'view' ? ' is viewing ' : ' just claimed a deal on '}
              <span className="font-bold truncate inline-block w-full">{activeNotification.product}</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
