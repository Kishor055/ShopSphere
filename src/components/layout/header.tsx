"use client";

import Link from 'next/link';
import { ShoppingCart, Search, MapPin, Menu, ChevronDown, User, Heart, Package, LogOut, Settings, Coins, Globe, Zap, Bell, Languages, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Badge } from '@/components/ui/badge';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [searchValue, setSearchValue] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [language, setLanguage] = useState('EN');
  const { auth } = useAuth();
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    const updateCounts = () => {
      const savedCart = localStorage.getItem('charthub_cart');
      if (savedCart) {
        const items = JSON.parse(savedCart);
        setCartCount(items.reduce((acc: number, item: any) => acc + item.quantity, 0));
      }
    };
    updateCounts();
    window.addEventListener('cart-updated', updateCounts);
    return () => window.removeEventListener('cart-updated', updateCounts);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) router.push(`/?q=${encodeURIComponent(searchValue.trim())}`);
    else router.push('/');
  };

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/');
    }
  };

  return (
    <header className="w-full z-50 sticky top-0 shadow-xl">
      {/* Top Enterprise Ticker */}
      <div className="bg-primary text-white text-[10px] h-7 flex items-center overflow-hidden font-bold uppercase tracking-[0.25em]">
        <div className="animate-ticker whitespace-nowrap flex items-center gap-32 w-full">
          <span className="flex items-center gap-2"><Zap className="w-3 h-3 fill-current" /> Global Logistics update: 2-day delivery now active in 84 additional regions</span>
          <span className="flex items-center gap-2"><ShieldCheck className="w-3 h-3 fill-current" /> Every transaction is protected by ShopSphere Enterprise Guard™</span>
          <span className="flex items-center gap-2"><Coins className="w-3 h-3 fill-current" /> Earn 5% back in NexCoins on all Electronics today</span>
          <span className="flex items-center gap-2"><Globe className="w-3 h-3 fill-current" /> Multi-currency support enabled: Switch to your local tender below</span>
        </div>
      </div>

      <div className="amazon-header h-16 flex items-center gap-4 px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0 py-1 border border-transparent hover:border-white/20 p-2 rounded-xl transition-all">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white font-headline font-bold text-2xl shadow-xl shadow-primary/20 group-hover:scale-105 transition-transform">
            S
          </div>
          <span className="font-headline font-bold text-3xl tracking-tighter text-white">ShopSphere</span>
        </Link>

        {/* Deliver to Section */}
        <div className="hidden lg:flex flex-col text-white px-3 py-1 border border-transparent hover:border-white/20 rounded-xl cursor-pointer transition-all">
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Deliver to</span>
          <div className="flex items-center gap-1 font-bold text-sm mt-0.5">
            <MapPin className="w-4 h-4 text-primary" /> 
            <span className="truncate max-w-[120px]">{user?.addresses?.[0]?.city || 'Select Location'}</span>
          </div>
        </div>

        {/* Search Bar - High Density */}
        <form onSubmit={handleSearch} className="flex-1 flex max-w-4xl h-11 ml-4 group">
          <div className="flex-1 flex items-center bg-white rounded-l-xl overflow-hidden ring-offset-2 focus-within:ring-2 ring-primary transition-all">
             <div className="hidden md:flex items-center px-5 bg-gray-50 border-r text-xs font-bold text-gray-500 cursor-pointer h-full hover:bg-gray-100 transition-colors uppercase tracking-widest">
               All <ChevronDown className="ml-1.5 w-3 h-3" />
             </div>
             <Input 
                placeholder="Search premium catalog by product, brand, or SKU..." 
                className="flex-1 border-none focus-visible:ring-0 text-gray-900 h-full placeholder:text-gray-400 text-sm font-medium px-4"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
          </div>
          <Button type="submit" className="bg-[#febd69] hover:bg-[#f3a847] rounded-l-none rounded-r-xl h-11 w-14 flex items-center justify-center p-0 shadow-lg border-none">
            <Search className="w-6 h-6 text-[#131921]" />
          </Button>
        </form>

        {/* Right Navigation */}
        <div className="flex items-center gap-2">
          {/* Currency/Lang Pickers */}
          <div className="hidden xl:flex items-center gap-1">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-xl text-white cursor-pointer transition-all border border-transparent font-bold text-xs uppercase tracking-widest">
                    <Globe className="w-4 h-4 text-primary" /> {currency}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40 rounded-xl">
                  <DropdownMenuItem onClick={() => setCurrency('USD')}>USD - Dollars</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrency('EUR')}>EUR - Euros</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrency('GBP')}>GBP - Pounds</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-xl text-white cursor-pointer transition-all border border-transparent font-bold text-xs uppercase tracking-widest">
                    <Languages className="w-4 h-4 text-accent" /> {language}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40 rounded-xl">
                  <DropdownMenuItem onClick={() => setLanguage('EN')}>English</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('ES')}>Español</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('FR')}>Français</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
          </div>

          {/* NexCoins */}
          <Link href="/deals" className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-white cursor-pointer transition-all border border-white/5 group">
            <Coins className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
            <div className="flex flex-col">
              <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">NexCoins</span>
              <span className="text-sm font-bold leading-none">{user?.nexCoins || 0}</span>
            </div>
          </Link>

          {/* Account & Lists Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex flex-col text-white px-4 py-2 border border-transparent hover:border-white/20 rounded-xl cursor-pointer transition-all group">
                <span className="text-[10px] font-bold uppercase tracking-widest leading-none text-gray-400">Account & Lists</span>
                <div className="flex items-center font-bold text-sm mt-0.5">
                  {user ? (user.displayName || 'Explorer') : 'Sign In'} 
                  <ChevronDown className="ml-1 w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[480px] p-0 overflow-hidden rounded-2xl mt-3 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-white/10 bg-white/95 backdrop-blur-2xl">
              <div className="p-8 text-center border-b bg-gradient-to-br from-gray-50/50 to-white/50">
                {user ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 justify-center">
                       <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                         {user.displayName?.charAt(0) || user.email?.charAt(0)}
                       </div>
                       <div className="text-left">
                         <p className="font-bold text-lg">Hello, {user.displayName || 'Explorer'}</p>
                         <p className="text-xs text-muted-foreground">{user.email}</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="h-12 rounded-xl font-bold gap-2" asChild>
                        <Link href="/dashboard/profile"><User className="w-4 h-4" /> Manage Profile</Link>
                      </Button>
                      <Button variant="outline" className="h-12 rounded-xl font-bold gap-2" asChild>
                        <Link href="/dashboard"><Package className="w-4 h-4" /> Order Status</Link>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-12 w-full rounded-xl shadow-xl shadow-primary/20 mb-4 text-lg" asChild>
                      <Link href="/login">Sign In / Register</Link>
                    </Button>
                    <p className="text-[12px] text-muted-foreground font-medium flex items-center justify-center gap-2">
                       <ShieldCheck className="w-4 h-4 text-emerald-500" /> Unlock ShopSphere Plus & Global Rewards
                    </p>
                  </>
                )}
              </div>
              <div className="flex divide-x divide-gray-100 h-64">
                <div className="flex-1 p-6 space-y-5">
                  <DropdownMenuLabel className="p-0 text-xs font-bold uppercase tracking-[0.2em] text-primary">Personal Portal</DropdownMenuLabel>
                  <div className="space-y-4">
                    <Link href="/wishlist" className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-primary transition-colors"><Heart className="w-4 h-4 text-red-500" /> My Wishlist</Link>
                    <Link href="/deals" className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-primary transition-colors"><Zap className="w-4 h-4 text-amber-500" /> Lightning Deals</Link>
                    <Link href="/orders" className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-primary transition-colors"><Package className="w-4 h-4 text-blue-500" /> Track History</Link>
                  </div>
                </div>
                <div className="flex-1 p-6 space-y-5 bg-gray-50/50">
                  <DropdownMenuLabel className="p-0 text-xs font-bold uppercase tracking-[0.2em] text-accent">Enterprise Hub</DropdownMenuLabel>
                  <div className="space-y-4">
                    <Link href="/dashboard/seller" className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-accent transition-colors"><Globe className="w-4 h-4 text-emerald-500" /> Seller Console</Link>
                    <Link href="/dashboard/admin" className="flex items-center gap-3 text-sm font-semibold text-gray-700 hover:text-accent transition-colors"><Settings className="w-4 h-4 text-gray-500" /> Admin Nexus</Link>
                    <DropdownMenuSeparator />
                    {user && (
                      <button onClick={handleLogout} className="flex items-center gap-3 text-sm font-bold text-destructive hover:bg-destructive/5 p-2 -ml-2 rounded-xl transition-all w-full text-left">
                        <LogOut className="w-4 h-4" /> Secure Logout
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Persistent Bag */}
          <Link href="/cart" className="flex items-center gap-3 px-4 py-2 border border-transparent hover:border-white/20 rounded-xl text-white cursor-pointer relative transition-all group">
            <div className="relative">
              <ShoppingCart className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <Badge className="absolute -top-2 -right-2 bg-primary text-white border-none min-w-[22px] h-[22px] flex items-center justify-center p-1 text-[11px] font-bold shadow-2xl rounded-full">
                {cartCount}
              </Badge>
            </div>
            <div className="flex flex-col items-start leading-none hidden md:flex">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Shopping</span>
              <span className="text-sm font-bold">Bag</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Enterprise Sub-header Bar */}
      <div className="amazon-sub-header h-11 flex items-center px-6 gap-6 text-white text-[11px] font-bold overflow-x-auto no-scrollbar shadow-inner border-t border-white/5 uppercase tracking-widest">
        <div className="flex items-center gap-2 px-3 py-1.5 border border-transparent hover:border-white/20 rounded-xl cursor-pointer whitespace-nowrap transition-all">
          <Menu className="w-5 h-5" /> <span>Browse Ecosystem</span>
        </div>
        <Link href="/deals" className="px-3 py-1.5 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap flex items-center gap-2 text-primary animate-pulse-soft">
          <Zap className="w-4 h-4 fill-current" /> Mega Flash Deals
        </Link>
        <Link href="/categories" className="px-3 py-1.5 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap hover:text-primary transition-all">Trending Hub</Link>
        <Link href="/dashboard/seller" className="px-3 py-1.5 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap text-emerald-400">Launch a Brand</Link>
        <Link href="/about" className="px-3 py-1.5 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap">Corporate Mission</Link>
        <Link href="/faq" className="px-3 py-1.5 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap">Executive Support</Link>
        
        <div className="hidden xl:flex ml-auto items-center gap-6 px-4">
           <div className="flex items-center gap-3 hover:text-primary cursor-pointer transition-all">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Market: Operational</span>
           </div>
        </div>
      </div>
    </header>
  );
}