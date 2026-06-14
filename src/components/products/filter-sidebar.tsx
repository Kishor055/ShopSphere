
"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Star } from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { useMemo } from "react";

interface FilterSidebarProps {
  onFilterChange: (filters: any) => void;
  selectedBrand: string[];
  priceRange: [number, number];
  selectedRating: number | null;
}

export default function FilterSidebar({ onFilterChange, selectedBrand, priceRange, selectedRating }: FilterSidebarProps) {
  const brands = useMemo(() => Array.from(new Set(MOCK_PRODUCTS.map(p => p.brand))), []);

  return (
    <aside className="w-64 shrink-0 hidden lg:block pr-6 border-r border-gray-200">
      <div className="space-y-8 sticky top-24">
        {/* Ratings Filter */}
        <div>
          <h4 className="text-sm font-bold mb-3">Customer Reviews</h4>
          <div className="space-y-2">
            {[4, 3, 2, 1].map((rating) => (
              <button
                key={rating}
                onClick={() => onFilterChange({ rating: selectedRating === rating ? null : rating })}
                className={`flex items-center gap-2 text-sm hover:text-[#c45500] group w-full text-left ${selectedRating === rating ? 'text-[#c45500] font-bold' : 'text-gray-700'}`}
              >
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-[#f08804] text-[#f08804]' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span>& Up</span>
              </button>
            ))}
          </div>
        </div>

        {/* Brands Filter */}
        <div>
          <h4 className="text-sm font-bold mb-3">Brand</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2">
                <Checkbox 
                  id={`brand-${brand}`} 
                  checked={selectedBrand.includes(brand)}
                  onCheckedChange={(checked) => {
                    const newBrands = checked 
                      ? [...selectedBrand, brand]
                      : selectedBrand.filter(b => b !== brand);
                    onFilterChange({ brands: newBrands });
                  }}
                />
                <Label htmlFor={`brand-${brand}`} className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div>
          <h4 className="text-sm font-bold mb-3">Price</h4>
          <div className="px-2 space-y-4">
            <Slider
              defaultValue={[0, 2500]}
              max={3000}
              step={50}
              value={priceRange}
              onValueChange={(val) => onFilterChange({ price: val as [number, number] })}
              className="my-6"
            />
            <div className="flex items-center justify-between text-xs font-bold text-gray-500">
              <span>$0</span>
              <span>${priceRange[1]}+</span>
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                <input disabled value={priceRange[0]} className="w-full pl-5 pr-2 py-1 text-sm border rounded bg-gray-50" />
              </div>
              <div className="relative flex-1">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                <input disabled value={priceRange[1]} className="w-full pl-5 pr-2 py-1 text-sm border rounded bg-gray-50" />
              </div>
            </div>
          </div>
        </div>

        {/* Prime Feature Filter */}
        <div>
          <h4 className="text-sm font-bold mb-3">NexCart Plus</h4>
          <div className="flex items-center space-x-2">
            <Checkbox id="plus-only" />
            <Label htmlFor="plus-only" className="text-sm font-medium text-[#007185] hover:text-[#c45500] cursor-pointer">
              Only NexCart Plus items
            </Label>
          </div>
        </div>
      </div>
    </aside>
  );
}
