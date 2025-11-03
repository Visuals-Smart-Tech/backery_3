import { motion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-pastries.jpg';

const HeroSection = () => {
  const floatingElements = [
    { delay: 0, duration: 6, emoji: '🥐' },
    { delay: 1, duration: 7, emoji: '🧁' },
    { delay: 2, duration: 8, emoji: '🍰' },
    { delay: 0.5, duration: 6.5, emoji: '🥖' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-pastel">
      {/* Floating Pastry Elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{
            delay: element.delay,
            duration: 1,
            repeat: Infinity,
            repeatType: 'reverse',
            repeatDelay: element.duration,
          }}
          className="absolute text-6xl md:text-8xl pointer-events-none"
          style={{
            left: `${15 + index * 20}%`,
            top: `${20 + (index % 2) * 40}%`,
          }}
        >
          <motion.span
            animate={{
              y: [0, -30, 0],
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {element.emoji}
          </motion.span>
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="font-sans text-sm font-medium text-foreground">
                Handcrafted with Love
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-serif text-5xl md:text-7xl font-bold text-foreground leading-tight"
            >
              Where Sweet
              <br />
              <span className="text-primary">Dreams Rise</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="font-sans text-lg text-muted-foreground max-w-md"
            >
              Experience artisan pastries and baked goods crafted with passion,
              premium ingredients, and a touch of magic in every bite.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow font-sans font-semibold rounded-full px-8"
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Menu
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-sans font-semibold rounded-full px-8"
                onClick={() => document.getElementById('specials')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Order Now
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative rounded-3xl overflow-hidden shadow-float"
            >
              <img
                src={heroImage}
                alt="Delicious pastries and baked goods"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-peach/20 to-transparent" />
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-lavender rounded-full blur-2xl"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: 1,
              }}
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-mint rounded-full blur-2xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
