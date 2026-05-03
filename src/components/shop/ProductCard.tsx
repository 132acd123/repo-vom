'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye, Zap } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore, useWishlistStore } from '@/store';
import { formatPrice, getDiscountPercent, cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'featured';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageIdx, setImageIdx] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const router = useRouter();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discount = product.originalPrice
    ? getDiscountPercent(product.originalPrice, product.price)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => { setIsHovered(false); setImageIdx(0); }}
      className="product-card group cursor-pointer"
    >
      <Link href={`/product/${product.id}`}>
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-white/3 to-white/1">
          {/* Main image */}
          <AnimatePresence mode="wait">
            <motion.img
              key={imageIdx}
              src={product.images[imageIdx] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: isHovered ? 1.08 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
          </AnimatePresence>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase bg-[#C9A84C] text-black rounded-full">
                New
              </span>
            )}
            {discount && (
              <span className="px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase bg-red-500/90 text-white rounded-full">
                -{discount}%
              </span>
            )}
            {product.isTrending && !product.isNew && (
              <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase glass border border-white/20 text-white rounded-full">
                <Zap size={8} fill="currentColor" />
                Trending
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <motion.button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className="absolute top-3 right-3"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
              inWishlist
                ? "bg-red-500 border-red-400"
                : "glass border border-white/20 opacity-0 group-hover:opacity-100"
            )}>
              <Heart
                size={14}
                className={inWishlist ? "text-white fill-white" : "text-white"}
              />
            </div>
          </motion.button>

          {/* Image dots (if multiple images) */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.preventDefault(); setImageIdx(i); }}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all",
                    i === imageIdx ? "bg-[#C9A84C] w-4" : "bg-white/50"
                  )}
                />
              ))}
            </div>
          )}

          {/* Quick add overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-4 left-4 right-4 flex gap-2"
              >
                <motion.button
                  onClick={handleAddToCart}
                  whileTap={{ scale: 0.96 }}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
                    addedToCart
                      ? "bg-green-500 text-white"
                      : "bg-[#C9A84C] text-black hover:bg-[#E4C67A]"
                  )}
                >
                  <ShoppingBag size={14} />
                  {addedToCart ? 'Added!' : 'Quick Add'}
                </motion.button>
                <motion.button
                  onClick={(e) => { e.preventDefault(); router.push(`/product/${product.id}`); }}
                  whileTap={{ scale: 0.96 }}
                  className="p-2.5 rounded-xl glass border border-white/20 text-white hover:bg-white/10 transition-all"
                >
                  <Eye size={14} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <p className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#C9A84C] mb-1">
            {product.brand}
          </p>
          <h3 className="text-sm font-medium text-foreground leading-snug mb-2 line-clamp-2 group-hover:text-[#C9A84C] transition-colors duration-200">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={10}
                  className={cn(
                    i < Math.floor(product.rating) ? "fill-[#C9A84C] text-[#C9A84C]" : "text-foreground/20"
                  )}
                />
              ))}
            </div>
            <span className="text-[10px] text-foreground/40">({product.reviewCount.toLocaleString()})</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-semibold text-foreground">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-foreground/40 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Color swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="flex gap-1">
                {product.colors.slice(0, 3).map((color) => (
                  <div
                    key={color.hex}
                    className="w-3.5 h-3.5 rounded-full border border-white/20"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
                {product.colors.length > 3 && (
                  <span className="text-[10px] text-foreground/40">+{product.colors.length - 3}</span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Skeleton loader
export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden bg-white/2 border border-white/5">
      <div className="aspect-square skeleton" />
      <div className="p-4 space-y-2">
        <div className="h-2.5 w-16 skeleton rounded-full" />
        <div className="h-4 w-full skeleton rounded" />
        <div className="h-4 w-2/3 skeleton rounded" />
        <div className="h-5 w-20 skeleton rounded" />
      </div>
    </div>
  );
}
