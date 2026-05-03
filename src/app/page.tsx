import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedSection } from '@/components/home/FeaturedSection';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import { TrendingSection } from '@/components/home/TrendingSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { BrandSection } from '@/components/home/BrandSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandSection />
      <FeaturedSection />
      <CategoriesSection />
      <TrendingSection />
      <TestimonialsSection />
    </>
  );
}
