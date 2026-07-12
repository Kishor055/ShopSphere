
"use client";

import Link from 'next/link';
import { ShoppingCart, Search, MapPin, Menu, ChevronDown, User, Heart, Package, LogOut, Settings, Coins, Globe, Zap, Bell, Languages } from 'lucide-react';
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
    <header className="w-full z-50 sticky top-0 shadow-lg">
      {/* Top Professional Ticker */}
      <div className="bg-primary text-white text-[10px] h-6 flex items-center overflow-hidden font-bold uppercase tracking-[0.2em]">
        <div className="animate-ticker whitespace-nowrap flex items-center gap-24 w-full">
          <span>🚀 FLASH SALE: 50% OFF ALL ELECTRONICS FOR THE NEXT 2 HOURS</span>
          <span>⚡️ FREE SHOPSPHERE PLUS MEMBERSHIP FOR NEW USERS</span>
          <span>💎 EARN DOUBLE NEXCOINS ON EVERY PURCHASE TODAY</span>
          <span>🔥 LIMITED STOCK: ONLY 12 UNITS LEFT FOR SPHEREO 15 ULTRA</span>
        </div>
      </div>

      <div className="amazon-header h-16 flex items-center gap-4 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0 py-1 border border-transparent hover:border-white p-1 rounded-sm">
          <div className="w-9 h-9 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-headline font-bold text-xl shadow-xl shadow-primary/20">
            S
          </div>
          <span className="font-headline font-bold text-2xl tracking-tighter text-white">ShopSphere</span>
        </Link>

        {/* Deliver to */}
        <div className="hidden lg:flex flex-col text-white px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer ml-2">
          <span className="text-[11px] text-gray-400 leading-none pl-4">Deliver to</span>
          <div className="flex items-center gap-1 font-bold text-sm">
            <MapPin className="w-4 h-4 text-primary" /> <span>{user?.addresses?.[0]?.city || 'New York 10001'}</span>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 flex max-w-4xl h-10 ml-2 group">
          <div className="flex-1 flex items-center bg-white rounded-l-md overflow-hidden ring-offset-2 focus-within:ring-2 ring-primary transition-all">
             <div className="hidden md:flex items-center px-4 bg-gray-100 border-r text-xs font-bold text-gray-600 cursor-pointer h-full hover:bg-gray-200 transition-colors">
               All <ChevronDown className="ml-1 w-3 h-3" />
             </div>
             <Input 
                placeholder="Search ShopSphere catalog..." 
                className="flex-1 border-none focus-visible:ring-0 text-gray-900 h-full placeholder:text-gray-400 text-sm font-medium"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
          </div>
          <Button type="submit" className="search-button hover:search-button rounded-l-none rounded-r-md h-10 w-12 flex items-center justify-center p-0 shadow-lg">
            <Search className="w-6 h-6 text-[#131921]" />
          </Button>
        </form>

        {/* Right Nav Sections */}
        <div className="flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/10 rounded-full text-white cursor-pointer transition-all border border-transparent hover:border-white/10 mr-2 group">
                <Globe className="w-4 h-4" />
                <span className="text-xs font-bold">{currency}</span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-32">
              <DropdownMenuItem onClick={() => setCurrency('USD')}>USD ($)</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCurrency('EUR')}>EUR (€)</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setCurrency('GBP')}>GBP (£)</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/10 rounded-full text-white cursor-pointer transition-all border border-transparent hover:border-white/10 mr-2 group">
                <Languages className="w-4 h-4" />
                <span className="text-xs font-bold">{language}</span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-32">
              <DropdownMenuItem onClick={() => setLanguage('EN')}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('ES')}>Español</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('FR')}>Français</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer transition-all border border-white/10 mr-2 group">
            <Coins className="w-4 h-4 text-primary group-hover:rotate-12 transition-transform" />
            <span className="text-xs font-bold">{user?.nexCoins || 0}</span>
          </div>

          <div className="hidden sm:flex items-center justify-center w-10 h-10 hover:bg-white/10 rounded-full text-white cursor-pointer relative transition-colors">
            <Bell className="w-5 h-5" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#131921]" />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex flex-col text-white px-3 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer transition-colors">
                <span className="text-[11px] leading-none text-gray-400">Account</span>
                <div className="flex items-center font-bold text-sm">
                  {user ? (user.displayName || 'Explorer') : 'Sign In'} <ChevronDown className="ml-1 w-3 h-3 text-gray-400" />
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[450px] p-0 overflow-hidden rounded-xl mt-2 shadow-2xl border-primary/20 bg-white/95 backdrop-blur-xl">
              <div className="p-6 text-center border-b bg-gradient-to-b from-gray-50 to-white">
                {user ? (
                  <div className="space-y-2">
                    <p className="font-bold">Welcome back, {user.displayName || user.email}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="h-11 rounded-xl" asChild>
                        <Link href="/dashboard/profile">Manage Profile</Link>
                      </Button>
                      <Button variant="outline" className="h-11 rounded-xl" asChild>
                        <Link href="/dashboard">Order Status</Link>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-11 w-full rounded-xl shadow-xl shadow-primary/20 mb-3" asChild>
                      <Link href="/login">Login / Sign up</Link>
                    </Button>
                    <p className="text-[11px] text-muted-foreground font-medium">Unlock ShopSphere Plus, order tracking & NexCoins rewards.</p>
                  </>
                )}
              </div>
              <div className="flex divide-x divide-gray-100">
                <div className="flex-1 p-6 space-y-4">
                  <DropdownMenuLabel className="p-0 text-xs font-bold uppercase tracking-widest text-primary">Your ShopSphere</DropdownMenuLabel>
                  <div className="space-y-3">
                    <Link href="/wishlist" className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors"><Heart className="w-4 h-4 text-red-500" /> Wishlist</Link>
                    <Link href="/deals" className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors"><Zap className="w-4 h-4 text-amber-500" /> Mega Deals</Link>
                    <Link href="/orders" className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors"><Package className="w-4 h-4 text-blue-500" /> My Orders</Link>
                  </div>
                </div>
                <div className="flex-1 p-6 space-y-4">
                  <DropdownMenuLabel className="p-0 text-xs font-bold uppercase tracking-widest text-accent">Management</DropdownMenuLabel>
                  <div className="space-y-3">
                    <Link href="/dashboard/seller" className="flex items-center gap-3 text-sm font-medium hover:text-accent transition-colors"><Globe className="w-4 h-4 text-emerald-500" /> Seller Console</Link>
                    <Link href="/dashboard/admin" className="flex items-center gap-3 text-sm font-medium hover:text-accent transition-colors"><Settings className="w-4 h-4 text-gray-500" /> Admin Tools</Link>
                    <DropdownMenuSeparator />
                    {user && (
                      <button onClick={handleLogout} className="flex items-center gap-3 text-sm font-bold text-destructive hover:bg-destructive/5 p-1 -ml-1 rounded transition-colors w-full text-left">
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/cart" className="flex items-end gap-1 px-3 py-1 border border-transparent hover:border-white rounded-sm text-white cursor-pointer relative h-12 ml-1 transition-colors">
            <div className="relative">
              <ShoppingCart className="w-9 h-9" />
              <Badge className="absolute -top-1 -right-1 bg-primary text-white border-none min-w-[20px] h-[20px] flex items-center justify-center p-1 text-[10px] font-bold shadow-lg">
                {cartCount}
              </Badge>
            </div>
            <span className="font-bold text-sm mb-1 hidden md:inline">Cart</span>
          </Link>
        </div>
      </div>

      {/* Sub-header Bar */}
      <div className="amazon-sub-header h-10 flex items-center px-4 gap-4 text-white text-xs font-bold overflow-x-auto no-scrollbar shadow-inner">
        <div className="flex items-center gap-2 px-3 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer whitespace-nowrap transition-colors">
          <Menu className="w-5 h-5" /> <span>All Categories</span>
        </div>
        <Link href="/deals" className="px-3 py-1 border border-transparent hover:border-white rounded-sm whitespace-nowrap flex items-center gap-1.5 text-primary animate-pulse-soft">
          <Zap className="w-3.5 h-3.5 fill-current" /> Mega Deals
        </Link>
        <Link href="/categories" className="px-3 py-1 border border-transparent hover:border-white rounded-sm whitespace-nowrap hover:text-primary transition-colors">New Releases</Link>
        <Link href="/dashboard/seller" className="px-3 py-1 border border-transparent hover:border-white rounded-sm whitespace-nowrap text-emerald-400">Sell on ShopSphere</Link>
        <Link href="/about" className="px-3 py-1 border border-transparent hover:border-white rounded-sm whitespace-nowrap">About Us</Link>
        <Link href="/faq" className="px-3 py-1 border border-transparent hover:border-white rounded-sm whitespace-nowrap">Help Center</Link>
        
        <div className="hidden xl:flex ml-auto items-center gap-6 px-4">
           <div className="flex items-center gap-2 hover:text-primary cursor-pointer transition-colors">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Auctions Active</span>
           </div>
        </div>
      </div>
    </header>
  );
}
