import { motion } from 'framer-motion';
import { Star, TrendingUp } from 'lucide-react';
import { products } from '@/data/products';

const BestSellers = () => {
  const bestSellers = products.filter((p) => p.isBestSeller);

  return (
    <section className="py-20 bg-peach/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-coral/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-5 h-5 text-coral" />
            <span className="font-sans text-sm font-semibold text-foreground">
              Most Loved
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Customer Favorites
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            These beloved treats keep our customers coming back for more
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {bestSellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -15, rotateY: 5 }}
              className="group relative"
            >
              <div className="bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-float transition-all duration-500">
                <div className="relative h-72 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Sparkle Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-coral/20"
                  />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-bold text-foreground">
                      {product.name}
                    </h3>
                    {product.rating && (
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        className="flex items-center gap-1 bg-gold/20 px-3 py-1.5 rounded-full"
                      >
                        <Star className="w-4 h-4 fill-gold text-gold" />
                        <span className="font-sans font-bold text-sm">{product.rating}</span>
                      </motion.div>
                    )}
                  </div>

                  <p className="font-sans text-sm text-muted-foreground">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-sans text-2xl font-bold text-primary">
                      ${product.price}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-sm font-sans font-semibold text-coral group-hover:text-primary transition-colors cursor-pointer"
                    >
                      Quick View →
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Animated Glow */}
              <motion.div
                animate={{
                  opacity: [0.2, 0.5, 0.2],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                className="absolute -inset-2 bg-coral/10 rounded-3xl blur-xl -z-10"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
