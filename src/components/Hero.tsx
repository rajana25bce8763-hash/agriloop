import React, { useState } from 'react';
import { Sprout } from 'lucide-react';
import { Product } from '../types';
import { SearchBar } from './SearchBar';

interface HeroProps {
  products: Product[];
  onExploreClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddToCart: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({
  products,
  onExploreClick,
  searchQuery,
  onSearchChange,
  onAddToCart,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative pt-8 pb-16 md:pt-14 md:pb-28 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Search Bar with Live Suggestions Dropdown */}
        <div className="mb-12 max-w-2xl mx-auto bg-white/92 backdrop-blur-md p-2 rounded-[10px] shadow-lg border border-white/80">
          <SearchBar
            products={products}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            onAddToCart={onAddToCart}
            placeholder="Search products in English or Telugu / ఉత్పత్తులను వెతకండి (e.g. Cocopeat, కొబ్బరి పొట్టు, Biofertilizer, ఎరువు)..."
            inputClassName="py-3 text-sm sm:text-base bg-white/80 hover:bg-white focus:bg-white border-[#222222]/15 shadow-none rounded-[6px]"
          />
          {searchQuery && (
            <p className="mt-2 text-xs text-[#1E4D2B] font-medium text-center">
              Filtering products for: &ldquo;{searchQuery}&rdquo;
            </p>
          )}
        </div>

        {/* 50/50 Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Column: Frosted Glass Panel over the Sunset Background */}
          <div className="animate-hero-fade-up max-w-xl bg-white/92 backdrop-blur-md p-8 sm:p-10 rounded-[12px] shadow-xl border border-white/80">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#1E4D2B] mb-2 block">
              AgriLoop Agritech
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] font-bold text-[#222222] tracking-tight text-balance">
              Put your money where the soil is.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#222222]/80 leading-relaxed font-normal">
              Closing the loop on sustainable agriculture with pure wild forest honey, unpolished millets, heirloom pulses, wood-pressed oils, and circular soil bio-fertility.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Keeping Explore Products CTA button */}
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-[#1E4D2B] text-white text-[15px] font-medium rounded-[6px] hover:bg-[#163820] active:scale-[0.99] transition-all cursor-pointer shadow-sm hover:shadow-md"
              >
                Explore Products
              </button>

              <div className="text-xs text-[#222222]/70 sm:pl-2">
                100% Circular · Chemical-Free · Zero Waste
              </div>
            </div>
          </div>

          {/* Right Column: Clean Rounded Image with Subtle Entrance */}
          <div className="animate-hero-image w-full">
            <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-white shadow-xl border border-white/80">
              {!imageError ? (
                <img
                  src="/src/assets/images/hero_agritech_circular_1794138273711.jpg"
                  alt="AgriLoop organic compost, cocopeat brick, and thriving seedling"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover select-none"
                  loading="eager"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-neutral-50 text-[#1E4D2B]">
                  <Sprout className="w-16 h-16 stroke-1 mb-3 text-[#1E4D2B]" />
                  <p className="text-sm font-medium text-[#222222]">AgriLoop Closed Loop Systems</p>
                  <p className="text-xs text-[#222222]/60 mt-1">Urban Waste to Living Earth</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
