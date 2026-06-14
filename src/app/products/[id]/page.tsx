
"use client";

import { useParams } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Shield, Truck, RefreshCcw, ShoppingCart, ArrowLeft, ImageOff, Heart, Share2, Check, Sparkles, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { aiProductDescriptionGeneration } from '@/ai/flows/ai-product-description-generation';
import { analyzeReviews, ReviewAnalysisOutput } from '@/ai/flows/ai-review-analyzer';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from '@/components/ui/card';

export default function ProductDetail() {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);
  
  const [enhancedDesc, setEnhancedDesc] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ReviewAnalysisOutput | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (product) {
      const saved = localStorage.getItem('charthub_wishlist');
      const wishlist = saved ? JSON.parse(saved) : [];
      setIsInWishlist(wishlist.some((i: any) => i.id === product.id));

      async function fetchData() {
        // AI Description
        aiProductDescriptionGeneration({
          productName: product!.name,
          category: product!.category,
          brand: product!.brand,
          keyFeatures: product!.features,
          targetAudience: 'Enterprise consumers',
          keywords: ['premium', 'innovative', 'efficient']
        }).then(res => setEnhancedDesc(res.description));

        // AI Review Analysis
        if (reviews.length > 0) {
          setAnalyzing(true);
          analyzeReviews({
            productName: product!.name,
            reviews: reviews.map(r => ({ rating: r.rating, comment: r.comment }))
          }).then(res => {
            setAnalysis(res);
            setAnalyzing(false);
          });
        }
      }
      fetchData();
    }
  }, [id, product]);

  if (!product) return <div className="p-20 text-center">Product offline.</div>;

  const addToCart = () => {
    const existing = localStorage.getItem('charthub_cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: any) => i.id === product.id);
    if (itemIndex > -1) cart[itemIndex].quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem('charthub_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    toast({ title: "Inventory Locked", description: `${product.name} added to your session.` });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'product enterprise';

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-12">
          <Button variant="ghost" asChild className="gap-2 group rounded-xl border-white/5">
            <Link href="/"><ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Market</Link>
          </Button>
          <div className="flex gap-3">
            <Button variant="outline" size="icon" className="rounded-xl border-white/10"><Share2 className="w-4 h-4" /></Button>
            <Button variant="outline" size="icon" className={`rounded-xl border-white/10 ${isInWishlist ? 'text-primary' : ''}`}>
              <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24">
          <div className="relative aspect-square glass-card rounded-[3rem] overflow-hidden group">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                priority
                data-ai-hint={imageHint}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-white/5">
                <ImageOff className="w-20 h-20 text-muted-foreground opacity-20" />
              </div>
            )}
            <div className="absolute top-8 left-8 flex flex-col gap-2">
              <Badge className="bg-primary/90 text-white backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold shadow-2xl">NEW ARRIVAL</Badge>
              {product.onSale && <Badge className="bg-accent/90 text-white backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold shadow-2xl">OFFER ACTIVE</Badge>}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{product.brand}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{product.category}</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-headline font-bold mb-8 leading-[0.95] tracking-tighter">
                {product.name}
              </h1>

              <div className="flex items-center gap-8 mb-10">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <span className="text-xl font-bold">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviewsCount} verified reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {product.stock} Units in Reserve
                </div>
              </div>

              <div className="flex items-baseline gap-4 mb-12">
                <span className="text-6xl font-headline font-bold text-white">${product.discountPrice || product.price}</span>
                {product.onSale && <span className="text-2xl text-muted-foreground line-through decoration-primary decoration-2">${product.price}</span>}
              </div>

              <div className="glass-card p-8 rounded-3xl mb-12 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles className="w-12 h-12 text-primary" />
                </div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mb-4">
                  <Sparkles className="w-3 h-3" /> AI Summary
                </h4>
                <p className="text-lg leading-relaxed text-foreground/90 font-medium italic">
                  "{enhancedDesc || "Analyzing product features for enterprise-grade performance..."}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-12">
                {product.features.map(feat => (
                  <div key={feat} className="flex items-center gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors">
                    <Check className="w-5 h-5 text-primary" />
                    <span className="text-sm font-bold tracking-tight">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto flex flex-col sm:flex-row gap-5">
              <Button onClick={addToCart} size="lg" className="flex-1 h-20 text-xl font-bold gap-3 bg-primary hover:bg-primary/90 rounded-[1.5rem] shadow-2xl shadow-primary/30">
                <ShoppingCart className="w-6 h-6" /> Deploy to Cart
              </Button>
              <Button variant="outline" size="lg" className="flex-1 h-20 text-xl font-bold rounded-[1.5rem] border-white/10 hover:bg-white/5">
                Reserve for Later
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="insights" className="w-full">
          <TabsList className="bg-transparent border-b border-white/10 rounded-none h-16 w-full justify-start gap-12 mb-12 overflow-x-auto no-scrollbar">
            <TabsTrigger value="insights" className="data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-xl font-bold transition-all">
              <Sparkles className="w-5 h-5 mr-2" /> AI Insights
            </TabsTrigger>
            <TabsTrigger value="specs" className="data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-xl font-bold transition-all">
              Specifications
            </TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-transparent data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-xl font-bold transition-all">
              Customer Log ({reviews.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="insights">
            {analyzing ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4 text-muted-foreground glass-card rounded-[2.5rem]">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                <p className="font-bold tracking-widest text-xs uppercase animate-pulse">Running Sentiment Analysis Engine...</p>
              </div>
            ) : analysis ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 glass-card rounded-[2.5rem] p-10 border-none">
                  <h3 className="text-3xl font-headline font-bold mb-6">Market Sentiment</h3>
                  <p className="text-xl text-foreground/80 leading-relaxed mb-10">{analysis.summary}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <h4 className="text-emerald-400 font-bold uppercase text-xs tracking-widest mb-6">Strengths</h4>
                      <ul className="space-y-4">
                        {analysis.positiveInsights.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm font-medium">
                            <div className="w-5 h-5 rounded-full bg-emerald-400/10 flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 text-emerald-400" />
                            </div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-amber-400 font-bold uppercase text-xs tracking-widest mb-6">Optimizations</h4>
                      <ul className="space-y-4">
                        {analysis.negativeInsights.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm font-medium">
                            <div className="w-5 h-5 rounded-full bg-amber-400/10 flex items-center justify-center shrink-0">
                              <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            </div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
                
                <Card className="glass-card rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center border-none border-primary/20">
                  <div className="relative mb-8">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                      <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-primary" strokeDasharray="364" strokeDashoffset={364 - (364 * analysis.recommendationScore / 100)} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">{analysis.recommendationScore}%</div>
                  </div>
                  <h4 className="text-2xl font-bold mb-2">NexScore™</h4>
                  <p className="text-muted-foreground text-sm">Overall recommendation score based on AI review synthesis.</p>
                </Card>
              </div>
            ) : (
              <div className="text-center py-20 glass-card rounded-[2.5rem]">
                <p className="text-muted-foreground italic">Insufficient data for deep analysis.</p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="specs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 glass-card p-12 rounded-[2.5rem] border-none">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-white/5 pb-6">
                  <span className="text-muted-foreground font-bold uppercase text-xs tracking-widest">{key}</span>
                  <span className="font-bold text-white">{value}</span>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="reviews">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reviews.map(review => (
                <div key={review.id} className="glass-card p-10 rounded-[2.5rem] border-none transition-all hover:scale-[1.02]">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center font-bold text-white shadow-lg">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{review.userName}</h4>
                        <p className="text-xs text-muted-foreground font-medium">{new Date(review.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <span className="font-bold text-sm">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-foreground/80 leading-relaxed font-medium">{review.comment}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Toaster />
    </div>
  );
}
