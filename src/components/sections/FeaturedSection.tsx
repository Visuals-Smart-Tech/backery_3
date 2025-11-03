import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { Product } from '@/types/product';
import { useToast } from '@/hooks/use-toast';

interface FeaturedSectionProps {
  onAddToCart: (product: Product) => void;
}

const FeaturedSection = ({ onAddToCart }: FeaturedSectionProps) => {
  const { toast } = useToast();
  const featuredProducts = products.filter((p) => p.isFeatured);

  const handleAddToCart = (product: Product) => {
    onAddToCart(product);
    toast({
      title: 'Added to cart! 🎉',
      description: `${product.name} is ready for checkout`,
    });
  };

  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Creations
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most beloved pastries, crafted fresh daily with premium ingredients
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-glow transition-all duration-500">
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-square">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Badges */}
                  {product.isBestSeller && (
                    <div className="absolute top-4 right-4 bg-gold text-white px-3 py-1 rounded-full text-xs font-sans font-semibold">
                      Best Seller
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    {product.rating && (
                      <div className="flex items-center gap-1 bg-lavender/30 px-2 py-1 rounded-full">
                        <Star className="w-3 h-3 fill-gold text-gold" />
                        <span className="text-xs font-sans font-semibold">{product.rating}</span>
                      </div>
                    )}
                  </div>

                  <p className="font-sans text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-sans text-2xl font-bold text-primary">
                      ${product.price}
                    </span>
                    <Button
                      onClick={() => handleAddToCart(product)}
                      size="sm"
                      className="bg-coral hover:bg-coral/90 text-white rounded-full shadow-soft hover:shadow-glow transition-all duration-300"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>

              {/* Decorative Float Effect */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
                className="absolute -bottom-2 -right-2 w-20 h-20 bg-mint/20 rounded-full blur-xl -z-10"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
