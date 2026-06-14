"use client";

import Link from 'next/link';
import { ShoppingCart, Search, User, ChevronDown, Sparkles, LayoutGrid, Heart, MapPin, Globe, Bell } from 'lucide-react';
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
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-xl border-b border-white/5 shadow-md h-20' : 'bg-background h-24'}`}>
      <div className="container mx-auto px-4 h-full flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="relative">
            <div className="relative w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-headline font-bold text-xl">
              N
            </div>
          </div>
          <span className="font-headline font-bold text-2xl tracking-tighter">Nex<span className="text-primary">Cart</span></span>
        </Link>

        <div className="hidden lg:flex items-center gap-4 text-xs font-medium text-muted-foreground mr-4">
          <div className="flex items-center gap-1.5 cursor-pointer hover:text-primary transition-colors">
            <MapPin className="w-3.5 h-3.5" /> <span>Deliver to New York</span>
          </div>
          <div className="flex items-center gap-1.5 cursor-pointer hover:text-primary transition-colors">
            <Globe className="w-3.5 h-3.5" /> <span>EN/USD</span>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-auto relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search products, brands and more..." 
            className="pl-12 h-11 bg-secondary/50 border-none rounded-full w-full"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild className="relative rounded-full">
            <Link href="/wishlist">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-primary text-[10px] text-white rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </Button>

          <Button variant="ghost" size="icon" asChild className="relative rounded-full">
            <Link href="/cart">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-accent text-[10px] text-white rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>

          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="w-5 h-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2">
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/login">Sign In</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/dashboard">Dashboard</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/dashboard/seller">Seller Portal</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/dashboard/admin">Admin Command</Link></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}