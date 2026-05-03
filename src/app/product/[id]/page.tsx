'use client';

import { useState, use } from 'react';
import { notFound } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Star, Truck, Shield, RotateCcw, ChevronDown, Check, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { useCartStore, useWishlistStore } from '@/store';
import { formatPrice, cn } from '@/lib/utils';
import { ProductCard } from '@/components/shop/ProductCard';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>('description');

  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity, selectedColor, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const accordionItems = [
    { id: 'description', label: 'Description', content: product.description },
    { id: 'details', label: 'Product Details', content: `SKU: ${product.sku}${product.material ? `\nMaterial: ${product.material}` : ''}${product.weight ? `\nWeight: ${product.weight}` : ''}` },
    { id: 'shipping', label: 'Shipping & Returns', content: 'Free express shipping on all orders over $200. Standard delivery 3-5 business days. Express delivery 1-2 business days.\n\n30-day hassle-free returns. Items must be in original condition.' },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-2 text-xs text-foreground/40">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-foreground/70 truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            {/* Main image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/3 border border-white/5 mb-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 text-[10px] font-bold tracking-wider uppercase bg-[#C9A84C] text-black rounded-full">New</span>
                )}
                {product.originalPrice && (
                  <span className="px-3 py-1 text-[10px] font-bold tracking-wider uppercase bg-red-500 text-white rounded-full">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all',
                      selectedImage === i ? 'border-[#C9A84C]' : 'border-transparent opacity-50 hover:opacity-75'
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C] mb-2">{product.brand}</p>
            <h1 className="font-display text-3xl md:text-4xl font-light text-foreground mb-4 leading-tight">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={cn(i < Math.floor(product.rating) ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-foreground/20')} />
                ))}
              </div>
              <span className="text-sm text-foreground/50">{product.rating} ({product.reviewCount.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-display text-4xl font-light text-gold-gradient">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg text-foreground/30 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-wider uppercase text-foreground/40 mb-3">
                  Color: <span className="text-foreground/70">{selectedColor}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((color) => (
                    <motion.button
                      key={color.hex}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        'relative w-8 h-8 rounded-full border-2 transition-all',
                        selectedColor === color.name ? 'border-[#C9A84C] scale-110' : 'border-white/20 hover:border-white/40'
                      )}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor === color.name && (
                        <Check size={12} className="absolute inset-0 m-auto text-white drop-shadow" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-wider uppercase text-foreground/40 mb-3">Size</p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((size) => (
                    <motion.button
                      key={size}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm font-medium border transition-all',
                        selectedSize === size
                          ? 'border-[#C9A84C] bg-[#C9A84C]/10 text-[#C9A84C]'
                          : 'border-white/10 text-foreground/60 hover:border-white/30'
                      )}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-foreground/40 mb-3">Quantity</p>
              <div className="flex items-center gap-3 w-fit bg-white/5 border border-white/10 rounded-xl p-1">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-9 h-9 rounded-lg flex items-center justify-center text-foreground/60 hover:bg-white/10 hover:text-foreground transition-all text-lg">−</button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-9 h-9 rounded-lg flex items-center justify-center text-foreground/60 hover:bg-white/10 hover:text-foreground transition-all text-lg">+</button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={cn(
                  'flex-1 flex items-center justify-center gap-3 py-4 rounded-xl font-semibold transition-all duration-300',
                  addedToCart
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black hover:from-[#E4C67A] hover:to-[#C9A84C]'
                )}
              >
                {addedToCart ? <Check size={18} /> : <ShoppingBag size={18} />}
                {addedToCart ? 'Added to Bag!' : 'Add to Bag'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  'w-14 h-14 rounded-xl border flex items-center justify-center transition-all',
                  inWishlist ? 'border-red-400 bg-red-500/10 text-red-400' : 'border-white/10 text-foreground/60 hover:border-white/30'
                )}
              >
                <Heart size={20} className={inWishlist ? 'fill-red-400' : ''} />
              </motion.button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'On orders $200+' },
                { icon: Shield, label: 'Warranty', sub: '2 year coverage' },
                { icon: RotateCcw, label: 'Free Returns', sub: '30 day policy' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center p-3 rounded-xl bg-white/3 border border-white/5">
                  <Icon size={16} className="text-[#C9A84C] mb-1.5" />
                  <p className="text-xs font-medium text-foreground/70">{label}</p>
                  <p className="text-[10px] text-foreground/40">{sub}</p>
                </div>
              ))}
            </div>

            {/* Accordion */}
            <div className="border-t border-white/5 space-y-0">
              {accordionItems.map(({ id, label, content }) => (
                <div key={id} className="border-b border-white/5">
                  <button
                    onClick={() => setOpenSection(openSection === id ? null : id)}
                    className="w-full flex items-center justify-between py-4 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                  >
                    {label}
                    <ChevronDown size={16} className={cn('transition-transform', openSection === id ? 'rotate-180' : '')} />
                  </button>
                  <AnimatePresence>
                    {openSection === id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm text-foreground/50 leading-relaxed whitespace-pre-line">{content}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-[#C9A84C]" />
              <h2 className="font-display text-3xl font-light">You May Also <span className="text-gold-gradient italic">Like</span></h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
