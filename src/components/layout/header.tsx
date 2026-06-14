
"use client";

import Link from 'next/link';
import { ShoppingCart, Search, User, Menu, Bell, Heart, ChevronDown, Sparkles } from 'lucide-react';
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
    <header className={`sticky top-0 z-50 w-full transition-all duration-500 ${isScrolled ? 'bg-background/80 backdrop-blur-xl border-b border-white/5 shadow-2xl h-16' : 'bg-transparent h-24'}`}>
      <div className="container mx-auto px-4 h-full flex items-center gap-4">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/40 blur-lg rounded-xl scale-110 group-hover:scale-125 transition-transform" />
              <div className="relative w-11 h-11 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-headline font-bold text-2xl shadow-xl">
                N
              </div>
            </div>
            <span className="font-headline font-bold text-2xl hidden lg:block tracking-tighter">
              Nex<span className="text-primary">Cart</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 font-medium hover:bg-white/5 transition-colors">
                  Shop <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 glass-card mt-2">
                <DropdownMenuLabel>Departments</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem asChild><Link href="/categories">Electronics</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/categories">Fashion</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/categories">Home Living</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" asChild className="font-medium hover:bg-white/5">
              <Link href="/deals">Exclusives</Link>
            </Button>
            <Button variant="ghost" className="font-medium hover:bg-white/5 flex gap-2">
              <Sparkles className="w-4 h-4 text-accent" /> AI Assistant
            </Button>
          </nav>
        </div>

        <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-auto relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input 
            placeholder="Search nex-generation products..." 
            className="pl-11 h-11 bg-white/5 border-white/10 rounded-2xl focus-visible:ring-2 focus-visible:ring-primary/40 w-full transition-all"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild className="relative hover:bg-white/5">
              <Link href="/wishlist">
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </Button>
          </div>

          <Button variant="default" className="relative gap-2 bg-primary hover:bg-primary/90 px-6 h-11 rounded-2xl shadow-lg shadow-primary/20" asChild>
            <Link href="/cart">
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden md:inline font-bold">Cart</span>
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center rounded-full bg-accent border-2 border-background p-0 text-[10px] font-bold" variant="default">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
                <User className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 glass-card mt-2">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem asChild><Link href="/login">Sign In</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/dashboard">Dashboard</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/orders">Orders</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
