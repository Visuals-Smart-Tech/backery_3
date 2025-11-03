import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Index from "./pages/Index";
import Menu from "./pages/Menu";
import Specials from "./pages/Specials";
import Story from "./pages/Story";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import CartDrawer from "./components/CartDrawer";
import { Product } from "./types/product";

const queryClient = new QueryClient();

interface CartItem extends Product {
  quantity: number;
}

const App = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route 
              path="/" 
              element={
                <Index 
                  cartCount={cartCount} 
                  onCartClick={() => setIsCartOpen(true)} 
                  onAddToCart={handleAddToCart}
                />
              } 
            />
            <Route 
              path="/menu" 
              element={
                <Menu 
                  cartCount={cartCount} 
                  onCartClick={() => setIsCartOpen(true)} 
                  onAddToCart={handleAddToCart}
                />
              } 
            />
            <Route 
              path="/specials" 
              element={
                <Specials 
                  cartCount={cartCount} 
                  onCartClick={() => setIsCartOpen(true)} 
                  onAddToCart={handleAddToCart}
                />
              } 
            />
            <Route 
              path="/story" 
              element={
                <Story 
                  cartCount={cartCount} 
                  onCartClick={() => setIsCartOpen(true)} 
                />
              } 
            />
            <Route 
              path="/contact" 
              element={
                <Contact 
                  cartCount={cartCount} 
                  onCartClick={() => setIsCartOpen(true)} 
                />
              } 
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
          />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
