'use client';

import { motion } from 'framer-motion';
import { BRANDS } from '@/data/products';

export function BrandSection() {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section className="py-16 bg-background border-y border-foreground/5 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />

      <div className="mb-8 text-center">
        <span className="text-xs font-semibold tracking-[0.3em] uppercase text-foreground/30">
          Premium Brands
        </span>
      </div>

      {/* Marquee */}
      <div className="flex overflow-hidden">
        <div
          className="flex gap-12 whitespace-nowrap"
          style={{ animation: 'marquee 20s linear infinite' }}
        >
          {doubled.map((brand, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="font-display text-2xl font-light tracking-widest text-foreground/15 hover:text-[#C9A84C]/50 transition-colors duration-300 cursor-default">
                {brand}
              </span>
              <div className="w-1 h-1 rounded-full bg-[#C9A84C]/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
