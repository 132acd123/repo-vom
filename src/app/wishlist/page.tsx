'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useWishlistStore, useCartStore } from '@/store';
import { PRODUCTS } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function WishlistPage() {
  const { productIds, removeFromWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const products = PRODUCTS.filter((p) => productIds.includes(p.id));

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <span className="text-xs tracking-widest uppercase text-[#C9A84C]">Saved</span>
          </div>
          <h1 className="font-display text-5xl font-light text-foreground">Your <span className="text-gold-gradient italic">Wishlist</span></h1>
          <p className="text-sm text-foreground/40 mt-2">{products.length} {products.length === 1 ? 'item' : 'items'} saved</p>
        </motion.div>

        {products.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <Heart size={48} className="text-foreground/10 mx-auto mb-6" />
            <h2 className="font-display text-3xl font-light text-foreground/30 mb-3">Nothing saved yet</h2>
            <p className="text-sm text-foreground/30 mb-8">Heart products you love to save them here</p>
            <Link href="/shop">
              <motion.button whileHover={{ scale: 1.03 }} className="px-8 py-3 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-full">
                Discover Products
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence>
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.06 }}
                  className="product-card group"
                >
                  <Link href={`/product/${product.id}`}>
                    <div className="relative aspect-square overflow-hidden bg-white/3">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <button
                        onClick={(e) => { e.preventDefault(); removeFromWishlist(product.id); }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-red-500/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 size={13} className="text-white" />
                      </button>
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-[#C9A84C] mb-1">{product.brand}</p>
                      <h3 className="text-sm font-medium text-foreground mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground">{formatPrice(product.price)}</span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => { e.preventDefault(); addItem(product); }}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full text-[11px] font-medium text-[#C9A84C] hover:bg-[#C9A84C]/20 transition-all"
                        >
                          <ShoppingBag size={11} />
                          Add
                        </motion.button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
