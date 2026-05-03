import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

export const metadata: Metadata = {
  title: { default: "LUXE — Premium Ecommerce", template: "%s | LUXE" },
  description: "Discover the world's most extraordinary products. LUXE curates premium electronics, fashion, home goods, and accessories.",
  keywords: ["luxury", "premium", "ecommerce", "electronics", "fashion"],
  openGraph: {
    type: "website",
    siteName: "LUXE",
    title: "LUXE — Premium Ecommerce Experience",
    description: "Where extraordinary products meet exceptional experiences.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-background" suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main className="relative">{children}</main>
          <CartDrawer />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
