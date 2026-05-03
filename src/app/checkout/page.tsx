'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CreditCard, MapPin, Package, Lock, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/store';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';

const STEPS = ['Shipping', 'Payment', 'Review'];

function InputField({ label, placeholder, type = 'text', half = false }: { label: string; placeholder: string; type?: string; half?: boolean }) {
  return (
    <div className={half ? 'col-span-1' : 'col-span-2'}>
      <label className="block text-xs font-medium text-foreground/50 mb-1.5 tracking-wide">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-[#C9A84C]/40 transition-colors"
      />
    </div>
  );
}

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(false);
  const { items, getSubtotal, getTax, getTotal, clearCart } = useCartStore();

  const placeOrder = () => {
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-background pt-20 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md mx-auto px-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="w-20 h-20 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center mx-auto mb-8">
            <Check size={36} className="text-[#C9A84C]" />
          </motion.div>
          <h1 className="font-display text-4xl font-light text-foreground mb-4">Order <span className="text-gold-gradient italic">Confirmed!</span></h1>
          <p className="text-foreground/50 mb-2">Thank you for your purchase. Your order has been received and is being prepared with care.</p>
          <p className="text-sm text-[#C9A84C] mb-10">Order #LXE-{Math.random().toString(36).slice(2,8).toUpperCase()}</p>
            <div className="flex flex-col gap-3">
              <motion.button whileHover={{ scale: 1.02 }} onClick={() => window.location.href='/dashboard'} className="w-full py-3 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl">Track Your Order</motion.button>
              <button onClick={() => window.location.href='/shop'} className="w-full py-3 border border-white/10 rounded-xl text-sm text-foreground/60 hover:text-foreground transition-colors">Continue Shopping</button>
            </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl font-light text-foreground mb-10">
          Secure <span className="text-gold-gradient italic">Checkout</span>
        </motion.h1>

        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-12">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <motion.button
                onClick={() => i < step && setStep(i)}
                className={cn('flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all',
                  i === step ? 'bg-[#C9A84C]/20 text-[#C9A84C] border border-[#C9A84C]/40' :
                  i < step ? 'text-[#C9A84C] cursor-pointer' : 'text-foreground/30 cursor-default'
                )}
              >
                <div className={cn('w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border',
                  i < step ? 'bg-[#C9A84C] border-[#C9A84C] text-black' :
                  i === step ? 'border-[#C9A84C] text-[#C9A84C]' : 'border-white/20 text-foreground/30'
                )}>
                  {i < step ? <Check size={10} /> : i + 1}
                </div>
                {s}
              </motion.button>
              {i < STEPS.length - 1 && <ChevronRight size={14} className="text-foreground/20 mx-1" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin size={18} className="text-[#C9A84C]" />
                    <h2 className="font-display text-2xl font-light text-foreground">Shipping Address</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="First Name" placeholder="John" half />
                    <InputField label="Last Name" placeholder="Doe" half />
                    <InputField label="Email" placeholder="john@example.com" type="email" />
                    <InputField label="Phone" placeholder="+1 (555) 000-0000" type="tel" />
                    <InputField label="Address" placeholder="123 Luxury Avenue" />
                    <InputField label="City" placeholder="New York" half />
                    <InputField label="State / Province" placeholder="NY" half />
                    <InputField label="ZIP / Postal Code" placeholder="10001" half />
                    <InputField label="Country" placeholder="United States" half />
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setStep(1)} className="mt-8 w-full py-4 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl hover:from-[#E4C67A] hover:to-[#C9A84C] transition-all">
                    Continue to Payment
                  </motion.button>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="flex items-center gap-3 mb-6">
                    <CreditCard size={18} className="text-[#C9A84C]" />
                    <h2 className="font-display text-2xl font-light text-foreground">Payment Details</h2>
                  </div>
                  <div className="flex items-center gap-2 mb-6 p-3 rounded-xl bg-[#C9A84C]/5 border border-[#C9A84C]/20">
                    <Lock size={12} className="text-[#C9A84C]" />
                    <span className="text-xs text-[#C9A84C]">256-bit SSL encrypted — your data is completely secure</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Cardholder Name" placeholder="John Doe" />
                    <InputField label="Card Number" placeholder="4242 4242 4242 4242" />
                    <InputField label="Expiry Date" placeholder="MM / YY" half />
                    <InputField label="CVV" placeholder="•••" half />
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-white/3 border border-white/5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-foreground/40 mb-3">Or pay with</p>
                    <div className="flex gap-3">
                      {['Apple Pay', 'Google Pay', 'PayPal'].map((m) => (
                        <button key={m} className="flex-1 py-2.5 border border-white/10 rounded-xl text-xs text-foreground/50 hover:border-white/25 hover:text-foreground transition-all">{m}</button>
                      ))}
                    </div>
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setStep(2)} className="mt-8 w-full py-4 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl">
                    Review Order
                  </motion.button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="flex items-center gap-3 mb-6">
                    <Package size={18} className="text-[#C9A84C]" />
                    <h2 className="font-display text-2xl font-light text-foreground">Review Order</h2>
                  </div>
                  <div className="space-y-3 mb-8">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-14 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{item.product.name}</p>
                          <p className="text-xs text-foreground/40">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-foreground">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={placeOrder} className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl text-lg">
                    <Lock size={16} />
                    Place Order — {formatPrice(getTotal())}
                  </motion.button>
                  <p className="text-center text-xs text-foreground/30 mt-4">By placing your order you agree to our Terms of Service and Privacy Policy</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div>
            <div className="sticky top-24 p-6 rounded-2xl bg-white/3 border border-white/5">
              <h3 className="font-display text-xl font-light text-foreground mb-5">Summary</h3>
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto hide-scrollbar">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C9A84C] text-black text-[9px] font-bold rounded-full flex items-center justify-center">{item.quantity}</span>
                    </div>
                    <p className="text-xs text-foreground/70 flex-1 truncate">{item.product.name}</p>
                    <p className="text-xs font-medium">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 pt-4 border-t border-white/10">
                <div className="flex justify-between text-sm text-foreground/60"><span>Subtotal</span><span>{formatPrice(getSubtotal())}</span></div>
                <div className="flex justify-between text-sm text-foreground/60"><span>Tax</span><span>{formatPrice(getTax())}</span></div>
                <div className="flex justify-between text-sm"><span className="text-foreground/60">Shipping</span><span className="text-[#C9A84C]">Free</span></div>
                <div className="pt-3 border-t border-white/10 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-gold-gradient font-display text-lg">{formatPrice(getTotal())}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
