'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS, STATS } from '@/data/products';

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [active, setActive] = useState(0);

  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length);
  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section ref={ref} className="py-24 bg-obsidian relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#C9A84C]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center group"
            >
              <div className="glass-gold rounded-2xl p-6 hover:glow-gold transition-all duration-500">
                <div className="font-display text-4xl md:text-5xl font-light text-gold-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-xs tracking-[0.2em] uppercase text-foreground/40">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C9A84C]" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C9A84C]">
                Testimonials
              </span>
              <div className="h-px w-8 bg-[#C9A84C]" />
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light text-foreground">
              Voices of <span className="text-gold-gradient italic">Excellence</span>
            </h2>
          </motion.div>

          {/* Testimonial carousel */}
          <div className="relative w-full max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="glass-gold rounded-3xl p-8 md:p-12 text-center"
              >
                <Quote size={32} className="text-[#C9A84C]/30 mx-auto mb-6" />

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#C9A84C] text-[#C9A84C]" />
                  ))}
                </div>

                <p className="font-display text-xl md:text-2xl font-light text-foreground/80 italic leading-relaxed mb-8">
                  "{TESTIMONIALS[active].content}"
                </p>

                <div className="flex items-center justify-center gap-4">
                  <img
                    src={TESTIMONIALS[active].avatar}
                    alt={TESTIMONIALS[active].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#C9A84C]/30"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-foreground">{TESTIMONIALS[active].name}</p>
                    <p className="text-sm text-foreground/40">
                      {TESTIMONIALS[active].role}
                      {TESTIMONIALS[active].company && ` · ${TESTIMONIALS[active].company}`}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prev}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground/40 hover:border-[#C9A84C]/40 hover:text-[#C9A84C] transition-all"
              >
                <ChevronLeft size={16} />
              </motion.button>

              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === active ? 'w-6 h-1.5 bg-[#C9A84C]' : 'w-1.5 h-1.5 bg-foreground/20 hover:bg-foreground/40'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={next}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-foreground/40 hover:border-[#C9A84C]/40 hover:text-[#C9A84C] transition-all"
              >
                <ChevronRight size={16} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
