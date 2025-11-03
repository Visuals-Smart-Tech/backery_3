import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { useRef } from 'react';

const SeasonalSpecials = () => {
  const seasonalProducts = products.filter((p) => p.isSeasonal);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section
      id="specials"
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 bg-gradient-warm opacity-30"
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-gold" />
            <span className="font-sans text-sm font-semibold text-foreground">
              Limited Time Only
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Seasonal Specials
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't miss these exclusive flavors available for a limited time
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {seasonalProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-card rounded-3xl overflow-hidden shadow-glow">
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ duration: 0.6 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coral/30 to-transparent" />
                  
                  {/* Animated Badge */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [-5, 5, -5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="absolute top-4 left-4 bg-gold text-white px-4 py-2 rounded-full font-sans font-bold shadow-glow"
                  >
                    Seasonal
                  </motion.div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {product.name}
                  </h3>
                  <p className="font-sans text-muted-foreground">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-3xl font-bold text-primary">
                      ${product.price}
                    </span>
                    <Button className="bg-primary hover:bg-primary/90 rounded-full shadow-glow">
                      Order Now
                    </Button>
                  </div>
                </div>
              </div>

              {/* Glow Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
                className="absolute -inset-4 bg-gold/20 rounded-3xl blur-2xl -z-10"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeasonalSpecials;
