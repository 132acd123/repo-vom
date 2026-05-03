'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Heart, MapPin, Settings, LogOut, ChevronRight, Star, Truck } from 'lucide-react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { formatPrice, cn } from '@/lib/utils';

const MOCK_ORDERS = [
  { id: 'LXE-8A4F2B', product: PRODUCTS[0], status: 'delivered', date: '2025-04-15', total: 649 },
  { id: 'LXE-3C7D9E', product: PRODUCTS[1], status: 'shipped', date: '2025-04-28', total: 899 },
  { id: 'LXE-1F5A3C', product: PRODUCTS[4], status: 'processing', date: '2025-05-01', total: 1249 },
];

const STATUS_STYLES: Record<string, string> = {
  delivered: 'bg-green-500/10 text-green-400 border-green-500/20',
  shipped: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  processing: 'bg-[#C9A84C]/10 text-[#C9A84C] border-[#C9A84C]/20',
  pending: 'bg-white/5 text-foreground/50 border-white/10',
};

const NAV_ITEMS = [
  { id: 'orders', icon: Package, label: 'Orders' },
  { id: 'wishlist', icon: Heart, label: 'Wishlist' },
  { id: 'addresses', icon: MapPin, label: 'Addresses' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-6 mb-12 p-6 rounded-2xl bg-white/3 border border-white/5">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#9A7A30] flex items-center justify-center text-2xl font-display font-light text-black">A</div>
          <div>
            <h1 className="font-display text-2xl font-light text-foreground">Welcome back, <span className="text-gold-gradient italic">Alexandra</span></h1>
            <p className="text-sm text-foreground/40 mt-0.5">Member since January 2024 · Gold Status</p>
          </div>
          <div className="ml-auto hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20">
            <Star size={12} className="fill-[#C9A84C] text-[#C9A84C]" />
            <span className="text-xs font-semibold text-[#C9A84C]">2,450 Points</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1 space-y-1">
            {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn('w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                  activeTab === id ? 'bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20' : 'text-foreground/60 hover:bg-white/5 hover:text-foreground'
                )}
              >
                <Icon size={16} />
                {label}
                {activeTab === id && <ChevronRight size={14} className="ml-auto" />}
              </button>
            ))}
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400/70 hover:bg-red-500/5 hover:text-red-400 transition-all mt-4">
              <LogOut size={16} />
              Sign Out
            </button>
          </motion.div>

          {/* Content */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-3">
            {activeTab === 'orders' && (
              <div>
                <h2 className="font-display text-2xl font-light text-foreground mb-6">Order History</h2>
                <div className="space-y-4">
                  {MOCK_ORDERS.map((order) => (
                    <div key={order.id} className="p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-white/10 transition-all">
                      <div className="flex items-start gap-4">
                        <img src={order.product.images[0]} alt={order.product.name} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs text-foreground/40 mb-0.5">Order #{order.id}</p>
                              <p className="font-medium text-foreground truncate">{order.product.name}</p>
                              <p className="text-xs text-foreground/40 mt-1">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                            <span className={cn('flex-shrink-0 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border', STATUS_STYLES[order.status])}>
                              {order.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <span className="font-semibold text-foreground">{formatPrice(order.total)}</span>
                            <div className="flex gap-2">
                              {order.status === 'shipped' && (
                                <button className="flex items-center gap-1.5 text-xs text-[#C9A84C] hover:underline">
                                  <Truck size={12} />
                                  Track Order
                                </button>
                              )}
                              <button className="text-xs text-foreground/40 hover:text-foreground transition-colors">View Details</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="font-display text-2xl font-light text-foreground mb-6">Your Wishlist</h2>
                <div className="text-center py-16">
                  <Heart size={32} className="text-foreground/20 mx-auto mb-4" />
                  <p className="text-foreground/40">Visit the <Link href="/wishlist" className="text-[#C9A84C] hover:underline">Wishlist page</Link> to see your saved items</p>
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div>
                <h2 className="font-display text-2xl font-light text-foreground mb-6">Saved Addresses</h2>
                <div className="p-5 rounded-2xl bg-white/3 border border-white/5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2"><span className="text-xs px-2 py-0.5 rounded-full bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/20">Default</span></div>
                      <p className="font-medium text-foreground">Alexandra Chen</p>
                      <p className="text-sm text-foreground/50 mt-1">742 Evergreen Terrace, Apt 2B<br />New York, NY 10001<br />United States</p>
                    </div>
                    <button className="text-xs text-foreground/40 hover:text-foreground transition-colors">Edit</button>
                  </div>
                </div>
                <button className="mt-4 w-full py-3 border border-dashed border-white/10 rounded-2xl text-sm text-foreground/40 hover:border-[#C9A84C]/30 hover:text-[#C9A84C] transition-all">+ Add New Address</button>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h2 className="font-display text-2xl font-light text-foreground mb-6">Account Settings</h2>
                <div className="space-y-4">
                  {['First Name', 'Last Name', 'Email', 'Phone'].map((field) => (
                    <div key={field}>
                      <label className="block text-xs text-foreground/40 mb-1.5">{field}</label>
                      <input placeholder={`Your ${field.toLowerCase()}`} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground focus:outline-none focus:border-[#C9A84C]/40 transition-colors" />
                    </div>
                  ))}
                  <motion.button whileHover={{ scale: 1.02 }} className="mt-2 px-8 py-3 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl">Save Changes</motion.button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
