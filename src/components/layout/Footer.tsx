'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Globe, Share2, Rss, Link2, ArrowRight } from 'lucide-react';

const FOOTER_LINKS = {
  Shop: [
    { label: 'All Products', href: '/shop' },
    { label: 'Electronics', href: '/shop?category=Electronics' },
    { label: 'Accessories', href: '/shop?category=Accessories' },
    { label: 'Home & Living', href: '/shop?category=Home' },
    { label: 'New Arrivals', href: '/shop?filter=new' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
  ],
  Support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Returns', href: '/returns' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Track Order', href: '/track' },
    { label: 'Size Guide', href: '/size-guide' },
  ],
};

const SOCIALS = [
  { icon: Globe, href: '#', label: 'Instagram' },
  { icon: Share2, href: '#', label: 'Twitter' },
  { icon: Rss, href: '#', label: 'YouTube' },
  { icon: Link2, href: '#', label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="relative bg-obsidian border-t border-white/5 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C9A84C]/3 to-transparent pointer-events-none" />

      {/* Newsletter bar */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-display text-3xl font-light text-foreground mb-2">
                Join the Inner Circle
              </h3>
              <p className="text-sm text-foreground/50">
                Early access, exclusive drops, and member-only privileges.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 px-5 py-3.5 bg-white/5 border border-white/10 border-r-0 rounded-l-full text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-[#C9A84C]/40 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black text-sm font-semibold rounded-r-full hover:from-[#E4C67A] hover:to-[#C9A84C] transition-all duration-300"
              >
                Subscribe
                <ArrowRight size={14} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/">
              <span className="font-display text-3xl tracking-[0.2em] text-gold-gradient">
                LUXE
              </span>
            </Link>
            <p className="mt-4 text-sm text-foreground/50 leading-relaxed max-w-xs">
              Curating the world's most extraordinary products for those who refuse to compromise on excellence.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 text-foreground/50 hover:text-[#C9A84C] hover:border-[#C9A84C]/30 transition-colors duration-200"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C] mb-5">
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/50 hover:text-foreground transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/30">
            © 2025 LUXE. All rights reserved. Crafted with precision.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-foreground/30 hover:text-foreground/60 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
