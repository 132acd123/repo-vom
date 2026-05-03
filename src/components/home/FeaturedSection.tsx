'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { ProductCard } from '@/components/shop/ProductCard';
import { FEATURED_PRODUCTS } from '@/data/products';

export function FeaturedSection() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === 'right' ? 320 : -320,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section ref={ref} className="py-24 relative overflow-hidden bg-background">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl" />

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
              <div className="h-px w-8 bg-[#C9A84C]" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C9A84C]">
                Featured
              </span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-light text-foreground">
              Curated for the
              <span className="text-gold-gradient italic"> Extraordinary</span>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 hover:border-[#C9A84C]/40 hover:text-[#C9A84C] transition-all"
            >
              <ArrowLeft size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 hover:border-[#C9A84C]/40 hover:text-[#C9A84C] transition-all"
            >
              <ArrowRight size={16} />
            </motion.button>
            <Link href="/shop">
              <motion.button
                whileHover={{ scale: 1.03 }}
                className="flex items-center gap-2 px-6 py-2.5 border border-[#C9A84C]/30 rounded-full text-sm text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all"
              >
                View All
                <ArrowRight size={14} />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto hide-scrollbar pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {FEATURED_PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex-shrink-0 w-[280px] sm:w-[300px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/shop">
            <motion.button
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2 px-6 py-3 border border-[#C9A84C]/30 rounded-full text-sm text-[#C9A84C]"
            >
              View All Products
              <ArrowRight size={14} />
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
}
