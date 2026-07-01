"use client";

import { Search } from "lucide-react";
import PriceRangeSlider from "./PriceRangeSlider";

export default function FiltersBar({
  search,
  onSearchChange,
  categories,
  selectedCategories,
  onToggleCategory,
  priceBounds,
  priceRange,
  onPriceRangeChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategories: string[];
  onToggleCategory: (category: string) => void;
  priceBounds: [number, number];
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
}) {
  return (
    <div className="torn-card bg-bs-cream/95 paper-grain shadow-md border border-white/70 p-5 sm:p-6 space-y-5">
      <div className="relative">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-bs-navy/50" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar regalo..."
          className="w-full rounded-full border border-bs-navy/15 bg-white pl-10 pr-4 py-2.5 font-body text-sm text-bs-navy outline-none focus:border-bs-gold"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const active = selectedCategories.includes(c);
          return (
            <button
              key={c}
              onClick={() => onToggleCategory(c)}
              className={`font-body text-xs px-3.5 py-1.5 rounded-full border transition-colors ${
                active
                  ? "bg-bs-navy text-bs-cream border-bs-navy"
                  : "bg-white text-bs-navy/70 border-bs-navy/15 hover:border-bs-gold"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div>
        <p className="font-body text-sm font-medium text-bs-navy mb-2">Rango de precio</p>
        <PriceRangeSlider
          min={priceBounds[0]}
          max={priceBounds[1]}
          value={priceRange}
          onChange={onPriceRangeChange}
        />
      </div>
    </div>
  );
}
