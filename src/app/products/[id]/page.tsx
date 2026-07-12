"use client";

import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Truck, ShoppingCart, Heart, Share2, Check, Sparkles, Loader2, Info, MapPin, ShieldCheck, Coins, Zap, Users, Timer, TrendingUp, Play, ArrowRight, Minus, Plus, Repeat } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, useMemo } from 'react';
import { aiProductDescriptionGeneration } from '@/ai/flows/ai-product-description-generation';
import { analyzeReviews, ReviewAnalysisOutput } from '@/ai/flows/ai-review-analyzer';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from '@/components/ui/card';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useUser, useFirestore } from '@/firebase';
import ProductCard from '@/components/products/product-card';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);
  
  const { user } = useUser();
  const { firestore } = useFirestore();
  const { toast } = useToast();

  const [enhancedDesc, setEnhancedDesc] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ReviewAnalysisOutput | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [viewers, setViewers] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const relatedProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => p.id !== id && p.category === product?.category).slice(0, 4);
  }, [id, product]);

  const frequentlyBought = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => p.id !== id).slice(2, 4);
  }, [id]);

  const images = useMemo(() => {
    if (!product) return [];
    return product.images?.length ? product.images : [product.image];
  }, [product]);

  useEffect(() => {
    if (product) {
      setViewers(Math.floor(Math.random() * 50) + 12);
      if (product.variants?.colors?.length) setSelectedColor(product.variants.colors[0]);
      if (product.variants?.sizes?.length) setSelectedSize(product.variants.sizes[0]);

      aiProductDescriptionGeneration({
        productName: product.name,
        category: product.category,
        brand: product.brand,
        keyFeatures: product.features,
        targetAudience: 'Enterprise consumers',
        keywords: ['premium', 'innovative', 'efficient']
      }).then(res => setEnhancedDesc(res.description));

      if (reviews.length > 0) {
        setAnalyzing(true);
        analyzeReviews({
          productName: product.name,
          reviews: reviews.map(r => ({ rating: r.rating, comment: r.comment }))
        }).then(res => {
          setAnalysis(res);
          setAnalyzing(false);
        });
      }

      const interval = setInterval(() => {
        setViewers(prev => Math.max(5, prev + (Math.random() > 0.5 ? 1 : -1)));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [id, product]);

  const addToCart = async () => {
    if (!product) return;
    if (user && firestore) {
      const cartRef = doc(firestore, 'carts', user.uid);
      const cartDoc = await getDoc(cartRef);
      let items = cartDoc.exists() ? cartDoc.data().items : [];
      const itemIndex = items.findIndex((i: any) => i.id === product.id && i.selectedColor === selectedColor && i.selectedSize === selectedSize);
      if (itemIndex > -1) items[itemIndex].quantity += quantity;
      else items.push({ ...product, quantity, selectedColor, selectedSize, image: images[0] });
      await setDoc(cartRef, { items, updatedAt: new Date().toISOString() }, { merge: true });
    } else {
      const existing = localStorage.getItem('charthub_cart');
      const cart = existing ? JSON.parse(existing) : [];
      const itemIndex = cart.findIndex((i: any) => i.id === product.id);
      if (itemIndex > -1) cart[itemIndex].quantity += quantity;
      else cart.push({ ...product, quantity, selectedColor, selectedSize });
      localStorage.setItem('charthub_cart', JSON.stringify(cart));
    }
    window.dispatchEvent(new Event('cart-updated'));
    toast({ title: "Inventory Synchronized", description: `${product.name} allocated to your global bag.` });
  };

  const buyNow = () => {
    addToCart();
    router.push('/checkout');
  };

  if (!product) return <div className="p-20 text-center font-black uppercase tracking-widest text-gray-400">Resource Offline</div>;

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#020617] pb-40">
      <Header />
      
      <main className="max-w-[1600px] mx-auto px-8 py-12">
        {/* Real-Time Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 mb-12 bg-white dark:bg-white/5 p-6 rounded-[2.5rem] border border-gray-100 dark:border-white/10 shadow-xl shadow-black/5">
           <div className="flex items-center gap-10">
              <div className="flex items-center gap-3 text-sm font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                <Users className="w-5 h-5 text-primary animate-pulse" />
                <span>{viewers} ACTIVE SESSIONS MONITORING THIS ITEM</span>
              </div>
              <div className="hidden md:flex items-center gap-3 text-sm font-black text-emerald-600 uppercase tracking-widest">
                <TrendingUp className="w-5 h-5" />
                <span>HIGH VELOCITY: {Math.floor(Math.random() * 100) + 50} ACQUISITIONS IN 24H</span>
              </div>
           </div>
           <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-primary">
              <Timer className="w-4 h-4" />
              PRIORITY DELIVERY: TOMORROW BY 09:00 AM
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Gallery Column */}
          <div className="lg:col-span-6">
            <div className="sticky top-32 space-y-8">
              <div className="relative aspect-square bg-white dark:bg-white/5 rounded-[4rem] overflow-hidden group shadow-2xl border border-gray-100 dark:border-white/5 p-16">
                <Image
                  src={images[selectedImage] || product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-12 transition-transform duration-1000 group-hover:scale-105"
                  priority
                />
                <div className="absolute top-10 right-10 flex flex-col gap-5">
                  <Button 
                    variant="secondary" 
                    size="icon" 
                    onClick={() => setIsInWishlist(!isInWishlist)}
                    className={`w-14 h-14 rounded-3xl shadow-2xl transition-all border-none ${isInWishlist ? 'text-red-500 bg-red-50' : 'bg-white/80 dark:bg-black/60 backdrop-blur-3xl'}`}
                  >
                    <Heart className={`w-6 h-6 ${isInWishlist ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="secondary" size="icon" className="w-14 h-14 rounded-3xl shadow-2xl bg-white/80 dark:bg-black/60 backdrop-blur-3xl border-none">
                    <Share2 className="w-6 h-6" />
                  </Button>
                </div>
              </div>

              {/* Thumbnail strip */}
              {images.length > 1 && (
                <div className="flex gap-6 overflow-x-auto no-scrollbar py-2">
                  {images.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-28 h-28 rounded-[2rem] overflow-hidden border-4 transition-all shrink-0 bg-white dark:bg-white/5 ${selectedImage === idx ? 'border-primary' : 'border-transparent opacity-60'}`}
                    >
                      <Image src={img} alt={`Angle ${idx}`} fill className="object-cover p-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-6 space-y-12">
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                 <Badge variant="outline" className="border-primary/30 text-primary font-black px-5 py-1.5 bg-primary/5 uppercase tracking-[0.3em] text-[11px] rounded-full">ShopSphere Verified</Badge>
                 <Badge className="bg-emerald-500/10 text-emerald-600 border-none font-black text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full">In Stock: Prime Ready</Badge>
               </div>
               <h1 className="text-5xl md:text-6xl font-headline font-black text-gray-900 dark:text-white leading-[1.1] tracking-tighter">{product.name}</h1>
               <div className="flex items-center gap-6">
                 <Link href={`/?q=${product.brand}`} className="text-lg font-black text-primary hover:underline flex items-center gap-2">
                   {product.brand} Flagship Store <ArrowRight className="w-4 h-4" />
                 </Link>
                 <div className="flex items-center gap-2 bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/20">
                   <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                   <span className="text-sm font-black text-amber-700">{product.rating}</span>
                   <span className="text-xs font-bold text-amber-600/60 ml-2 uppercase tracking-widest">{product.reviewsCount.toLocaleString()} Reviews</span>
                 </div>
               </div>
            </div>
            
            <Separator className="bg-gray-100 dark:bg-white/5" />

            {/* Pricing Section */}
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-baseline gap-4">
                  {product.onSale && (
                    <span className="text-5xl text-red-600 font-light tracking-tighter">-{Math.round((1 - (product.discountPrice! / product.price)) * 100)}%</span>
                  )}
                  <div className="flex items-start">
                    <span className="text-2xl mt-2 font-black text-gray-900 dark:text-white">$</span>
                    <span className="text-7xl font-black tracking-tighter text-gray-900 dark:text-white leading-none">{(product.discountPrice || product.price).toFixed(0)}</span>
                    <span className="text-2xl mt-2 font-black text-gray-900 dark:text-white">.{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                  </div>
                </div>
                {product.onSale && (
                  <p className="text-lg font-bold text-gray-400 uppercase tracking-widest">List Price: <span className="line-through">${product.price.toFixed(2)}</span></p>
                )}
              </div>

              <div className="text-right space-y-2">
                <div className="flex items-center gap-3 justify-end text-emerald-600 font-black uppercase tracking-widest text-sm">
                   <Truck className="w-5 h-5" /> Express Global Logistics Enabled
                </div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Transaction Protected by ShopSphere Guard™</p>
              </div>
            </div>

            {/* AI Insights Card */}
            <Card className="bg-blue-500/5 dark:bg-primary/10 p-10 rounded-[3.5rem] border border-primary/20 relative overflow-hidden group">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-primary rounded-2xl shadow-xl shadow-primary/20">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-black uppercase tracking-[0.3em] text-primary">SphereAI Intelligence Suite</span>
                </div>
                <Badge variant="outline" className="border-primary/30 text-primary font-bold px-3">Real-Time Synthesis</Badge>
              </div>
              <p className="text-xl leading-relaxed text-blue-900 dark:text-blue-100 font-medium italic">
                "{enhancedDesc || "Synthesizing market metadata and global customer sentiment for this premium SKU..."}"
              </p>
              <div className="mt-8 flex gap-6">
                <div className="flex flex-col gap-1">
                   <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Acquisition Priority</span>
                   <span className="text-xl font-black text-primary">HIGH</span>
                </div>
                <div className="flex flex-col gap-1 border-l pl-6 border-primary/20">
                   <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Value Efficiency</span>
                   <span className="text-xl font-black text-emerald-500">OPTIMAL</span>
                </div>
              </div>
            </Card>

            {/* Purchase Action Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-6">
                  <div className="flex items-center justify-between bg-white dark:bg-white/5 p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
                    <span className="text-sm font-black uppercase tracking-widest text-gray-500">Inventory Units</span>
                    <div className="flex items-center gap-6">
                      <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-primary/10" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="w-4 h-4" /></Button>
                      <span className="text-2xl font-black w-8 text-center">{quantity}</span>
                      <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl hover:bg-primary/10" onClick={() => setQuantity(Math.min(10, quantity + 1))}><Plus className="w-4 h-4" /></Button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-5 bg-amber-50 dark:bg-amber-500/10 rounded-3xl border border-amber-200 dark:border-amber-500/20">
                    <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-400/20">
                       <Coins className="w-6 h-6 text-white fill-current" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Rewards Program</p>
                      <p className="text-sm font-black text-amber-900 dark:text-amber-100">Earn {product.coinReward || 50} NexCoins with this purchase</p>
                    </div>
                  </div>
               </div>

               <div className="space-y-4">
                  <Button onClick={addToCart} className="w-full h-20 bg-primary hover:bg-primary/90 text-white rounded-[2rem] shadow-2xl shadow-primary/30 font-black text-2xl tracking-tight transition-transform hover:scale-[1.02] active:scale-95 group">
                    Add to Bag <ShoppingCart className="ml-3 w-7 h-7 group-hover:rotate-12 transition-transform" />
                  </Button>
                  <Button onClick={buyNow} variant="outline" className="w-full h-20 bg-white dark:bg-white/5 border-2 border-gray-900 dark:border-white/40 text-gray-900 dark:text-white rounded-[2rem] font-black text-2xl tracking-tight transition-transform hover:scale-[1.02] active:scale-95">
                    Acquire Instantly
                  </Button>
               </div>
            </div>

            {/* Frequently Bought Together */}
            <div className="bg-white dark:bg-white/5 p-10 rounded-[4rem] border border-gray-100 dark:border-white/10">
              <h3 className="text-2xl font-black tracking-tight mb-8 flex items-center gap-3">
                 <Repeat className="w-6 h-6 text-primary" /> Strategically Bundled
              </h3>
              <div className="flex flex-col md:flex-row items-center gap-10">
                 <div className="flex items-center gap-6">
                    <div className="relative w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-3xl p-3 border">
                       <Image src={product.image} alt="Main" fill className="object-contain p-2" />
                    </div>
                    <Plus className="text-gray-300 w-8 h-8" />
                    {frequentlyBought.map(item => (
                      <Link key={item.id} href={`/products/${item.id}`} className="relative w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-3xl p-3 border hover:border-primary transition-all">
                        <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                      </Link>
                    ))}
                 </div>
                 <div className="flex-1 text-center md:text-left">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Total Bundle Value</p>
                    <p className="text-3xl font-black text-primary">${(product.price + frequentlyBought.reduce((acc, i) => acc + i.price, 0)).toFixed(2)}</p>
                    <Button variant="link" className="text-primary font-black uppercase tracking-widest text-[10px] h-auto p-0 mt-2">Add all 3 to bag</Button>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Details Tabs */}
        <div className="mt-40">
          <Tabs defaultValue="insights" className="w-full">
            <TabsList className="bg-transparent border-b rounded-none h-16 w-full justify-start gap-16 mb-16 overflow-x-auto no-scrollbar">
              <TabsTrigger value="insights" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-xl font-black h-full uppercase tracking-widest">
                SphereScore™ Insights
              </TabsTrigger>
              <TabsTrigger value="specs" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-xl font-black h-full uppercase tracking-widest">
                System Specifications
              </TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-xl font-black h-full uppercase tracking-widest">
                Verified Global Feed
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="insights">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                 <div className="lg:col-span-2 space-y-10">
                    <div className="p-12 bg-white dark:bg-white/5 rounded-[4rem] border border-gray-100 dark:border-white/5 shadow-2xl">
                       <h4 className="text-3xl font-black tracking-tight mb-8">Executive Sentiment Analysis</h4>
                       {analyzing ? (
                         <div className="flex flex-col items-center py-10 gap-4 text-gray-400">
                           <Loader2 className="w-10 h-10 animate-spin text-primary" />
                           <p className="text-xs font-black uppercase tracking-[0.3em] animate-pulse">Running Neural Synthesis...</p>
                         </div>
                       ) : analysis ? (
                         <div className="space-y-10">
                            <p className="text-2xl leading-relaxed text-gray-700 dark:text-gray-200 font-medium italic border-l-8 border-primary pl-10">
                               "{analysis.summary}"
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
                               <div className="space-y-5">
                                  <h5 className="font-black text-emerald-600 uppercase tracking-widest text-sm">Strategic Advantages</h5>
                                  <ul className="space-y-3">
                                    {analysis.positiveInsights.map((ins, i) => (
                                      <li key={i} className="flex items-center gap-3 text-lg font-bold text-gray-600 dark:text-gray-300">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500" /> {ins}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <div className="space-y-5">
                                  <h5 className="font-black text-red-500 uppercase tracking-widest text-sm">Deployment Risks</h5>
                                  <ul className="space-y-3">
                                    {analysis.negativeInsights.map((ins, i) => (
                                      <li key={i} className="flex items-center gap-3 text-lg font-bold text-gray-600 dark:text-gray-300">
                                        <div className="w-2 h-2 rounded-full bg-red-500" /> {ins}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                            </div>
                         </div>
                       ) : null}
                    </div>
                 </div>
                 <div className="space-y-8">
                    <Card className="p-12 rounded-[4rem] border-none bg-primary text-white text-center flex flex-col items-center justify-center shadow-2xl shadow-primary/40 relative overflow-hidden">
                       <div className="relative z-10">
                          <div className="text-9xl font-black tracking-tighter leading-none">{analysis?.recommendationScore || 98}</div>
                          <p className="text-xs font-black uppercase tracking-[0.5em] mt-4 opacity-70">Global SphereScore</p>
                       </div>
                       <Sparkles className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 rotate-12" />
                    </Card>
                    <div className="p-10 bg-white dark:bg-white/5 rounded-[3.5rem] border border-gray-100 dark:border-white/5">
                       <h5 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6">Market Position</h5>
                       <div className="space-y-6">
                          <div className="space-y-2">
                             <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-1">
                                <span>Performance Efficiency</span>
                                <span className="text-primary">94%</span>
                             </div>
                             <div className="h-2.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-[94%]" />
                             </div>
                          </div>
                          <div className="space-y-2">
                             <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-1">
                                <span>Design Ergonomics</span>
                                <span className="text-accent">88%</span>
                             </div>
                             <div className="h-2.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-accent w-[88%]" />
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </TabsContent>

            <TabsContent value="specs">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="p-10 bg-white dark:bg-white/5 rounded-[3rem] border border-gray-50 dark:border-white/5 group hover:border-primary/30 transition-all">
                    <span className="text-xs font-black text-primary uppercase tracking-[0.3em] mb-3 block">{key}</span>
                    <span className="text-2xl font-black text-gray-800 dark:text-gray-100 tracking-tight">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="space-y-10">
                {reviews.map(review => (
                  <div key={review.id} className="p-12 bg-white dark:bg-white/5 rounded-[4rem] border border-gray-50 dark:border-white/5 hover:shadow-2xl transition-all">
                    <div className="flex items-center gap-6 mb-8">
                      <div className="w-16 h-16 bg-primary/10 rounded-[1.5rem] flex items-center justify-center text-2xl font-black text-primary">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-black">{review.userName}</span>
                          <Badge className="bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-none font-black text-[10px] px-3 py-1 uppercase tracking-widest rounded-full">Authenticated Purchase</Badge>
                        </div>
                        <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mt-1">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mb-6">
                       {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200 dark:text-gray-700'}`} />
                      ))}
                    </div>
                    <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-medium">{review.comment}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Similar Global Discovery */}
        <section className="mt-40">
           <div className="flex items-center justify-between mb-16">
              <div className="space-y-2">
                 <h2 className="text-5xl font-black tracking-tighter">Strategic Peer Options</h2>
                 <p className="text-muted-foreground text-lg font-medium">Alternative acquisitions derived from cross-category market trends.</p>
              </div>
              <Button size="lg" variant="outline" className="h-14 rounded-2xl font-black uppercase tracking-widest px-10">Explore Full Hub</Button>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
             {relatedProducts.map(p => (
               <ProductCard key={p.id} product={p} />
             ))}
           </div>
        </section>
      </main>
      <Toaster />
    </div>
  );
}