import { motion } from 'framer-motion';
import { Cake, Cookie, Coffee, Croissant, Sparkles, Sandwich } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MenuPreview = () => {
  const navigate = useNavigate();
  const categories = [
    {
      name: 'Cakes',
      icon: Cake,
      color: 'bg-coral/20',
      hoverColor: 'group-hover:bg-coral/30',
      description: 'Layered perfection',
    },
    {
      name: 'Pastries',
      icon: Croissant,
      color: 'bg-gold/20',
      hoverColor: 'group-hover:bg-gold/30',
      description: 'Buttery delights',
    },
    {
      name: 'Cookies',
      icon: Cookie,
      color: 'bg-mint/20',
      hoverColor: 'group-hover:bg-mint/30',
      description: 'Sweet & chewy',
    },
    {
      name: 'Bread',
      icon: Sandwich,
      color: 'bg-peach/20',
      hoverColor: 'group-hover:bg-peach/30',
      description: 'Artisan baked',
    },
    {
      name: 'Drinks',
      icon: Coffee,
      color: 'bg-lavender/20',
      hoverColor: 'group-hover:bg-lavender/30',
      description: 'Warm & cozy',
    },
    {
      name: 'Signature',
      icon: Sparkles,
      color: 'bg-primary/20',
      hoverColor: 'group-hover:bg-primary/30',
      description: "Chef's special",
    },
  ];

  return (
    <section id="menu" className="py-20 bg-gradient-cool">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Explore Our Menu
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            From classic favorites to innovative creations, find your perfect treat
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group cursor-pointer"
              >
                <div className={`${category.color} ${category.hoverColor} rounded-3xl p-6 h-full flex flex-col items-center justify-center text-center transition-all duration-500 shadow-soft hover:shadow-glow`}>
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="mb-4"
                  >
                    <Icon className="w-12 h-12 md:w-16 md:h-16 text-foreground group-hover:text-primary transition-colors" />
                  </motion.div>
                  <h3 className="font-serif text-lg md:text-xl font-bold text-foreground mb-2">
                    {category.name}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <button onClick={() => navigate('/menu')} className="font-sans font-semibold text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2 group">
            View Full Menu
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuPreview;
