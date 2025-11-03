import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import FeaturedSection from '@/components/sections/FeaturedSection';
import MenuPreview from '@/components/sections/MenuPreview';
import SeasonalSpecials from '@/components/sections/SeasonalSpecials';
import BestSellers from '@/components/sections/BestSellers';
import { Product } from '@/types/product';

interface IndexProps {
  cartCount: number;
  onCartClick: () => void;
  onAddToCart: (product: Product) => void;
}

const Index = ({ cartCount, onCartClick, onAddToCart }: IndexProps) => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar cartCount={cartCount} onCartClick={onCartClick} />
      <HeroSection />
      <FeaturedSection onAddToCart={onAddToCart} />
      <MenuPreview />
      <SeasonalSpecials />
      <BestSellers />
    </div>
  );
};

export default Index;
