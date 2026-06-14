
"use client";

import { useParams } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Shield, Truck, RefreshCcw, ShoppingCart, ArrowLeft, ImageOff, Heart, Share2, Check } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { aiProductDescriptionGeneration } from '@/ai/flows/ai-product-description-generation';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductDetail() {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);
  const [enhancedDesc, setEnhancedDesc] = useState<string | null>(null);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (product) {
      const saved = localStorage.getItem('charthub_wishlist');
      const wishlist = saved ? JSON.parse(saved) : [];
      setIsInWishlist(wishlist.some((i: any) => i.id === product.id));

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

  const toggleWishlist = () => {
    const saved = localStorage.getItem('charthub_wishlist');
    let wishlist = saved ? JSON.parse(saved) : [];
    const isNowIn = !isInWishlist;
    
    if (isNowIn) wishlist.push(product);
    else wishlist = wishlist.filter((i: any) => i.id !== product.id);
    
    localStorage.setItem('charthub_wishlist', JSON.stringify(wishlist));
    setIsInWishlist(isNowIn);
    window.dispatchEvent(new Event('wishlist-updated'));
    
    toast({
      title: isNowIn ? "Added to Wishlist" : "Removed from Wishlist",
      description: `${product.name} has been ${isNowIn ? 'saved' : 'removed'}.`,
    });
  };

  const addToCart = () => {
    const existing = localStorage.getItem('charthub_cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: any) => i.id === product.id);
    
    if (itemIndex > -1) cart[itemIndex].quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    
    localStorage.setItem('charthub_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    
    toast({
      title: "Added to Cart",
      description: `${product.name} is now in your bag.`,
    });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'product hardware';

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" asChild className="gap-2 group">
            <Link href="/"><ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Shop</Link>
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="rounded-full"><Share2 className="w-4 h-4" /></Button>
            <Button variant="ghost" size="icon" onClick={toggleWishlist} className={`rounded-full ${isInWishlist ? 'text-destructive' : ''}`}>
              <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Section */}
          <div className="relative aspect-square bg-secondary/30 rounded-[2.5rem] overflow-hidden group shadow-2xl">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
                data-ai-hint={imageHint}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-secondary/50">
                <ImageOff className="w-20 h-20 text-muted-foreground opacity-20" />
              </div>
            )}
            {product.onSale && (
              <Badge className="absolute top-6 left-6 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                SAVE ${product.price - (product.discountPrice || 0)}
              </Badge>
            )}
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <Badge className="bg-primary/20 text-primary border-none px-4 py-1">{product.category}</Badge>
                <Badge variant="outline" className="border-border text-muted-foreground px-4 py-1">{product.brand}</Badge>
              </div>
              <h1 className="text-4xl lg:text-6xl font-headline font-bold mb-6 tracking-tight leading-tight">{product.name}</h1>
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-1 bg-secondary/50 px-3 py-1.5 rounded-full border border-border">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-xs text-muted-foreground ml-1">({product.reviewsCount} reviews)</span>
                </div>
                {product.stock > 0 ? (
                  <span className="text-sm font-medium text-emerald-500 flex items-center gap-2">
                    <Check className="w-4 h-4" /> In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span className="text-sm font-medium text-destructive">Out of Stock</span>
                )}
              </div>
              
              <div className="flex items-end gap-4 mb-10">
                <p className="text-5xl font-bold text-foreground font-headline">${product.discountPrice || product.price}</p>
                {product.onSale && (
                  <p className="text-2xl text-muted-foreground line-through mb-1">${product.price}</p>
                )}
              </div>

              <div className="space-y-4 mb-10">
                <h3 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">About this product</h3>
                <p className="text-xl leading-relaxed text-foreground/80 font-medium italic">
                  "{enhancedDesc || product.description}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {product.features.map(feat => (
                  <div key={feat} className="flex items-center gap-3 p-4 bg-secondary/30 rounded-2xl border border-border/50">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={addToCart} size="lg" className="flex-1 h-16 text-lg gap-3 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
                  <ShoppingCart className="w-6 h-6" /> Add to Cart
                </Button>
                <Button size="lg" variant="outline" className="flex-1 h-16 text-lg" onClick={toggleWishlist}>
                  {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-10 border-t border-border">
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center mb-1">
                    <Truck className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tighter">Fast Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center mb-1">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tighter">2yr Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center mb-1">
                    <RefreshCcw className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tighter">Free Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="specs" className="w-full">
          <TabsList className="bg-transparent border-b rounded-none h-14 w-full justify-start gap-8 mb-8">
            <TabsTrigger value="specs" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold">Specifications</TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold">Reviews ({reviews.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="specs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-secondary/20 p-8 rounded-3xl border">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-border/50 pb-4">
                  <span className="text-muted-foreground font-medium">{key}</span>
                  <span className="font-bold">{value}</span>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="reviews">
            <div className="space-y-8">
              {reviews.length > 0 ? reviews.map(review => (
                <div key={review.id} className="bg-card p-8 rounded-3xl border border-border/50 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold">{review.userName}</h4>
                        <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-accent text-accent' : 'text-muted'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                </div>
              )) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground italic">No reviews yet for this product. Be the first to review!</p>
                  <Button className="mt-4" variant="outline">Write a Review</Button>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Toaster />
    </div>
  );
}
