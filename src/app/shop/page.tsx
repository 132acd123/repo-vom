'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Search, Grid3X3, LayoutList, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { ProductCard, ProductCardSkeleton } from '@/components/shop/ProductCard';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Home', 'Footwear', 'Beauty'];

function ShopContent() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState('featured');
  const [isLoading, setIsLoading] = useState(true);
  const [gridCols, setGridCols] = useState<3 | 4>(4);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchesCat && matchesSearch && matchesPrice;
  }).sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    if (sort === 'newest') return a.isNew ? -1 : 1;
    return a.isFeatured ? -1 : 1;
  });

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Page Header */}
      <div className="bg-obsidian border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-px w-8 bg-[#C9A84C]" />
              <span className="text-xs tracking-widest uppercase text-[#C9A84C]">Collection</span>
            </div>
            <h1 className="font-display text-5xl font-light text-foreground">
              The <span className="text-gold-gradient italic">Edit</span>
            </h1>
            <p className="mt-3 text-foreground/40 text-sm">
              {filtered.length} extraordinary products
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-[#C9A84C]/40 transition-colors"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground focus:outline-none focus:border-[#C9A84C]/40 transition-colors"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* Grid toggle */}
          <div className="flex gap-1 p-1 bg-white/5 border border-white/10 rounded-xl">
            {([3, 4] as const).map((cols) => (
              <button
                key={cols}
                onClick={() => setGridCols(cols)}
                className={cn(
                  'p-2 rounded-lg transition-all',
                  gridCols === cols ? 'bg-[#C9A84C]/20 text-[#C9A84C]' : 'text-foreground/40 hover:text-foreground'
                )}
              >
                {cols === 3 ? <LayoutList size={16} /> : <Grid3X3 size={16} />}
              </button>
            ))}
          </div>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 mb-8 overflow-x-auto hide-scrollbar pb-2">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCategory(cat)}
              className={cn(
                'flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200',
                category === cat
                  ? 'bg-[#C9A84C] text-black'
                  : 'bg-white/5 border border-white/10 text-foreground/60 hover:border-[#C9A84C]/30'
              )}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Products grid */}
        {isLoading ? (
          <div className={`grid gap-5 ${gridCols === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}>
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <p className="font-display text-3xl font-light text-foreground/30 mb-3">No products found</p>
            <p className="text-sm text-foreground/30">Try adjusting your filters</p>
            <button
              onClick={() => { setSearch(''); setCategory('All'); }}
              className="mt-6 px-6 py-2.5 border border-[#C9A84C]/30 rounded-full text-sm text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all"
            >
              Clear filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className={`grid gap-5 ${gridCols === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}
          >
            <AnimatePresence>
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background pt-20" />}>
      <ShopContent />
    </Suspense>
  );
}
