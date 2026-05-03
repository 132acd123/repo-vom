'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types';

// ─── Cart Store ───────────────────────────────────────────────────────────────
interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotal: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1, color, size) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id &&
              item.selectedColor === color &&
              item.selectedSize === size
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id &&
                item.selectedColor === color &&
                item.selectedSize === size
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return {
            items: [...state.items, { product, quantity, selectedColor: color, selectedSize: size }],
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getTax: () => get().getSubtotal() * 0.08,

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const tax = subtotal * 0.08;
        return subtotal + tax;
      },

      getCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    { name: 'luxe-cart' }
  )
);

// ─── Wishlist Store ───────────────────────────────────────────────────────────
interface WishlistStore {
  productIds: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      productIds: [],

      addToWishlist: (productId) => {
        set((state) => ({
          productIds: state.productIds.includes(productId)
            ? state.productIds
            : [...state.productIds, productId],
        }));
      },

      removeFromWishlist: (productId) => {
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        }));
      },

      toggleWishlist: (productId) => {
        const { isInWishlist, addToWishlist, removeFromWishlist } = get();
        isInWishlist(productId)
          ? removeFromWishlist(productId)
          : addToWishlist(productId);
      },

      isInWishlist: (productId) => get().productIds.includes(productId),
    }),
    { name: 'luxe-wishlist' }
  )
);

// ─── UI Store ─────────────────────────────────────────────────────────────────
interface UIStore {
  theme: 'dark' | 'light';
  isLoading: boolean;
  searchQuery: string;
  isSearchOpen: boolean;
  toggleTheme: () => void;
  setLoading: (loading: boolean) => void;
  setSearchQuery: (query: string) => void;
  toggleSearch: () => void;
  closeSearch: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      isLoading: false,
      searchQuery: '',
      isSearchOpen: false,

      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setLoading: (loading) => set({ isLoading: loading }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
      closeSearch: () => set({ isSearchOpen: false }),
    }),
    { name: 'luxe-ui', partialize: (state) => ({ theme: state.theme }) }
  )
);

// ─── Filter Store ─────────────────────────────────────────────────────────────
interface FilterStore {
  category: string;
  priceRange: [number, number];
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
  inStock: boolean;
  setCategory: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setSortBy: (sort: FilterStore['sortBy']) => void;
  setInStock: (inStock: boolean) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterStore>((set) => ({
  category: 'all',
  priceRange: [0, 10000],
  sortBy: 'featured',
  inStock: false,

  setCategory: (category) => set({ category }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setSortBy: (sortBy) => set({ sortBy }),
  setInStock: (inStock) => set({ inStock }),
  resetFilters: () => set({ category: 'all', priceRange: [0, 10000], sortBy: 'featured', inStock: false }),
}));
