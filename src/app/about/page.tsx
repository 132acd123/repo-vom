'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const VALUES = [
  { title: 'Uncompromising Quality', desc: 'Every product is vetted against the most rigorous standards. We accept nothing less than extraordinary.' },
  { title: 'Sustainable Luxury', desc: 'True luxury respects our planet. We partner exclusively with brands committed to responsible practices.' },
  { title: 'Artisanal Excellence', desc: 'We celebrate the human hands and minds behind each creation — the artists, engineers, and visionaries.' },
  { title: 'Timeless Design', desc: 'We curate with longevity in mind. Products that transcend trends and become part of your story.' },
];

const TEAM = [
  { name: 'Victoria Ashford', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
  { name: 'James Laurent', role: 'Head of Curation', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80' },
  { name: 'Sofia Reyes', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' },
];

export default function AboutPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center bg-obsidian overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 to-obsidian" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="flex items-center gap-3 mb-6"><div className="h-px w-8 bg-[#C9A84C]" /><span className="text-xs tracking-widest uppercase text-[#C9A84C]">Our Story</span></div>
            <h1 className="font-display text-[clamp(3rem,8vw,7rem)] font-light leading-[0.95] text-foreground mb-8">
              Born from a<br /><span className="text-gold-gradient italic">Refusal to</span><br />Compromise.
            </h1>
            <p className="max-w-xl text-lg text-foreground/50 leading-relaxed">
              LUXE began with a simple conviction: that extraordinary products deserve an extraordinary home. Founded in 2025, we set out to build the world's most discerning marketplace.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="flex items-center gap-3 mb-6"><div className="h-px w-8 bg-[#C9A84C]" /><span className="text-xs tracking-widest uppercase text-[#C9A84C]">Our Mission</span></div>
              <h2 className="font-display text-5xl font-light text-foreground mb-6 leading-tight">
                We don't sell products.<br />We curate <span className="text-gold-gradient italic">experiences.</span>
              </h2>
              <p className="text-foreground/50 leading-relaxed mb-6">Every item in the LUXE collection has passed through a rigorous evaluation — not just for quality, but for soul. Does it inspire? Does it endure? Does it make the owner's life genuinely richer?</p>
              <p className="text-foreground/50 leading-relaxed">If the answer is yes to all three, it earns its place. This is the LUXE standard.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80" alt="" className="rounded-2xl object-cover aspect-square" />
                <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80" alt="" className="rounded-2xl object-cover aspect-square mt-8" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-obsidian" ref={ref}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
            <h2 className="font-display text-5xl font-light text-foreground">Our <span className="text-gold-gradient italic">Values</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl glass-gold">
                <div className="w-8 h-px bg-[#C9A84C] mb-4" />
                <h3 className="font-display text-xl font-light text-foreground mb-3">{v.title}</h3>
                <p className="text-sm text-foreground/50 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-5xl font-light text-foreground">The <span className="text-gold-gradient italic">Team</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {TEAM.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center group">
                <div className="relative w-40 h-40 mx-auto mb-5 rounded-2xl overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 rounded-2xl border border-[#C9A84C]/0 group-hover:border-[#C9A84C]/30 transition-colors duration-500" />
                </div>
                <h3 className="font-display text-xl font-light text-foreground">{member.name}</h3>
                <p className="text-sm text-foreground/40 mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-obsidian text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-5xl font-light text-foreground mb-4">Ready to experience <span className="text-gold-gradient italic">LUXE?</span></h2>
          <p className="text-foreground/40 mb-10">Join thousands of discerning individuals who refuse to settle.</p>
          <Link href="/shop">
            <motion.button whileHover={{ scale: 1.03 }} className="flex items-center gap-2 mx-auto px-10 py-4 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-full hover:from-[#E4C67A] hover:to-[#C9A84C] transition-all">
              Explore the Collection <ArrowRight size={16} />
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
