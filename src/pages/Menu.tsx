import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Product } from '@/types/product';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';

interface MenuProps {
  cartCount: number;
  onCartClick: () => void;
  onAddToCart: (product: Product) => void;
}

const Menu = ({ cartCount, onCartClick, onAddToCart }: MenuProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);

  const categories = ['all', 'cakes', 'pastries', 'cookies', 'bread', 'drinks', 'signature'];
  const dietaryOptions = ['vegan', 'gluten-free', 'sugar-free'];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDietary = selectedDietary.length === 0 || 
                          (product.dietary && selectedDietary.some(diet => product.dietary?.includes(diet as any)));
    return matchesCategory && matchesSearch && matchesDietary;
  });

  const toggleDietary = (option: string) => {
    setSelectedDietary(prev =>
      prev.includes(option) ? prev.filter(d => d !== option) : [...prev, option]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cartCount} onCartClick={onCartClick} />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Our Menu
            </h1>
            <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our complete collection of handcrafted treats
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-xl mx-auto mb-8"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for treats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </motion.div>

          {/* Filters */}
          <div className="mb-12 space-y-6">
            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-primary" />
                <span className="font-sans font-semibold text-foreground">Categories</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2.5 rounded-full font-sans font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground shadow-glow'
                        : 'bg-card border border-border hover:border-primary'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Dietary Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="font-sans font-semibold text-foreground mb-4 block">Dietary Options</span>
              <div className="flex flex-wrap gap-3">
                {dietaryOptions.map((option) => (
                  <motion.button
                    key={option}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleDietary(option)}
                    className={`px-5 py-2 rounded-full font-sans text-sm font-medium transition-all ${
                      selectedDietary.includes(option)
                        ? 'bg-mint text-foreground border-2 border-mint'
                        : 'bg-card border border-border hover:border-mint'
                    }`}
                  >
                    {option}
                    {selectedDietary.includes(option) && (
                      <X className="inline-block w-4 h-4 ml-1" />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-float transition-all duration-500">
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="font-serif text-xl font-bold text-foreground">
                        {product.name}
                      </h3>
                      {product.dietary && (
                        <span className="text-xs bg-mint/30 px-2 py-1 rounded-full">
                          {product.dietary[0]}
                        </span>
                      )}
                    </div>
                    
                    <p className="font-sans text-sm text-muted-foreground">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-sans text-2xl font-bold text-primary">
                        ${product.price}
                      </span>
                      <Button
                        onClick={() => onAddToCart(product)}
                        className="group-hover:scale-105 transition-transform"
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-sans text-lg text-muted-foreground">
                No items found. Try adjusting your filters.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
