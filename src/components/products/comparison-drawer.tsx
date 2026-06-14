
"use client";

import { useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { X, ChevronUp, ChevronDown, Repeat } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ComparisonDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const update = () => {
      const saved = localStorage.getItem('nexcart_compare');
      if (saved) setItems(JSON.parse(saved));
    };
    update();
    window.addEventListener('compare-updated', update);
    return () => window.removeEventListener('compare-updated', update);
  }, []);

  const removeItem = (id: string) => {
    const newItems = items.filter(i => i.id !== id);
    setItems(newItems);
    localStorage.setItem('nexcart_compare', JSON.stringify(newItems));
    window.dispatchEvent(new Event('compare-updated'));
  };

  if (items.length === 0) return null;

  return (
    <div className={`fixed bottom-0 left-1/2 -translate-x-1/2 z-[100] w-full max-w-4xl transition-transform duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-[calc(100%-48px)]'}`}>
      <div className="bg-[#232f3e] text-white rounded-t-2xl shadow-2xl border-x border-t border-white/10 overflow-hidden">
        {/* Header Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-12 flex items-center justify-between px-6 hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Repeat className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold">Compare Products ({items.length}/3)</span>
          </div>
          {isOpen ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
        </button>

        <div className="p-6 bg-[#131921] grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5">
          {items.map((item) => (
            <div key={item.id} className="relative group bg-white/5 rounded-xl p-3 flex gap-4 items-center">
              <div className="relative w-16 h-16 bg-white rounded-lg p-1 shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold line-clamp-1">{item.name}</p>
                <p className="text-primary font-bold text-sm">${item.price}</p>
              </div>
              <button 
                onClick={() => removeItem(item.id)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          
          {items.length > 1 && (
            <div className="md:col-span-3 mt-4 flex justify-end">
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-[#131921] font-bold" asChild>
                <Link href="/compare">Compare Now</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
