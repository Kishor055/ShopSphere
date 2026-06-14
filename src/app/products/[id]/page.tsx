"use client";

import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Truck, ShoppingCart, ArrowLeft, ImageOff, Heart, Share2, Check, Sparkles, Loader2, Info, MapPin, ShieldCheck, Coins, Zap, Users, Timer, TrendingUp } from 'lucide-react';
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
import { Progress } from '@/components/ui/progress';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);
  
  const [enhancedDesc, setEnhancedDesc] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ReviewAnalysisOutput | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [viewers, setViewers] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (product) {
      // Real-time viewer simulation
      setViewers(Math.floor(Math.random() * 50) + 12);
      
      const saved = localStorage.getItem('charthub_wishlist');
      const wishlist = saved ? JSON.parse(saved) : [];
      setIsInWishlist(wishlist.some((i: any) => i.id === product.id));

      async function fetchData() {
        aiProductDescriptionGeneration({
          productName: product!.name,
          category: product!.category,
          brand: product!.brand,
          keyFeatures: product!.features,
          targetAudience: 'Enterprise consumers',
          keywords: ['premium', 'innovative', 'efficient']
        }).then(res => setEnhancedDesc(res.description));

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

      // Dynamic viewer update
      const interval = setInterval(() => {
        setViewers(prev => Math.max(5, prev + (Math.random() > 0.5 ? 1 : -1)));
      }, 5000);
      return () => clearInterval(interval);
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
    toast({ title: "Added to Cart", description: `${product.name} is now in your bag.` });
  };

  const buyNow = () => {
    addToCart();
    router.push('/checkout');
  };

  const toggleWishlist = () => {
    const existing = localStorage.getItem('charthub_wishlist');
    let wishlist = existing ? JSON.parse(existing) : [];
    if (isInWishlist) {
      wishlist = wishlist.filter((i: any) => i.id !== product.id);
      setIsInWishlist(false);
    } else {
      wishlist.push(product);
      setIsInWishlist(true);
    }
    localStorage.setItem('charthub_wishlist', JSON.stringify(wishlist));
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const handleShareToEarn = () => {
    toast({
      title: "Shared Successfully!",
      description: `Referral link for ${product.name} copied to clipboard. Earn $${product.resellCommission || 5} when a friend buys.`,
    });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'product enterprise';

  return (
    <div className="min-h-screen bg-white pb-32">
      <Header />
      
      <main className="max-w-[1500px] mx-auto px-4 py-8">
        {/* Real-Time Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-gray-50 p-4 rounded-2xl border border-gray-100">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                <Users className="w-4 h-4 text-primary animate-pulse" />
                <span>{viewers} people viewing this right now</span>
              </div>
              <div className="hidden md:flex items-center gap-2 text-xs font-bold text-emerald-600">
                <TrendingUp className="w-4 h-4" />
                <span>High Demand: 42 orders in last 24h</span>
              </div>
           </div>
           <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-primary">
              <Timer className="w-3.5 h-3.5" />
              Next Delivery: Tomorrow by 10 AM
           </div>
        </div>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href={`/?category=${product.category}`} className="hover:underline">{product.category}</Link>
          <span>›</span>
          <span className="font-bold text-gray-800">{product.brand}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="relative aspect-square border rounded-3xl overflow-hidden bg-white mb-6 group shadow-sm">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-12 transition-transform duration-700 group-hover:scale-110"
                    priority
                    data-ai-hint={imageHint}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                    <ImageOff className="w-16 h-16 text-gray-300" />
                  </div>
                )}
                <div className="absolute top-6 right-6 flex flex-col gap-3">
                  <Button 
                    variant="secondary" 
                    size="icon" 
                    onClick={toggleWishlist}
                    className={`rounded-full shadow-2xl transition-all ${isInWishlist ? 'text-red-500 bg-red-50' : 'bg-white/80 backdrop-blur-md'}`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="secondary" size="icon" className="rounded-full shadow-2xl bg-white/80 backdrop-blur-md">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              
              {/* Reseller Social Proof Card */}
              <Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-100 p-6 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-emerald-800">Reseller Opportunity</h4>
                    <p className="text-xs text-emerald-600">Join 50,000+ NexCart resellers</p>
                  </div>
                  <Badge className="bg-emerald-600 text-white border-none font-bold">VIP PROGRAM</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-emerald-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-emerald-600">Your Margin</span>
                    <span className="text-2xl font-bold text-emerald-700">${product.resellCommission || 10}</span>
                  </div>
                  <Button onClick={handleShareToEarn} className="bg-emerald-600 hover:bg-emerald-700 rounded-xl h-11 px-6 font-bold gap-2 shadow-lg shadow-emerald-200">
                     Copy Referral Link
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-4">
            <div className="space-y-2 mb-4">
               <Badge variant="outline" className="border-primary/30 text-primary font-bold px-3 py-1 bg-primary/5">NEXCART VERIFIED</Badge>
               <h1 className="text-3xl font-bold text-gray-900 leading-tight">{product.name}</h1>
            </div>
            
            <Link href={`/?q=${product.brand}`} className="text-sm font-bold text-primary hover:underline mb-4 block">
              Official {product.brand} Flagship Store
            </Link>
            
            <div className="flex items-center gap-2 mb-6 pb-6 border-b border-gray-100">
              <div className="flex items-center bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1.5" />
                <span className="text-sm font-bold text-amber-700">{product.rating}</span>
              </div>
              <span className="text-sm text-gray-500 font-medium">| {product.reviewsCount.toLocaleString()} Verified Reviews</span>
              <div className="ml-auto flex items-center gap-1.5">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">In High Demand</span>
              </div>
            </div>

            {/* Reward Points */}
            {product.coinReward && (
              <div className="mb-8 p-5 bg-gradient-to-r from-amber-50 to-white rounded-3xl border border-amber-200 flex items-center gap-4 relative overflow-hidden group cursor-pointer">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform">
                  <Coins className="w-7 h-7" />
                </div>
                <div className="z-10">
                  <p className="text-sm font-bold text-amber-900">NexCoins Mega Benefit</p>
                  <p className="text-xs text-amber-700">Earn <b className="text-lg">{product.coinReward}</b> NexCoins. Redeem for instant $12.40 discount.</p>
                </div>
                <Zap className="absolute -right-2 -bottom-2 w-20 h-20 text-amber-200/30 -rotate-12" />
              </div>
            )}

            <div className="space-y-6 mb-8">
              <div className="flex items-baseline gap-3">
                {product.onSale && (
                  <span className="text-3xl text-red-600 font-light">-{Math.round((1 - (product.discountPrice! / product.price)) * 100)}%</span>
                )}
                <div className="flex items-start">
                  <span className="text-lg mt-1 font-bold">$</span>
                  <span className="text-5xl font-bold tracking-tighter">{(product.discountPrice || product.price).toFixed(0)}</span>
                  <span className="text-xl mt-1 font-bold">{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                </div>
              </div>
              {product.onSale && (
                <p className="text-sm font-medium text-gray-500">MSRP: <span className="line-through">${product.price.toFixed(2)}</span></p>
              )}
            </div>

            {/* AI Insights Card */}
            <Card className="bg-blue-50/40 p-6 rounded-3xl border border-blue-100/50 mb-8 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-blue-600 rounded-lg">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">NexAI Product Insight</span>
              </div>
              <p className="text-sm leading-relaxed text-blue-900 font-medium italic">
                {enhancedDesc || "Analyzing global market trends and verified user reviews for this flagship device..."}
              </p>
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 rounded-full -translate-y-12 translate-x-12" />
            </Card>

            <div className="space-y-4 mb-8">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Info className="w-5 h-5 text-gray-400" /> Executive Features
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.features.map(feat => (
                  <li key={feat} className="text-sm text-gray-700 flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Buy Box Column */}
          <div className="lg:col-span-3">
            <Card className="rounded-3xl border border-gray-200 shadow-2xl sticky top-28 bg-white overflow-hidden">
              <div className="p-6 space-y-6">
                <div className="flex items-start justify-between">
                   <div className="flex items-start">
                      <span className="text-sm mt-1 font-bold">$</span>
                      <span className="text-3xl font-bold tracking-tight">{(product.discountPrice || product.price).toFixed(0)}</span>
                      <span className="text-sm mt-1 font-bold">{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                   </div>
                   {product.onSale && (
                     <Badge className="bg-red-600 text-white border-none font-bold">LIMITED DEAL</Badge>
                   )}
                </div>

                {/* Real-Time Flash countdown */}
                {product.onSale && (
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100 animate-pulse-soft">
                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Ending Soon</span>
                    <span className="text-sm font-mono font-bold text-red-700">04:22:18</span>
                  </div>
                )}

                <div className="space-y-4 text-sm font-medium">
                  <div className="flex items-start gap-3">
                    <Truck className="w-5 h-5 text-gray-400 shrink-0" />
                    <div>
                      <p className="text-emerald-700 font-bold">FREE Prime Delivery</p>
                      <p className="text-[11px] text-gray-500">Order in 12h 14m to get it by <span className="text-foreground font-bold underline">Tomorrow</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <span className="text-primary hover:underline cursor-pointer">Deliver to Alex - NYC 10001</span>
                  </div>
                </div>

                <div className="space-y-2 py-4">
                  <div className={`flex items-center gap-2 text-lg font-bold mb-2 ${product.stock < 20 ? 'text-red-600' : 'text-emerald-700'}`}>
                    {product.stock > 0 ? (
                      <>
                        <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                        {product.stock < 20 ? `Only ${product.stock} left in stock` : 'In Stock & Ready to Ship'}
                      </>
                    ) : 'Out of Stock'}
                  </div>
                  <Button onClick={addToCart} className="w-full h-12 bg-primary hover:bg-primary/90 text-white border-none rounded-xl shadow-lg shadow-primary/20 font-bold text-lg transition-all active:scale-95">
                    Add to Cart
                  </Button>
                  <Button onClick={buyNow} className="w-full h-12 bg-accent hover:bg-accent/90 text-white border-none rounded-xl shadow-lg shadow-accent/20 font-bold text-lg transition-all active:scale-95">
                    Buy It Now
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-500 pt-2 border-t">
                  <span>Merchant</span>
                  <span className="text-gray-900 font-bold">{product.soldBy || 'NexCart Global'}</span>
                  <span>Origin</span>
                  <span className="text-gray-900 font-bold">{product.shipsFrom || 'California, USA'}</span>
                  <span>Returns</span>
                  <span className="text-primary hover:underline cursor-pointer">30-Day Policy</span>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 flex flex-col gap-4 border-t">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                  <div className="text-[10px]">
                    <p className="font-bold uppercase tracking-widest text-gray-900">End-to-End Secure</p>
                    <p className="text-gray-500">NexCart Guard™ encryption active</p>
                  </div>
                </div>
                <Separator />
                <Button variant="ghost" onClick={toggleWishlist} className="w-full justify-center text-xs font-bold text-primary hover:bg-primary/5 rounded-xl py-2 h-auto">
                  Save to Global Wishlist
                </Button>
              </div>
            </Card>
          </div>
        </div>

        <Separator className="my-20" />

        {/* Dynamic Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Reviews Sidebar */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-6">Customer Voice</h3>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-bold text-5xl tracking-tighter">{product.rating}</span>
              <div className="space-y-0.5">
                <div className="flex">
                   {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{product.reviewsCount.toLocaleString()} TOTAL</p>
              </div>
            </div>
            
            <div className="space-y-4 mt-10">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-4 text-sm font-bold group cursor-pointer">
                  <span className="w-12 text-gray-600 group-hover:text-primary transition-colors">{star} star</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden border border-gray-100">
                    <div 
                      className="bg-primary h-full rounded-full shadow-sm" 
                      style={{ width: star === 5 ? '80%' : star === 4 ? '15%' : '2%' }}
                    />
                  </div>
                  <span className="w-10 text-gray-400 text-right">{star === 5 ? '80%' : star === 4 ? '15%' : '2%'}</span>
                </div>
              ))}
            </div>
            
            <Button variant="outline" className="w-full mt-12 h-12 rounded-xl font-bold border-gray-200 hover:border-primary hover:text-primary transition-all">
              Write a Verified Review
            </Button>
          </div>

          {/* Analysis and Details */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="insights" className="w-full">
              <TabsList className="bg-transparent border-b rounded-none h-14 w-full justify-start gap-12 mb-10 overflow-x-auto no-scrollbar">
                <TabsTrigger value="insights" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold transition-all h-full">
                  AI NexScore™
                </TabsTrigger>
                <TabsTrigger value="specs" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold transition-all h-full">
                  Technical Blueprints
                </TabsTrigger>
                <TabsTrigger value="reviews" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold transition-all h-full">
                  Verified Experiences
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="insights">
                {analyzing ? (
                  <div className="flex flex-col items-center py-20 gap-4 text-gray-400">
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    <p className="text-xs font-bold uppercase tracking-widest animate-pulse">Synchronizing Global Feedback...</p>
                  </div>
                ) : analysis ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="md:col-span-2 space-y-8">
                      <div className="bg-gray-50/50 p-8 rounded-3xl border border-dashed border-gray-200">
                        <h4 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                          <Sparkles className="w-5 h-5" /> Executive Sentiment Summary
                        </h4>
                        <p className="text-gray-700 leading-relaxed font-medium text-lg italic pl-6 border-l-4 border-primary">"{analysis.summary}"</p>
                      </div>
                      <div className="grid grid-cols-2 gap-8">
                        <Card className="p-6 bg-emerald-50/30 border-emerald-100 rounded-2xl">
                          <h5 className="text-emerald-700 font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                             <TrendingUp className="w-4 h-4" /> Why users love it
                          </h5>
                          <ul className="space-y-3">
                            {analysis.positiveInsights.map((insight, i) => (
                              <li key={i} className="text-xs font-bold text-gray-700 flex items-start gap-3">
                                <Check className="w-4 h-4 text-emerald-500 shrink-0" /> {insight}
                              </li>
                            ))}
                          </ul>
                        </Card>
                        <Card className="p-6 bg-amber-50/30 border-amber-100 rounded-2xl">
                          <h5 className="text-amber-700 font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                             <Info className="w-4 h-4" /> Potential Concerns
                          </h5>
                          <ul className="space-y-3">
                            {analysis.negativeInsights.map((insight, i) => (
                              <li key={i} className="text-xs font-bold text-gray-700 flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" /> {insight}
                              </li>
                            ))}
                          </ul>
                        </Card>
                      </div>
                    </div>
                    <div className="bg-white p-8 rounded-[2.5rem] border shadow-2xl shadow-primary/5 text-center flex flex-col items-center justify-center relative overflow-hidden group">
                      <div className="relative mb-6 z-10">
                        <svg className="w-32 h-32 transform -rotate-90">
                          <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
                          <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-primary transition-all duration-1000 ease-out" strokeDasharray="377" strokeDashoffset={377 - (377 * analysis.recommendationScore / 100)} strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-4xl font-bold tracking-tighter">{analysis.recommendationScore}</span>
                          <span className="text-[10px] font-bold text-primary">SCORE</span>
                        </div>
                      </div>
                      <h4 className="font-bold text-xl mb-2">NexScore™ Elite</h4>
                      <p className="text-[11px] text-gray-500 font-medium px-4">Synthesized from 12,420+ real-time verified purchase signals.</p>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full translate-x-16 -translate-y-16 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 text-gray-400 italic font-bold">NexScore Engine currently initializing...</div>
                )}
              </TabsContent>
              
              <TabsContent value="specs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex flex-col border-b border-gray-100 pb-4 group">
                      <span className="text-xs font-bold text-primary uppercase tracking-widest mb-1 group-hover:translate-x-1 transition-transform">{key}</span>
                      <span className="text-lg font-medium text-gray-800">{value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews">
                <div className="space-y-12">
                  {reviews.map(review => (
                    <div key={review.id} className="space-y-4 p-8 bg-gray-50/30 rounded-3xl border border-gray-100">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center text-lg font-bold text-gray-600 shadow-sm">
                          {review.userName.charAt(0)}
                        </div>
                        <div>
                          <span className="text-lg font-bold block">{review.userName}</span>
                          <div className="flex items-center gap-2">
                             <Badge className="bg-emerald-100 text-emerald-700 border-none font-bold text-[10px] px-2 py-0">VERIFIED PURCHASE</Badge>
                             <span className="text-[10px] text-gray-400 font-bold">Reviewed on {new Date(review.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                         {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                        ))}
                      </div>
                      <p className="text-base text-gray-700 leading-relaxed font-medium">{review.comment}</p>
                      <div className="flex items-center gap-6 pt-4">
                        <Button variant="outline" className="h-9 px-6 rounded-xl border-gray-200 font-bold text-xs gap-2 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all">
                           Helpful Review?
                        </Button>
                        <span className="text-xs text-gray-400 font-bold cursor-pointer hover:underline uppercase tracking-widest">Report Concern</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
