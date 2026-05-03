'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCartStore } from '@/store';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getTax, getTotal, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={36} className="text-foreground/20" />
          </div>
          <h1 className="font-display text-4xl font-light text-foreground mb-3">Your bag is empty</h1>
          <p className="text-foreground/40 mb-8">Discover extraordinary products waiting for you</p>
          <Link href="/shop">
            <motion.button whileHover={{ scale: 1.03 }} className="px-8 py-3 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-full">
              Continue Shopping
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-display text-5xl font-light text-foreground">Your <span className="text-gold-gradient italic">Bag</span></h1>
          <p className="text-sm text-foreground/40 mt-2">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={`${item.product.id}-${item.selectedColor}`}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  className="flex gap-5 p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-[#C9A84C]">{item.product.brand}</p>
                    <Link href={`/product/${item.product.id}`}>
                      <h3 className="font-medium text-foreground hover:text-[#C9A84C] transition-colors mt-0.5 truncate">{item.product.name}</h3>
                    </Link>
                    {item.selectedColor && <p className="text-xs text-foreground/40 mt-1">{item.selectedColor}</p>}
                    {item.selectedSize && <p className="text-xs text-foreground/40">Size: {item.selectedSize}</p>}

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2 bg-white/5 rounded-full px-2 py-1">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-foreground/60 hover:bg-white/10 hover:text-foreground transition-all">
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-7 rounded-full flex items-center justify-center text-foreground/60 hover:bg-white/10 hover:text-foreground transition-all">
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold text-foreground">{formatPrice(item.product.price * item.quantity)}</span>
                        <button onClick={() => removeItem(item.product.id)} className="text-foreground/30 hover:text-red-400 transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="sticky top-24 p-6 rounded-2xl bg-white/3 border border-white/5">
              <h2 className="font-display text-2xl font-light text-foreground mb-6">Order Summary</h2>

              {/* Promo code */}
              <div className="flex gap-2 mb-6">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/30" />
                  <input placeholder="Promo code" className="w-full pl-9 pr-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-[#C9A84C]/40 transition-colors" />
                </div>
                <button className="px-4 py-2.5 border border-[#C9A84C]/30 rounded-xl text-sm text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all font-medium">Apply</button>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-foreground/60"><span>Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
                <div className="flex justify-between text-sm text-foreground/60"><span>Tax (8%)</span><span>{formatPrice(getTax())}</span></div>
                <div className="flex justify-between text-sm"><span className="text-foreground/60">Shipping</span><span className="text-[#C9A84C] font-medium">Free</span></div>
                <div className="pt-4 border-t border-white/10 flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span className="text-gold-gradient font-display">{formatPrice(getTotal())}</span>
                </div>
              </div>

              <Link href="/checkout">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl hover:from-[#E4C67A] hover:to-[#C9A84C] transition-all">
                  Checkout <ArrowRight size={16} />
                </motion.button>
              </Link>

              <Link href="/shop" className="block mt-3 text-center text-sm text-foreground/40 hover:text-foreground transition-colors">Continue Shopping</Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
