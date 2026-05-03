'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store';
import { formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getTax, getTotal } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col"
            style={{ background: 'hsl(240 12% 7%)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-[#C9A84C]" />
                <h2 className="font-display text-xl font-light">
                  Your Bag ({items.length})
                </h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeCart}
                className="p-2 rounded-full border border-white/10 text-foreground/60 hover:text-foreground hover:border-white/20 transition-all"
              >
                <X size={16} />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center gap-4"
                >
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                    <ShoppingBag size={32} className="text-foreground/30" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-light text-foreground/60 mb-1">
                      Your bag is empty
                    </p>
                    <p className="text-sm text-foreground/30">
                      Discover extraordinary products
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={() => { closeCart(); window.location.href = '/shop'; }}
                    className="mt-2 px-6 py-2.5 border border-[#C9A84C]/40 rounded-full text-sm text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all"
                  >
                    Browse Shop
                  </motion.button>
                </motion.div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.div
                      key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      className="flex gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#C9A84C] uppercase tracking-wide mb-0.5">
                          {item.product.brand}
                        </p>
                        <p className="text-sm font-medium text-foreground leading-tight truncate">
                          {item.product.name}
                        </p>
                        {item.selectedColor && (
                          <p className="text-xs text-foreground/40 mt-0.5">{item.selectedColor}</p>
                        )}
                        {item.selectedSize && (
                          <p className="text-xs text-foreground/40">Size: {item.selectedSize}</p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          {/* Qty controls */}
                          <div className="flex items-center gap-2 bg-white/5 rounded-full px-1 py-1">
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-white/10 transition-all"
                            >
                              <Minus size={12} />
                            </motion.button>
                            <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-white/10 transition-all"
                            >
                              <Plus size={12} />
                            </motion.button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-foreground">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeItem(item.product.id)}
                              className="text-foreground/30 hover:text-red-400 transition-colors"
                            >
                              <Trash2 size={14} />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-white/5 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-foreground/60">
                    <span>Subtotal</span>
                    <span>{formatPrice(getSubtotal())}</span>
                  </div>
                  <div className="flex justify-between text-sm text-foreground/60">
                    <span>Tax (8%)</span>
                    <span>{formatPrice(getTax())}</span>
                  </div>
                  <div className="flex justify-between text-sm text-foreground/60">
                    <span>Shipping</span>
                    <span className="text-[#C9A84C]">Free</span>
                  </div>
                  <div className="flex justify-between font-semibold text-base pt-2 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-gold-gradient font-display text-lg">{formatPrice(getTotal())}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => { closeCart(); window.location.href = '/checkout'; }}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl hover:from-[#E4C67A] hover:to-[#C9A84C] transition-all duration-300"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} />
                </motion.button>
                <button
                  onClick={() => { closeCart(); window.location.href = '/cart'; }}
                  className="w-full py-3 text-sm text-foreground/50 hover:text-foreground transition-colors"
                >
                  View Full Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
