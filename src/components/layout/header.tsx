"use client";

import Link from 'next/link';
import { ShoppingCart, Search, User, ChevronDown, Sparkles, LayoutGrid, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchValue, setSearchValue] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    const updateCounts = () => {
      const savedCart = localStorage.getItem('charthub_cart');
      const savedWishlist = localStorage.getItem('charthub_wishlist');
      if (savedCart) {
        const items = JSON.parse(savedCart);
        setCartCount(items.reduce((acc: number, item: any) => acc + item.quantity, 0));
      }
      if (savedWishlist) {
        const items = JSON.parse(savedWishlist);
        setWishlistCount(items.length);
      }
    };
    
    updateCounts();
    window.addEventListener('cart-updated', updateCounts);
    window.addEventListener('wishlist-updated', updateCounts);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cart-updated', updateCounts);
      window.removeEventListener('wishlist-updated', updateCounts);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) router.push(`/?q=${encodeURIComponent(searchValue.trim())}`);
    else router.push('/');
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-500 ${isScrolled ? 'bg-background/80 backdrop-blur-xl border-b border-white/5 shadow-2xl h-20' : 'bg-transparent h-28'}`}>
      <div className="container mx-auto px-4 h-full flex items-center gap-6">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/40 blur-xl rounded-2xl scale-110 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white font-headline font-bold text-2xl shadow-2xl">
                N
              </div>
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="font-headline font-bold text-3xl tracking-tighter leading-none">
                Nex<span className="text-primary">Cart</span>
              </span>
              <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Shop Smarter. Live Better.</span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 font-bold hover:bg-white/5 rounded-full px-5 transition-all">
                  <LayoutGrid className="w-4 h-4 text-primary" /> Browse <ChevronDown className="w-4 h-4 opacity-30" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 glass-card mt-4 rounded-3xl p-3 border-white/10">
                <DropdownMenuLabel className="px-4 py-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">Departments</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem className="rounded-2xl h-12 px-4 focus:bg-primary/20 focus:text-primary transition-colors cursor-pointer" asChild>
                  <Link href="/categories">Electronics</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-2xl h-12 px-4 focus:bg-primary/20 focus:text-primary transition-colors cursor-pointer" asChild>
                  <Link href="/categories">Fashion</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-2xl h-12 px-4 focus:bg-primary/20 focus:text-primary transition-colors cursor-pointer" asChild>
                  <Link href="/categories">Home & Living</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem className="rounded-2xl h-12 px-4 text-primary font-bold focus:bg-primary/20 cursor-pointer" asChild>
                  <Link href="/deals">⚡ Flash Deals</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button variant="ghost" asChild className="font-bold hover:bg-white/5 rounded-full px-5">
              <Link href="/deals">Exclusives</Link>
            </Button>
            
            <Button variant="ghost" className="font-bold hover:bg-white/5 rounded-full px-5 flex gap-2">
              <Sparkles className="w-4 h-4 text-accent animate-pulse" /> AI Assistant
            </Button>
          </nav>
        </div>

        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-auto relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-all group-focus-within:text-primary group-focus-within:scale-110" />
          <Input 
            placeholder="Search NexCart catalog..." 
            className="pl-14 h-14 bg-white/5 border-white/10 rounded-3xl focus-visible:ring-2 focus-visible:ring-primary/40 w-full transition-all text-lg font-medium"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild className="relative hover:bg-white/5 rounded-2xl w-12 h-12">
            <Link href="/wishlist">
              <Heart className="w-6 h-6" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-lg">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </Button>

          <Button variant="default" className="relative gap-3 bg-primary hover:bg-primary/90 px-8 h-14 rounded-2xl shadow-2xl shadow-primary/40 border-t border-white/20" asChild>
            <Link href="/cart">
              <ShoppingCart className="w-6 h-6" />
              <span className="hidden md:inline font-bold text-lg">Bag</span>
              {cartCount > 0 && (
                <Badge className="absolute -top-3 -right-3 h-8 w-8 flex items-center justify-center rounded-full bg-accent border-4 border-background p-0 text-xs font-bold" variant="default">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-2xl bg-white/5 border border-white/10 w-12 h-12 hover:bg-white/10 transition-all">
                <User className="w-6 h-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 glass-card mt-4 rounded-3xl p-3 border-white/10">
              <DropdownMenuLabel className="px-4 py-2">Account Management</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5 mx-2" />
              <DropdownMenuItem className="rounded-2xl h-12 px-4 focus:bg-primary/20 cursor-pointer" asChild>
                <Link href="/login">Sign In</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-2xl h-12 px-4 focus:bg-primary/20 cursor-pointer" asChild>
                <Link href="/dashboard">User Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-2xl h-12 px-4 focus:bg-primary/20 cursor-pointer" asChild>
                <Link href="/dashboard/seller">Seller Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-2xl h-12 px-4 focus:bg-primary/20 cursor-pointer" asChild>
                <Link href="/dashboard/admin">Admin Panel</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5 mx-2" />
              <DropdownMenuItem className="rounded-2xl h-12 px-4 text-destructive focus:bg-destructive/20 cursor-pointer">
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
