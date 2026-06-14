
"use client";

import Link from 'next/link';
import { ShoppingCart, Search, User, Menu, Bell, Heart, ChevronDown } from 'lucide-react';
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
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-md border-b shadow-lg h-16' : 'bg-background h-20'}`}>
      <div className="container mx-auto px-4 h-full flex items-center gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-headline font-bold text-xl shadow-lg group-hover:rotate-6 transition-transform">
              CH
            </div>
            <span className="font-headline font-bold text-2xl hidden lg:block tracking-tighter">
              Chart<span className="text-primary">Hub</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1 font-medium hover:bg-secondary">
                  Categories <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem asChild><Link href="/categories">All Categories</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/?category=Electronics">Electronics</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/?category=Fashion">Fashion</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/?category=Home & Kitchen">Home & Kitchen</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" asChild className="hover:bg-secondary font-medium">
              <Link href="/deals">Top Deals</Link>
            </Button>
            <Button variant="ghost" asChild className="hover:bg-secondary font-medium">
              <Link href="/dashboard">Sell</Link>
            </Button>
          </nav>
        </div>

        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-auto relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
          <Input 
            placeholder="Search for products, brands and more..." 
            className="pl-11 h-11 bg-secondary/50 border-none rounded-xl focus-visible:ring-2 focus-visible:ring-primary/20 w-full transition-all"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        <div className="flex items-center gap-2 lg:gap-4">
          <div className="hidden sm:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 px-3 hover:bg-secondary">
                  <User className="w-5 h-5" />
                  <span className="hidden md:inline font-medium">Login</span>
                  <ChevronDown className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 mt-2">
                <DropdownMenuLabel>Account Overview</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/login" className="flex items-center gap-2"><User className="w-4 h-4" /> My Profile</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/orders" className="flex items-center gap-2"><Bell className="w-4 h-4" /> Orders</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/wishlist" className="flex items-center gap-2"><Heart className="w-4 h-4" /> Wishlist</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Button variant="ghost" size="icon" asChild className="relative hover:bg-secondary">
            <Link href="/wishlist">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </Button>

          <Button variant="default" className="relative gap-2 bg-primary hover:bg-primary/90 px-5 shadow-lg shadow-primary/20" asChild>
            <Link href="/cart">
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden md:inline">Cart</span>
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center rounded-full bg-accent border-2 border-background p-0 text-[10px]" variant="default">
                  {cartCount}
                </Badge>
              )}
            </Link>
          </Button>

          <Button variant="ghost" size="icon" className="xl:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
