"use client";

import Link from 'next/link';
import { ShoppingCart, Search, MapPin, Menu, ChevronDown, User, Heart, Package, LogOut, Settings, Coins, Globe, Zap, Languages, ShieldCheck, Bell } from 'lucide-react';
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
    <header className="w-full z-50 sticky top-0 shadow-2xl">
      {/* High-Velocity Enterprise Ticker */}
      <div className="bg-primary text-white text-[10px] h-8 flex items-center overflow-hidden font-black uppercase tracking-[0.4em] border-b border-white/10">
        <div className="animate-ticker whitespace-nowrap flex items-center gap-40 w-full px-6">
          <span className="flex items-center gap-3"><Zap className="w-3.5 h-3.5 fill-current" /> Global Logistics update: 2-day delivery now active in 84 additional regions</span>
          <span className="flex items-center gap-3"><ShieldCheck className="w-3.5 h-3.5 fill-current" /> Every transaction is protected by ShopSphere Enterprise Guard™</span>
          <span className="flex items-center gap-3"><Coins className="w-3.5 h-3.5 fill-current" /> Earn 5% back in NexCoins on all Electronics today</span>
          <span className="flex items-center gap-3"><Globe className="w-3.5 h-3.5 fill-current" /> Multi-currency support enabled: Switch to your local tender below</span>
        </div>
      </div>

      <div className="amazon-header h-20 flex items-center gap-8 px-10">
        {/* Logo - Corporate Branding */}
        <Link href="/" className="flex items-center gap-4 group shrink-0 py-2 border border-transparent hover:border-white/20 px-4 rounded-[1.25rem] transition-all">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-[#0f172a] font-headline font-black text-3xl shadow-3xl shadow-primary/30 group-hover:scale-110 transition-transform">
            S
          </div>
          <span className="font-headline font-black text-4xl tracking-tighter text-white">ShopSphere</span>
        </Link>

        {/* Global Delivery Segment */}
        <div className="hidden xl:flex flex-col text-white px-5 py-2 border border-transparent hover:border-white/20 rounded-2xl cursor-pointer transition-all">
          <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none">Deliver to</span>
          <div className="flex items-center gap-2 font-black text-base mt-1">
            <MapPin className="w-5 h-5 text-primary" /> 
            <span className="truncate max-w-[140px]">{user?.addresses?.[0]?.city || 'Global Portal'}</span>
          </div>
        </div>

        {/* Search Architecture - High Density */}
        <form onSubmit={handleSearch} className="flex-1 flex max-w-5xl h-14 ml-4 group">
          <div className="flex-1 flex items-center bg-white rounded-l-[1.25rem] overflow-hidden ring-offset-4 ring-offset-[#0f172a] focus-within:ring-2 ring-primary transition-all shadow-inner">
             <div className="hidden md:flex items-center px-8 bg-gray-50 border-r text-[11px] font-black text-gray-500 cursor-pointer h-full hover:bg-gray-100 transition-colors uppercase tracking-[0.2em]">
               All <ChevronDown className="ml-2 w-4 h-4" />
             </div>
             <Input 
                placeholder="Search premium catalog by SKU, brand, or intelligence tag..." 
                className="flex-1 border-none focus-visible:ring-0 text-gray-900 h-full placeholder:text-gray-400 text-base font-bold px-8"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
          </div>
          <Button type="submit" className="bg-[#febd69] hover:bg-[#f3a847] rounded-l-none rounded-r-[1.25rem] h-14 w-20 flex items-center justify-center p-0 shadow-2xl border-none">
            <Search className="w-7 h-7 text-[#131921]" />
          </Button>
        </form>

        {/* Executive Navigation */}
        <div className="flex items-center gap-4">
          <div className="hidden 2xl:flex items-center gap-2">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/10 rounded-2xl text-white cursor-pointer transition-all border border-transparent font-black text-[11px] uppercase tracking-widest">
                    <Globe className="w-5 h-5 text-primary" /> {currency}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 rounded-2xl p-2 bg-white/95 backdrop-blur-3xl shadow-3xl">
                  <DropdownMenuItem onClick={() => setCurrency('USD')} className="rounded-xl font-bold">USD - US Dollar</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrency('EUR')} className="rounded-xl font-bold">EUR - Euro Member</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrency('GBP')} className="rounded-xl font-bold">GBP - British Pound</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/10 rounded-2xl text-white cursor-pointer transition-all border border-transparent font-black text-[11px] uppercase tracking-widest">
                    <Languages className="w-5 h-5 text-accent" /> {language}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 rounded-2xl p-2 bg-white/95 backdrop-blur-3xl shadow-3xl">
                  <DropdownMenuItem onClick={() => setLanguage('EN')} className="rounded-xl font-bold">English (Global)</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('ES')} className="rounded-xl font-bold">Español (Regional)</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
          </div>

          {/* User Portal Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex flex-col text-white px-6 py-2.5 border border-transparent hover:border-white/20 rounded-[1.25rem] cursor-pointer transition-all group">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] leading-none text-gray-400">Account & Lists</span>
                <div className="flex items-center font-black text-base mt-1.5">
                  {user ? (user.displayName?.split(' ')[0] || 'Explorer') : 'Identity Sign In'} 
                  <ChevronDown className="ml-2 w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[520px] p-0 overflow-hidden rounded-[2.5rem] mt-5 shadow-[0_40px_80px_rgba(0,0,0,0.3)] border-white/10 bg-white/95 backdrop-blur-3xl">
              <div className="p-10 text-center border-b bg-gradient-to-br from-gray-50/80 to-white/80">
                {user ? (
                  <div className="space-y-6">
                    <div className="flex items-center gap-6 justify-center">
                       <div className="w-20 h-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-3xl font-black text-primary shadow-inner">
                         {user.displayName?.charAt(0) || user.email?.charAt(0)}
                       </div>
                       <div className="text-left">
                         <p className="font-black text-2xl text-[#0f172a]">Hello, {user.displayName || 'Explorer'}</p>
                         <p className="text-sm font-medium text-muted-foreground">{user.email}</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="h-14 rounded-2xl font-black gap-3 text-sm border-gray-200" asChild>
                        <Link href="/dashboard/profile"><User className="w-5 h-5" /> Manage Profile</Link>
                      </Button>
                      <Button variant="outline" className="h-14 rounded-2xl font-black gap-3 text-sm border-gray-200" asChild>
                        <Link href="/dashboard"><Package className="w-5 h-5" /> Active Status</Link>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <Button className="bg-primary hover:bg-primary/90 text-white font-black h-16 w-full rounded-[1.5rem] shadow-2xl shadow-primary/30 mb-6 text-xl" asChild>
                      <Link href="/login">Identity Verification / Sign In</Link>
                    </Button>
                    <p className="text-sm text-muted-foreground font-bold flex items-center justify-center gap-3">
                       <ShieldCheck className="w-5 h-5 text-emerald-500" /> Unlock ShopSphere Plus & Global Rewards
                    </p>
                  </>
                )}
              </div>
              <div className="flex divide-x divide-gray-100 h-72">
                <div className="flex-1 p-8 space-y-6">
                  <DropdownMenuLabel className="p-0 text-[11px] font-black uppercase tracking-[0.4em] text-primary">Personal Portal</DropdownMenuLabel>
                  <div className="space-y-5">
                    <Link href="/wishlist" className="flex items-center gap-4 text-base font-black text-gray-700 hover:text-primary transition-colors"><Heart className="w-5 h-5 text-red-500" /> My Interest List</Link>
                    <Link href="/deals" className="flex items-center gap-4 text-base font-black text-gray-700 hover:text-primary transition-colors"><Zap className="w-5 h-5 text-amber-500" /> Lightning Nexus</Link>
                    <Link href="/orders" className="flex items-center gap-4 text-base font-black text-gray-700 hover:text-primary transition-colors"><Package className="w-5 h-5 text-blue-500" /> Global Logistics</Link>
                  </div>
                </div>
                <div className="flex-1 p-8 space-y-6 bg-gray-50/50">
                  <DropdownMenuLabel className="p-0 text-[11px] font-black uppercase tracking-[0.4em] text-accent">Management Hub</DropdownMenuLabel>
                  <div className="space-y-5">
                    <Link href="/dashboard/seller" className="flex items-center gap-4 text-base font-black text-gray-700 hover:text-accent transition-colors"><Globe className="w-5 h-5 text-emerald-500" /> Merchant Console</Link>
                    <Link href="/dashboard/admin" className="flex items-center gap-4 text-base font-black text-gray-700 hover:text-accent transition-colors"><Settings className="w-5 h-5 text-gray-500" /> Admin Intelligence</Link>
                    <DropdownMenuSeparator />
                    {user && (
                      <button onClick={handleLogout} className="flex items-center gap-4 text-base font-black text-destructive hover:bg-destructive/5 p-3 -ml-3 rounded-2xl transition-all w-full text-left">
                        <LogOut className="w-5 h-5" /> Secure Logout
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Transactional Bag */}
          <Link href="/cart" className="flex items-center gap-4 px-6 py-2.5 bg-primary/10 border border-white/10 hover:bg-primary/20 rounded-[1.25rem] text-white cursor-pointer relative transition-all group shadow-2xl">
            <div className="relative">
              <ShoppingCart className="w-10 h-10 group-hover:scale-110 transition-transform" />
              <Badge className="absolute -top-3 -right-3 bg-primary text-white border-none min-w-[28px] h-[28px] flex items-center justify-center p-1.5 text-xs font-black shadow-3xl rounded-full">
                {cartCount}
              </Badge>
            </div>
            <div className="flex flex-col items-start leading-none hidden lg:flex">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active</span>
              <span className="text-base font-black">Bag</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Corporate Sub-header Navigation */}
      <div className="amazon-sub-header h-12 flex items-center px-10 gap-8 text-white text-[11px] font-black overflow-x-auto no-scrollbar uppercase tracking-[0.25em]">
        <div className="flex items-center gap-3 px-4 py-2 border border-transparent hover:border-white/20 rounded-xl cursor-pointer whitespace-nowrap transition-all">
          <Menu className="w-6 h-6" /> <span>Browse Ecosystem</span>
        </div>
        <Link href="/deals" className="px-4 py-2 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap flex items-center gap-3 text-primary animate-pulse-soft">
          <Zap className="w-5 h-5 fill-current" /> Mega Flash Sale
        </Link>
        <Link href="/categories" className="px-4 py-2 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap hover:text-primary transition-all">Trending Discovery</Link>
        <Link href="/dashboard/seller" className="px-4 py-2 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap text-emerald-400">Merchant Launch</Link>
        <Link href="/about" className="px-4 py-2 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap">Corporate Mission</Link>
        <Link href="/faq" className="px-4 py-2 border border-transparent hover:border-white/20 rounded-xl whitespace-nowrap">Intelligence Support</Link>
        
        <div className="hidden xl:flex ml-auto items-center gap-10 px-6">
           <div className="flex items-center gap-4 hover:text-primary cursor-pointer transition-all">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span>Network Status: Optimal</span>
           </div>
        </div>
      </div>
    </header>
  );
}