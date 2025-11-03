import { motion } from 'framer-motion';
import { Sparkles, Clock, Gift } from 'lucide-react';
import Navbar from '@/components/Navbar';
import SeasonalSpecials from '@/components/sections/SeasonalSpecials';
import { Product } from '@/types/product';

interface SpecialsProps {
  cartCount: number;
  onCartClick: () => void;
  onAddToCart: (product: Product) => void;
}

const Specials = ({ cartCount, onCartClick }: SpecialsProps) => {
  const specialOffers = [
    {
      title: 'Weekend Special',
      description: 'Buy 2 pastries, get 1 free every Saturday & Sunday',
      icon: Gift,
      color: 'bg-coral/20',
    },
    {
      title: 'Happy Hour',
      description: '20% off all drinks from 2-4 PM daily',
      icon: Clock,
      color: 'bg-lavender/20',
    },
    {
      title: 'Birthday Treats',
      description: 'Free birthday cake slice with any purchase on your special day',
      icon: Sparkles,
      color: 'bg-gold/20',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cartCount} onCartClick={onCartClick} />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-coral/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-5 h-5 text-coral" />
              <span className="font-sans text-sm font-semibold text-foreground">
                Limited Time Only
              </span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Seasonal Specials
            </h1>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our exclusive seasonal creations and special offers
            </p>
          </motion.div>

          {/* Special Offers Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {specialOffers.map((offer, index) => {
              const Icon = offer.icon;
              return (
                <motion.div
                  key={offer.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <div className={`${offer.color} rounded-3xl p-8 h-full shadow-soft hover:shadow-glow transition-all duration-500`}>
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="mb-6"
                    >
                      <Icon className="w-12 h-12 text-primary" />
                    </motion.div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                      {offer.title}
                    </h3>
                    <p className="font-sans text-muted-foreground">
                      {offer.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Seasonal Specials Section */}
          <SeasonalSpecials />
        </div>
      </div>
    </div>
  );
};

export default Specials;
