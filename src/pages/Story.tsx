import { motion } from 'framer-motion';
import { Heart, Award, Users, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';

interface StoryProps {
  cartCount: number;
  onCartClick: () => void;
}

const Story = ({ cartCount, onCartClick }: StoryProps) => {
  const milestones = [
    { year: '2015', title: 'The Beginning', description: 'Started in a small kitchen with a dream' },
    { year: '2017', title: 'First Store', description: 'Opened our flagship location downtown' },
    { year: '2019', title: 'Award Winning', description: 'Won Best Bakery in the city' },
    { year: '2023', title: 'Community Hub', description: 'Serving 1000+ happy customers daily' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every creation is crafted with passion and care',
      color: 'bg-coral/20',
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'Only the finest ingredients in every bite',
      color: 'bg-gold/20',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Supporting local farmers and suppliers',
      color: 'bg-mint/20',
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Creating unique flavors and experiences',
      color: 'bg-lavender/20',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cartCount} onCartClick={onCartClick} />
      
      <div className="pt-24 pb-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 text-center mb-20"
        >
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
            Our Sweet Story
          </h1>
          <p className="font-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            What started as a passion project in a home kitchen has blossomed into a beloved 
            community bakery. We believe in the magic of handcrafted pastries, the warmth of 
            fresh-baked bread, and the joy that comes from sharing sweet moments together.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="bg-gradient-cool py-20 mb-20">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl font-bold text-center text-foreground mb-16"
            >
              Our Journey
            </motion.h2>
            
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20 hidden md:block" />
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className={`flex items-center gap-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    } flex-col`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-center`}>
                      <div className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-float transition-all">
                        <h3 className="font-serif text-3xl font-bold text-primary mb-2">
                          {milestone.year}
                        </h3>
                        <h4 className="font-sans text-xl font-bold text-foreground mb-2">
                          {milestone.title}
                        </h4>
                        <p className="font-sans text-muted-foreground">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="w-4 h-4 rounded-full bg-primary shadow-glow flex-shrink-0 relative z-10 hidden md:block" />
                    
                    <div className="flex-1" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-center text-foreground mb-12"
          >
            What We Stand For
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <div className={`${value.color} rounded-3xl p-6 h-full shadow-soft hover:shadow-glow transition-all duration-500`}>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="mb-4"
                    >
                      <Icon className="w-10 h-10 text-primary" />
                    </motion.div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="font-sans text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 mt-20 text-center"
        >
          <div className="bg-peach/30 rounded-3xl p-12 shadow-soft">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              Our talented bakers, pastry chefs, and baristas work together to create 
              memorable experiences for every customer who walks through our doors.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="font-sans font-semibold text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2"
            >
              Join Our Team
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Story;
