"use client";

import { useParams } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Shield, Truck, RefreshCcw, ShoppingCart, ArrowLeft, ImageOff } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { aiProductDescriptionGeneration } from '@/ai/flows/ai-product-description-generation';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProductDetail() {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const [enhancedDesc, setEnhancedDesc] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (product) {
      async function enhance() {
        try {
          const res = await aiProductDescriptionGeneration({
            productName: product!.name,
            category: product!.category,
            brand: product!.brand,
            keyFeatures: product!.features,
            targetAudience: 'Tech enthusiasts and professionals',
            keywords: ['performance', 'sleek', 'unmatched quality']
          });
          setEnhancedDesc(res.description);
        } catch (e) {
          console.error("AI Enhance failed", e);
        }
      }
      enhance();
    }
  }, [product]);

  if (!product) return <div className="p-20 text-center">Product not found.</div>;

  const addToCart = () => {
    const existing = localStorage.getItem('charthub_cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: any) => i.id === product.id);
    
    if (itemIndex > -1) {
      cart[itemIndex].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('charthub_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    
    toast({
      title: "Cart Updated",
      description: `1 item of ${product.name} added to your bag.`,
    });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'product hardware';

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-8 gap-2">
          <Link href="/"><ArrowLeft className="w-4 h-4" /> Back to Market</Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="relative aspect-square bg-secondary/30 rounded-3xl overflow-hidden">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                data-ai-hint={imageHint}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-secondary/50">
                <ImageOff className="w-20 h-20 text-muted-foreground opacity-20" />
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-primary/20 text-primary border-none">{product.category}</Badge>
                <Badge variant="outline" className="border-border text-muted-foreground">{product.brand}</Badge>
              </div>
              <h1 className="text-4xl lg:text-5xl font-headline font-bold mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'}`} />
                  ))}
                </div>
                <span className="text-sm font-medium text-muted-foreground">{product.rating} ({product.reviews} customer reviews)</span>
              </div>
              <p className="text-3xl font-bold text-foreground mb-8">${product.price}</p>
              
              <div className="space-y-4 mb-8">
                <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Product Story</h3>
                <p className="text-lg leading-relaxed text-foreground/90">
                  {enhancedDesc || product.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10">
                {product.features.map(feat => (
                  <div key={feat} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feat}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={addToCart} size="lg" className="flex-1 h-14 text-lg gap-2 bg-primary">
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="flex-1 h-14 text-lg">
                  Add to Wishlist
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div className="flex flex-col items-center gap-2 text-center">
                  <Truck className="w-5 h-5 text-primary" />
                  <span className="text-xs font-medium">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-xs font-medium">2 Year Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <RefreshCcw className="w-5 h-5 text-primary" />
                  <span className="text-xs font-medium">30 Day Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
