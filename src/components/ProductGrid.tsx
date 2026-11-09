import React, { useState } from 'react';
import { Product } from '../types';
import { Package, Search } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  searchQuery: string;
  onClearSearch: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  searchQuery,
  onClearSearch,
  onAddToCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const categories = [
    { id: 'all', label: 'All Products', labelTe: 'అన్ని ఉత్పత్తులు' },
    { id: 'Honey', label: 'Forest Honey', labelTe: 'తేనె' },
    { id: 'Millets & Grains', label: 'Millets & Grains', labelTe: 'చిరుధాన్యాలు' },
    { id: 'Pulses', label: 'Pulses', labelTe: 'పప్పులు & గింజలు' },
    { id: 'Oils', label: 'Cold-Pressed Oils', labelTe: 'గానుగ నూనెలు' },
    { id: 'Herbs & Forest Produce', label: 'Herbs & Produce', labelTe: 'సహజ సంపద' },
  ];

  // Filter products by search and category
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === 'all' || p.category === selectedCategory;

    if (!searchQuery.trim()) return matchesCategory;

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      p.title.toLowerCase().includes(q) ||
      p.titleTelugu.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.subtitle && p.subtitle.toLowerCase().includes(q)) ||
      (p.subtitleTelugu && p.subtitleTelugu.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="shop" className="py-20 md:py-28 bg-white/40 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Title: Floating Frosted Banner */}
        <div className="text-center mb-10 bg-white/92 backdrop-blur-md p-6 sm:p-8 rounded-[12px] shadow-lg max-w-3xl mx-auto border border-white/80">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E4D2B] tracking-tight">
            Core Solutions
          </h2>
          <p className="mt-3 text-base text-[#222222]/80 max-w-2xl mx-auto">
            100% pure tribal forest honey, unpolished millets, heirloom pulses, wood-pressed oils &amp; organic botanical amendments.
          </p>
          <p className="text-xs text-[#222222]/60 mt-1" lang="te">
            స్వచ్ఛమైన తేనె, సాంప్రదాయ చిరుధాన్యాలు, దేశవాళీ పప్పులు మరియు గానుగ నూనెలు
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap bg-white/85 backdrop-blur-md p-2.5 rounded-[10px] max-w-4xl mx-auto shadow-md border border-white/80">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-[6px] border transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#1E4D2B] text-white border-[#1E4D2B] shadow-sm'
                  : 'bg-white text-[#222222]/80 border-[#222222]/15 hover:border-[#1E4D2B] hover:text-[#1E4D2B]'
              }`}
            >
              <span>{cat.label}</span>
              <span className="opacity-70 ml-1.5 text-[11px] font-normal" lang="te">
                ({cat.labelTe})
              </span>
            </button>
          ))}
        </div>

        {/* Empty state when search/filter produces no matches */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 max-w-md mx-auto bg-white/95 rounded-[12px] p-8 shadow-md">
            <Search className="w-10 h-10 text-[#222222]/30 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-[#222222]">No products found</h3>
            <p className="text-sm text-[#222222]/60 mt-1">
              No matching items for &ldquo;{searchQuery}&rdquo; in this category.
            </p>
            <button
              onClick={() => {
                onClearSearch();
                setSelectedCategory('all');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#1E4D2B] border border-[#1E4D2B] rounded-[6px] hover:bg-[#1E4D2B] hover:text-white transition-colors cursor-pointer"
            >
              View all products
            </button>
          </div>
        ) : (
          /* Responsive Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {filteredProducts.map((product) => {
              const hasError = failedImages[product.id];

              return (
                <div
                  key={product.id}
                  id={`product-${product.id}`}
                  className="group flex flex-col bg-white/95 backdrop-blur-sm rounded-[10px] p-3 transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-1 border border-white/90 target:ring-2 target:ring-[#1E4D2B]"
                >
                  {/* Product Image */}
                  <div className="aspect-[4/3] w-full bg-neutral-50 rounded-[6px] overflow-hidden border border-[#222222]/6 mb-5 flex items-center justify-center relative">
                    {!hasError ? (
                      <img
                        src={product.image}
                        alt={`${product.title} - ${product.titleTelugu}`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(product.id)}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-[#1E4D2B] bg-neutral-50">
                        <Package className="w-10 h-10 stroke-1 text-[#1E4D2B] mb-2" />
                        <span className="text-xs text-[#222222]/60">{product.title}</span>
                      </div>
                    )}
                  </div>

                  {/* Product Details with English & Telugu Names */}
                  <div className="flex flex-col flex-1 px-1">
                    <div className="flex flex-col min-h-[58px]">
                      {/* English Product Name */}
                      <h3 className="text-base font-semibold text-[#222222] tracking-tight leading-snug">
                        {product.title}
                      </h3>

                      {/* Telugu Product Name */}
                      <span
                        className="text-sm font-semibold text-[#1E4D2B] mt-1 leading-snug"
                        lang="te"
                      >
                        {product.titleTelugu}
                      </span>
                    </div>

                    {/* Price in Rupee (₹) and Minimalist "Add" Button */}
                    <div className="mt-4 flex items-center justify-between pt-2 border-t border-[#222222]/6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-base font-bold text-[#222222] tabular-nums">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-[#222222]/60 font-medium">
                          / {product.unit}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center justify-center px-4 py-1.5 text-xs font-semibold text-[#1E4D2B] border border-[#1E4D2B] rounded-[6px] hover:bg-[#1E4D2B] hover:text-white active:scale-95 transition-all duration-150 cursor-pointer"
                        aria-label={`Add ${product.title} to cart`}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
