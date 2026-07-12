"use client";

import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Truck, ShoppingCart, Heart, Share2, Sparkles, Loader2, Timer, TrendingUp, Minus, Plus, Repeat, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, useMemo } from 'react';
import { aiProductDescriptionGeneration } from '@/ai/flows/ai-product-description-generation';
import { analyzeReviews, ReviewAnalysisOutput } from '@/ai/flows/ai-review-analyzer';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from '@/components/ui/card';
import { doc, setDoc } from 'firebase/firestore';
import { useUser, useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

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

  const images = useMemo(() => {
    if (!product) return [];
    return product.images?.length ? product.images : [product.image];
  }, [product]);

  const frequentlyBought = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => p.id !== id).slice(0, 2);
  }, [id]);

  useEffect(() => {
    if (product) {
      setViewers(Math.floor(Math.random() * 80) + 20);
      if (product.variants?.colors?.length) setSelectedColor(product.variants.colors[0]);
      if (product.variants?.sizes?.length) setSelectedSize(product.variants.sizes[0]);

      aiProductDescriptionGeneration({
        productName: product.name,
        category: product.category,
        brand: product.brand,
        keyFeatures: product.features,
        targetAudience: 'Enterprise consumers',
        keywords: ['premium', 'efficient', 'next-gen']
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
        setViewers(prev => Math.max(10, prev + (Math.random() > 0.5 ? 2 : -2)));
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [id, product]);

  const addToCart = () => {
    if (!product) return;
    if (user && firestore) {
      const cartRef = doc(firestore, 'carts', user.uid);
      const cartData = { 
        lastAddedId: product.id,
        updatedAt: new Date().toISOString()
      };
      
      setDoc(cartRef, cartData, { merge: true })
        .catch(async (serverError) => {
          const permissionError = new FirestorePermissionError({
            path: cartRef.path,
            operation: 'write',
            requestResourceData: cartData,
          } satisfies SecurityRuleContext);
          errorEmitter.emit('permission-error', permissionError);
        });
    } else {
      const existing = localStorage.getItem('charthub_cart');
      const cart = existing ? JSON.parse(existing) : [];
      const itemIndex = cart.findIndex((i: any) => i.id === product.id);
      if (itemIndex > -1) cart[itemIndex].quantity += quantity;
      else cart.push({ ...product, quantity, selectedColor, selectedSize });
      localStorage.setItem('charthub_cart', JSON.stringify(cart));
    }
    window.dispatchEvent(new Event('cart-updated'));
    toast({ title: "Inventory Indexed", description: `${product.name} reserved in your regional bag.` });
  };

  if (!product) return <div className="p-40 text-center font-black uppercase tracking-[0.5em] text-gray-300">SKU OFFLINE</div>;

  return (
    <div className="min-h-screen bg-background pb-60">
      <Header />
      
      <main className="max-w-[1700px] mx-auto px-12 py-16">
        {/* Market Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-10 mb-16 bg-white dark:bg-white/5 p-8 rounded-[3rem] border border-gray-100 dark:border-white/10 shadow-3xl shadow-black/5">
           <div className="flex items-center gap-12">
              <div className="flex items-center gap-4 text-[11px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-[0.3em]">
                <Timer className="w-6 h-6 text-primary animate-pulse" />
                <span>{viewers} ACTIVE INTELLIGENCE SESSIONS MONITORING THIS SKU</span>
              </div>
              <div className="hidden md:flex items-center gap-4 text-[11px] font-black text-emerald-600 uppercase tracking-[0.3em]">
                <TrendingUp className="w-6 h-6" />
                <span>HIGH VELOCITY: {Math.floor(Math.random() * 200) + 100} ACQUISITIONS IN 24H</span>
              </div>
           </div>
           <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              <ShieldCheck className="w-5 h-5" />
              GUARANTEED DELIVERY: NEXT WORKING CYCLE BY 10:00 AM
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-7">
            <div className="sticky top-40 space-y-12">
              <div className="relative aspect-square bg-white dark:bg-white/5 rounded-[5rem] overflow-hidden group shadow-[0_60px_120px_rgba(0,0,0,0.1)] border border-gray-100 dark:border-white/5 p-24 interactive-glow">
                <Image
                  src={images[selectedImage] || product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-16 transition-transform duration-[1.5s] group-hover:scale-105"
                  priority
                />
                <div className="absolute top-12 right-12 flex flex-col gap-6">
                  <Button 
                    variant="secondary" 
                    size="icon" 
                    onClick={() => setIsInWishlist(!isInWishlist)}
                    className={`w-16 h-16 rounded-[2rem] shadow-3xl transition-all border-none ${isInWishlist ? 'text-red-500 bg-red-50' : 'bg-white/90 dark:bg-black/80 backdrop-blur-3xl'}`}
                  >
                    <Heart className={`w-7 h-7 ${isInWishlist ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="secondary" size="icon" className="w-16 h-16 rounded-[2rem] shadow-3xl bg-white/90 dark:bg-black/80 backdrop-blur-3xl border-none">
                    <Share2 className="w-7 h-7" />
                  </Button>
                </div>
              </div>

              {images.length > 1 && (
                <div className="flex gap-8 overflow-x-auto no-scrollbar py-4 px-2">
                  {images.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 transition-all shrink-0 bg-white dark:bg-white/5 ${selectedImage === idx ? 'border-primary shadow-2xl scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <Image src={img} alt={`Angle ${idx}`} fill className="object-cover p-4" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                 <Badge variant="outline" className="border-primary/40 text-primary font-black px-6 py-2 bg-primary/10 uppercase tracking-[0.4em] text-[10px] rounded-full">ShopSphere Authentic</Badge>
                 <Badge className="bg-emerald-500/10 text-emerald-600 border-none font-black text-[10px] uppercase tracking-[0.3em] px-6 py-2 rounded-full">Inventory: Verified</Badge>
               </div>
               <h1 className="text-6xl md:text-7xl font-headline font-black text-gray-900 dark:text-white leading-[0.95] tracking-tighter">
                  {product.name}
               </h1>
               <div className="flex items-center gap-10">
                 <Link href={`/?q=${product.brand}`} className="text-xl font-black text-primary hover:underline flex items-center gap-3 group">
                   {product.brand} Flagship Nexus <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                 </Link>
                 <div className="flex items-center gap-3 bg-amber-400/10 px-6 py-2 rounded-2xl border border-amber-400/20 shadow-inner">
                   <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                   <span className="text-base font-black text-amber-800">{product.rating}</span>
                   <span className="text-[10px] font-black text-amber-600/60 ml-4 uppercase tracking-widest">{product.reviewsCount.toLocaleString()} Feedbacks</span>
                 </div>
               </div>
            </div>
            
            <Separator className="bg-gray-100 dark:bg-white/5" />

            <div className="flex items-center justify-between">
              <div className="space-y-3">
                <div className="flex items-baseline gap-6">
                  {product.onSale && (
                    <span className="text-6xl text-red-600 font-light tracking-tighter">-{Math.round((1 - (product.discountPrice! / product.price)) * 100)}%</span>
                  )}
                  <div className="flex items-start">
                    <span className="text-3xl mt-2 font-black text-gray-900 dark:text-white">$</span>
                    <span className="text-8xl font-black tracking-tighter text-gray-900 dark:text-white leading-none">{(product.discountPrice || product.price).toFixed(0)}</span>
                    <span className="text-3xl mt-2 font-black text-gray-900 dark:text-white">.{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                  </div>
                </div>
                {product.onSale && (
                  <p className="text-xl font-black text-gray-400 uppercase tracking-[0.3em]">List Evaluation: <span className="line-through">${product.price.toFixed(2)}</span></p>
                )}
              </div>

              <div className="text-right space-y-3">
                <div className="flex items-center gap-4 justify-end text-emerald-600 font-black uppercase tracking-[0.2em] text-base">
                   <Truck className="w-6 h-6" /> Express Global Sync
                </div>
                <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em]">Transaction Protected by SphereGuard™</p>
              </div>
            </div>

            <Card className="bg-primary/5 dark:bg-primary/10 p-12 rounded-[4rem] border border-primary/20 relative overflow-hidden group interactive-glow">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-5">
                  <div className="p-3.5 bg-primary rounded-3xl shadow-3xl shadow-primary/40">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-[0.5em] text-primary">Sphere Intelligence Synthesis</span>
                </div>
                <Badge variant="outline" className="border-primary/40 text-primary font-black px-4 py-1 uppercase tracking-widest text-[9px]">Neural Summary</Badge>
              </div>
              <p className="text-2xl leading-relaxed text-blue-900 dark:text-blue-100 font-medium italic opacity-90">
                "{enhancedDesc || "Processing market metadata and cross-referencing global sentiment for this enterprise SKU..."}"
              </p>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-8">
                  <div className="flex items-center justify-between bg-white dark:bg-white/5 p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-inner">
                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-500">Allotment</span>
                    <div className="flex items-center gap-8">
                      <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl hover:bg-primary/10" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="w-5 h-5" /></Button>
                      <span className="text-3xl font-black w-10 text-center">{quantity}</span>
                      <Button variant="ghost" size="icon" className="w-12 h-12 rounded-2xl hover:bg-primary/10" onClick={() => setQuantity(Math.min(10, quantity + 1))}><Plus className="w-5 h-5" /></Button>
                    </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <Button onClick={addToCart} className="w-full h-24 bg-primary hover:bg-primary/90 text-white rounded-[2.5rem] shadow-[0_30px_60px_rgba(37,99,235,0.3)] font-black text-3xl tracking-tighter transition-all hover:scale-105 active:scale-95 group overflow-hidden relative">
                    Add to Bag <ShoppingCart className="ml-5 w-8 h-8 group-hover:rotate-12 transition-transform" />
                  </Button>
               </div>
            </div>

            {/* Strategic Bundle Module */}
            <div className="bg-white dark:bg-white/5 p-12 rounded-[4.5rem] border border-gray-100 dark:border-white/10 shadow-3xl shadow-black/5">
              <h3 className="text-3xl font-black tracking-tight mb-10 flex items-center gap-4">
                 <Repeat className="w-8 h-8 text-primary" /> Integrated Synthesis
              </h3>
              <div className="flex flex-col md:flex-row items-center gap-12">
                 <div className="flex items-center gap-8">
                    <div className="relative w-28 h-28 bg-gray-50/80 dark:bg-white/5 rounded-[2.5rem] p-4 border shadow-inner">
                       <Image src={product.image} alt="Main" fill className="object-contain p-4" />
                    </div>
                    <Plus className="text-gray-300 w-10 h-10" />
                    {frequentlyBought.map(item => (
                      <Link key={item.id} href={`/products/${item.id}`} className="relative w-28 h-28 bg-gray-50/80 dark:bg-white/5 rounded-[2.5rem] p-4 border hover:border-primary transition-all shadow-inner group">
                        <Image src={item.image} alt={item.name} fill className="object-contain p-4 transition-transform group-hover:scale-110" />
                      </Link>
                    ))}
                 </div>
                 <div className="flex-1 text-center md:text-left space-y-3">
                    <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em] mb-1">Total Nexus Value</p>
                    <p className="text-4xl font-black text-primary">${(product.price + frequentlyBought.reduce((acc, i) => acc + i.price, 0)).toFixed(2)}</p>
                    <Button variant="link" className="text-primary font-black uppercase tracking-[0.3em] text-[10px] h-auto p-0 mt-4 group">
                      Acquire Full Nexus <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Intelligence Tabs */}
        <div className="mt-60">
          <Tabs defaultValue="insights" className="w-full">
            <TabsList className="bg-transparent border-b rounded-none h-20 w-full justify-start gap-24 mb-20 overflow-x-auto no-scrollbar">
              <TabsTrigger value="insights" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-2xl font-black h-full uppercase tracking-[0.25em]">
                SphereScore™ Analytics
              </TabsTrigger>
              <TabsTrigger value="specs" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-2xl font-black h-full uppercase tracking-[0.25em]">
                Technical Blueprint
              </TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-2xl font-black h-full uppercase tracking-[0.25em]">
                Verified Intelligence
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="insights" className="animate-in fade-in slide-in-from-bottom-5 duration-700">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
                 <div className="lg:col-span-2 space-y-12">
                    <div className="p-16 bg-white dark:bg-white/5 rounded-[5rem] border border-gray-100 dark:border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.05)]">
                       <h4 className="text-4xl font-black tracking-tight mb-12">Executive Sentiment Synthesis</h4>
                       {analyzing ? (
                         <div className="flex flex-col items-center py-20 gap-8 text-gray-400">
                           <Loader2 className="w-16 h-16 animate-spin text-primary" />
                           <p className="text-[11px] font-black uppercase tracking-[0.5em] animate-pulse">Running Neural Optimization...</p>
                         </div>
                       ) : analysis ? (
                         <div className="space-y-12">
                            <p className="text-3xl leading-relaxed text-gray-700 dark:text-gray-200 font-medium italic border-l-[12px] border-primary pl-16">
                               "{analysis.summary}"
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8">
                               <Card className="rounded-[2.5rem] border-none bg-emerald-500/5 p-8">
                                 <h5 className="font-black text-[11px] uppercase tracking-[0.4em] text-emerald-600 mb-6 flex items-center gap-3">
                                   <TrendingUp className="w-5 h-5" /> Optimized Highlights
                                 </h5>
                                 <ul className="space-y-4">
                                   {analysis.positiveInsights.map((ins, i) => <li key={i} className="text-base font-bold text-gray-700 dark:text-gray-300 flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-emerald-500" /> {ins}</li>)}
                                 </ul>
                               </Card>
                               <Card className="rounded-[2.5rem] border-none bg-amber-500/5 p-8">
                                 <h5 className="font-black text-[11px] uppercase tracking-[0.4em] text-amber-600 mb-6">Market Considerations</h5>
                                 <ul className="space-y-4">
                                   {analysis.negativeInsights.map((ins, i) => <li key={i} className="text-base font-bold text-gray-700 dark:text-gray-300 flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-amber-500" /> {ins}</li>)}
                                 </ul>
                               </Card>
                            </div>
                         </div>
                       ) : (
                         <p className="text-xl text-muted-foreground font-medium opacity-60">No verified data for synthesis yet.</p>
                       )}
                    </div>
                 </div>
              </div>
            </TabsContent>

            <TabsContent value="specs" className="animate-in fade-in slide-in-from-bottom-5 duration-700">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="p-12 bg-white dark:bg-white/5 rounded-[3.5rem] border border-gray-50 dark:border-white/5 group hover:border-primary/40 transition-all shadow-sm interactive-glow">
                    <span className="text-[11px] font-black text-primary uppercase tracking-[0.4em] mb-4 block">{key}</span>
                    <span className="text-3xl font-black text-gray-800 dark:text-gray-100 tracking-tight leading-none">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}