import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Plus, Check } from 'lucide-react';
import { Product } from '../types';

interface SearchBarProps {
  products: Product[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct?: (product: Product) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  products,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onSelectProduct,
  placeholder = 'Search products / ఉత్పత్తులను వెతకండి...',
  className = '',
  inputClassName = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter matching suggestions based on English & Telugu title or subtitle
  const matchingProducts = products.filter((p) => {
    if (!searchQuery.trim()) return false;
    const q = searchQuery.toLowerCase().trim();
    return (
      p.title.toLowerCase().includes(q) ||
      p.titleTelugu.toLowerCase().includes(q) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
      (p.subtitleTelugu && p.subtitleTelugu.toLowerCase().includes(q))
    );
  });

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (product: Product) => {
    onSearchChange(product.title);
    setIsOpen(false);
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      const el = document.getElementById(`product-${product.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const shopEl = document.getElementById('shop');
        if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId((current) => (current === product.id ? null : current));
    }, 1500);
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Search Input Container */}
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-[#222222]/40 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onFocus={() => {
            if (searchQuery.trim().length > 0) {
              setIsOpen(true);
            }
          }}
          onChange={(e) => {
            onSearchChange(e.target.value);
            setIsOpen(e.target.value.trim().length > 0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          placeholder={placeholder}
          className={`w-full pl-10 pr-9 py-2 text-xs sm:text-sm bg-neutral-50 hover:bg-neutral-100/70 focus:bg-white text-[#222222] border border-[#222222]/12 rounded-[6px] focus:outline-none focus:border-[#1E4D2B] transition-colors placeholder:text-[#222222]/40 ${inputClassName}`}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              setIsOpen(false);
            }}
            className="absolute right-2.5 p-1 text-[#222222]/40 hover:text-[#222222] transition-colors"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Interactive Autocomplete Suggestions Dropdown */}
      {isOpen && searchQuery.trim().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#222222]/12 rounded-[8px] shadow-lg z-50 overflow-hidden divide-y divide-[#222222]/6 animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="px-3 py-1.5 bg-neutral-50/80 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#222222]/50">
            <span>Matching Suggestions ({matchingProducts.length})</span>
            <span className="text-[10px] lowercase text-[#222222]/40">press esc to close</span>
          </div>

          {matchingProducts.length > 0 ? (
            <div className="max-h-80 overflow-y-auto">
              {matchingProducts.map((product) => {
                const isJustAdded = addedProductId === product.id;

                return (
                  <div
                    key={product.id}
                    onClick={() => handleSelect(product)}
                    className="p-3 flex items-center gap-3.5 hover:bg-neutral-50/90 transition-colors cursor-pointer group"
                  >
                    {/* Thumbnail Image */}
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-12 h-12 object-cover rounded-[5px] border border-[#222222]/8 flex-shrink-0"
                    />

                    {/* Product Names (English & Telugu) */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-[#222222] group-hover:text-[#1E4D2B] transition-colors">
                          {product.title}
                        </span>
                        <span
                          className="text-xs font-medium text-[#1E4D2B]"
                          lang="te"
                        >
                          {product.titleTelugu}
                        </span>
                      </div>
                      <p className="text-xs text-[#222222]/60 mt-0.5 line-clamp-1">
                        {product.subtitle}
                      </p>
                    </div>

                    {/* Price & Quick Add Button */}
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-semibold text-[#222222] tabular-nums">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, product)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-[5px] border transition-all cursor-pointer ${
                          isJustAdded
                            ? 'bg-[#1E4D2B] text-white border-[#1E4D2B]'
                            : 'border-[#1E4D2B] text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white'
                        }`}
                        aria-label={`Add ${product.title} to cart`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3 h-3 stroke-[2.5]" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-4 text-center text-xs text-[#222222]/60">
              No matching products found for &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
