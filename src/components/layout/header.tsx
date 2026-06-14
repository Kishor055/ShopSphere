
"use client";

import Link from 'next/link';
import { ShoppingCart, Search, MapPin, Menu, ChevronDown, User, Heart, Package, LogOut, Settings, HelpCircle, Globe } from 'lucide-react';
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

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [searchValue, setSearchValue] = useState('');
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

  return (
    <header className="w-full z-50">
      {/* Top Main Bar */}
      <div className="amazon-header h-16 flex items-center gap-4 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 group shrink-0 py-1 border border-transparent hover:border-white p-1 rounded-sm">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-[#131921] font-headline font-bold text-xl">
            N
          </div>
          <span className="font-headline font-bold text-2xl tracking-tighter text-white">NexCart</span>
        </Link>

        {/* Deliver to */}
        <div className="hidden lg:flex flex-col text-white px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer ml-2">
          <span className="text-[11px] text-gray-400 leading-none pl-4">Deliver to</span>
          <div className="flex items-center gap-1 font-bold text-sm">
            <MapPin className="w-4 h-4" /> <span>New York 10001</span>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 flex max-w-4xl h-10 ml-2">
          <div className="flex-1 flex items-center bg-white rounded-l-md overflow-hidden">
             <div className="hidden md:flex items-center px-3 bg-gray-100 border-r text-xs text-gray-600 cursor-pointer h-full hover:bg-gray-200">
               All <ChevronDown className="ml-1 w-3 h-3" />
             </div>
             <Input 
                placeholder="Search NexCart" 
                className="flex-1 border-none focus-visible:ring-0 text-gray-900 h-full placeholder:text-gray-500 text-base"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
          </div>
          <Button type="submit" className="search-button hover:search-button rounded-l-none rounded-r-md h-10 w-12 flex items-center justify-center p-0">
            <Search className="w-6 h-6 text-[#131921]" />
          </Button>
        </form>

        {/* Right Nav Sections */}
        <div className="flex items-center gap-1">
          <div className="hidden xl:flex items-center gap-1 px-2 py-1 border border-transparent hover:border-white rounded-sm text-white cursor-pointer group">
            <Globe className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-bold">EN</span>
            <ChevronDown className="w-3 h-3 text-gray-400" />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex flex-col text-white px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer">
                <span className="text-[11px] leading-none">Hello, sign in</span>
                <div className="flex items-center font-bold text-sm">
                  Account & Lists <ChevronDown className="ml-1 w-3 h-3 text-gray-400" />
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[450px] p-0 overflow-hidden rounded-md mt-2">
              <div className="p-4 text-center border-b bg-gray-50">
                <Button className="bg-primary hover:bg-primary/90 text-[#131921] font-bold h-9 w-48 mb-2" asChild>
                  <Link href="/login">Sign in</Link>
                </Button>
                <p className="text-[11px]">New customer? <Link href="/register" className="text-blue-600 hover:text-orange-600 hover:underline">Start here.</Link></p>
              </div>
              <div className="flex divide-x">
                <div className="flex-1 p-4 space-y-3">
                  <DropdownMenuLabel className="p-0 text-sm font-bold">Your Lists</DropdownMenuLabel>
                  <div className="space-y-2">
                    <Link href="/wishlist" className="flex items-center gap-2 text-xs hover:text-orange-600 hover:underline"><Heart className="w-3 h-3" /> Create a List</Link>
                    <Link href="/wishlist" className="flex items-center gap-2 text-xs hover:text-orange-600 hover:underline"><Package className="w-3 h-3" /> Find a List or Registry</Link>
                  </div>
                </div>
                <div className="flex-1 p-4 space-y-3">
                  <DropdownMenuLabel className="p-0 text-sm font-bold">Your Account</DropdownMenuLabel>
                  <div className="space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-2 text-xs hover:text-orange-600 hover:underline"><User className="w-3 h-3" /> Account</Link>
                    <Link href="/orders" className="flex items-center gap-2 text-xs hover:text-orange-600 hover:underline"><Package className="w-3 h-3" /> Orders</Link>
                    <Link href="/wishlist" className="flex items-center gap-2 text-xs hover:text-orange-600 hover:underline"><Heart className="w-3 h-3" /> Recommendations</Link>
                    <Link href="/dashboard/seller" className="flex items-center gap-2 text-xs hover:text-orange-600 hover:underline"><Settings className="w-3 h-3" /> Seller Center</Link>
                    <DropdownMenuSeparator />
                    <Link href="/login" className="flex items-center gap-2 text-xs hover:text-orange-600 hover:underline"><LogOut className="w-3 h-3" /> Sign Out</Link>
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/orders" className="hidden lg:flex flex-col text-white px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer">
            <span className="text-[11px] leading-none">Returns</span>
            <span className="font-bold text-sm">& Orders</span>
          </Link>

          <Link href="/cart" className="flex items-end gap-1 px-2 py-1 border border-transparent hover:border-white rounded-sm text-white cursor-pointer relative h-12 ml-1">
            <div className="relative">
              <ShoppingCart className="w-9 h-9" />
              <span className="absolute top-[2px] left-1/2 -translate-x-1/2 font-bold text-[#f08804] text-base">
                {cartCount}
              </span>
            </div>
            <span className="font-bold text-sm mb-1 hidden md:inline">Cart</span>
          </Link>
        </div>
      </div>

      {/* Sub-header Bar */}
      <div className="amazon-sub-header h-10 flex items-center px-4 gap-2 text-white text-sm font-medium overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer whitespace-nowrap">
          <Menu className="w-5 h-5" /> <span className="font-bold">All</span>
        </div>
        <Link href="/deals" className="px-2 py-1 border border-transparent hover:border-white rounded-sm whitespace-nowrap">Today's Deals</Link>
        <Link href="/categories" className="px-2 py-1 border border-transparent hover:border-white rounded-sm whitespace-nowrap">Categories</Link>
        <span className="px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer whitespace-nowrap">Customer Service</span>
        <span className="px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer whitespace-nowrap">Registry</span>
        <span className="px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer whitespace-nowrap">Gift Cards</span>
        <span className="px-2 py-1 border border-transparent hover:border-white rounded-sm cursor-pointer whitespace-nowrap font-bold">Sell</span>
        
        <div className="hidden xl:flex ml-auto items-center gap-2 text-xs font-bold px-2">
           <Link href="/deals" className="hover:underline">Flash Deals ending soon</Link>
        </div>
      </div>
    </header>
  );
}
