'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/shop/ProductCard';
import { TRENDING_PRODUCTS } from '@/data/products';

export function TrendingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#C9A84C]/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp size={14} className="text-[#C9A84C]" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C9A84C]">
                What's Hot
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-light text-foreground">
              Trending <span className="text-gold-gradient italic">Right Now</span>
            </h2>
          </div>
          <Link href="/shop?sort=trending" className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2 text-sm text-foreground/50 hover:text-[#C9A84C] transition-colors"
            >
              See all trending
              <ArrowRight size={14} />
            </motion.button>
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {TRENDING_PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
