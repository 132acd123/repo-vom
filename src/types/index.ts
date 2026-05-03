// Product types
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  description: string;
  shortDescription: string;
  images: string[];
  colors?: ProductColor[];
  sizes?: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  sku: string;
  material?: string;
  weight?: string;
  dimensions?: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

// Cart types
export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  subtotal: number;
  discount: number;
  tax: number;
}

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  addresses: Address[];
  orders: Order[];
  wishlist: string[]; // product IDs
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
  address: Address;
}

// Filter types
export interface FilterState {
  category: string;
  priceRange: [number, number];
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
  colors: string[];
  sizes: string[];
  inStock: boolean;
}

// Category types
export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  slug: string;
}

// Review types
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  helpful: number;
  verified: boolean;
}

// Testimonial
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  avatar: string;
}
