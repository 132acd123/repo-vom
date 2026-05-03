'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '@/data/products';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-obsidian pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <span className="text-xs tracking-widest uppercase text-[#C9A84C]">Browse</span>
            <div className="h-px w-8 bg-[#C9A84C]" />
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light text-foreground">
            All <span className="text-gold-gradient italic">Categories</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link href={`/shop?category=${cat.name}`}>
                <motion.div whileHover={{ scale: 1.02 }} className="group relative overflow-hidden rounded-2xl cursor-pointer h-72">
                  <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C] mb-1 opacity-0 group-hover:opacity-100 transition-all duration-300">{cat.productCount} Products</p>
                    <h2 className="font-display text-3xl font-light text-white group-hover:text-[#E4C67A] transition-colors">{cat.name}</h2>
                    <p className="text-sm text-white/50 mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300">{cat.description}</p>
                    <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="text-xs text-[#C9A84C] font-medium tracking-wide">Shop Now</span>
                      <ArrowUpRight size={14} className="text-[#C9A84C]" />
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-2xl border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/30 transition-colors duration-500" />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
