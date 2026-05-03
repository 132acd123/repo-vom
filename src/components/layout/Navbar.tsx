'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Heart, User, Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';
import { useCartStore, useUIStore, useWishlistStore } from '@/store';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  {
    label: 'Shop',
    href: '/shop',
    children: [
      { label: 'All Products', href: '/shop' },
      { label: 'Electronics', href: '/shop?category=Electronics' },
      { label: 'Accessories', href: '/shop?category=Accessories' },
      { label: 'Home & Living', href: '/shop?category=Home' },
      { label: 'Footwear', href: '/shop?category=Footwear' },
    ],
  },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { getCount, toggleCart } = useCartStore();
  const { productIds } = useWishlistStore();
  const { theme, toggleTheme, toggleSearch } = useUIStore();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = getCount();

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'glass-dark border-b border-white/5 py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <span className="font-display text-2xl font-light tracking-[0.2em] text-gold-gradient">
                  LUXE
                </span>
                <motion.div
                  className="absolute -bottom-1 left-0 h-px bg-gradient-to-r from-[#C9A84C] to-transparent"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8" ref={dropdownRef}>
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 text-sm font-medium tracking-wide text-foreground/70 hover:text-foreground transition-colors duration-200 group"
                  >
                    <span>{link.label}</span>
                    {link.children && (
                      <ChevronDown size={14} className={cn(
                        'transition-transform duration-200',
                        activeDropdown === link.label ? 'rotate-180' : ''
                      )} />
                    )}
                    <motion.div
                      className="absolute -bottom-1 left-0 h-px bg-[#C9A84C]"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.2 }}
                    />
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.children && activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-3 glass-dark rounded-xl border border-white/5 overflow-hidden min-w-[180px]"
                      >
                        {link.children.map((child, i) => (
                          <motion.div
                            key={child.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                          >
                            <Link
                              href={child.href}
                              className="block px-5 py-3 text-sm text-foreground/70 hover:text-foreground hover:bg-white/5 transition-colors duration-150 border-b border-white/5 last:border-0"
                            >
                              {child.label}
                            </Link>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleSearch}
                className="p-2 text-foreground/60 hover:text-foreground transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </motion.button>

              {/* Theme */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className="p-2 text-foreground/60 hover:text-foreground transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>

              {/* Wishlist */}
              <Link href="/wishlist">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative p-2 text-foreground/60 hover:text-foreground transition-colors"
                  aria-label="Wishlist"
                >
                  <Heart size={18} />
                  {productIds.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#C9A84C] text-black text-[10px] font-bold rounded-full flex items-center justify-center"
                    >
                      {productIds.length}
                    </motion.span>
                  )}
                </motion.button>
              </Link>

              {/* User */}
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 text-foreground/60 hover:text-foreground transition-colors"
                  aria-label="Account"
                >
                  <User size={18} />
                </motion.button>
              </Link>

              {/* Cart */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleCart}
                className="relative flex items-center gap-2 ml-2 px-4 py-2 glass-gold rounded-full border border-[#C9A84C]/30 hover:border-[#C9A84C]/60 transition-all duration-300"
                aria-label="Cart"
              >
                <ShoppingBag size={16} className="text-[#C9A84C]" />
                <span className="text-sm font-medium text-foreground/80">
                  {cartCount > 0 ? cartCount : 'Cart'}
                </span>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 bg-[#C9A84C] text-black text-[11px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile menu */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="md:hidden p-2 ml-2 text-foreground"
                aria-label="Menu"
              >
                {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col h-full pt-20 px-8 pb-10">
              <nav className="flex-1 space-y-1 mt-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block py-4 font-display text-3xl font-light text-foreground/80 hover:text-foreground border-b border-white/5 transition-colors"
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="pl-4 space-y-1 mt-2 mb-3">
                        {link.children.slice(1).map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setIsMobileOpen(false)}
                            className="block py-1.5 text-sm text-foreground/50 hover:text-foreground/80 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 flex items-center gap-4">
                <Link href="/dashboard" onClick={() => setIsMobileOpen(false)}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-6 py-3 border border-[#C9A84C]/40 rounded-full text-sm font-medium text-foreground/80"
                  >
                    <User size={16} />
                    Account
                  </motion.button>
                </Link>
                <Link href="/wishlist" onClick={() => setIsMobileOpen(false)}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-6 py-3 border border-white/10 rounded-full text-sm font-medium text-foreground/80"
                  >
                    <Heart size={16} />
                    Wishlist
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
