import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useState } from "react";
import { type Product } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import Home from "@/pages/home";
import Products from "@/pages/products";
import Checkout from "@/pages/checkout";
import Success from "@/pages/success";
import NotFound from "@/pages/not-found";

function Router() {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const { toast } = useToast();

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      // Check if product is already in cart
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        // Product already in cart, show message
        toast({
          title: "Already in cart",
          description: `${product.name} is already in your cart.`,
          variant: "default",
        });
        return prev;
      }
      // Add new product to cart
      toast({
        title: "Added to cart!",
        description: `${product.name} has been added to your cart.`,
        variant: "default",
      });
      return [...prev, product];
    });
  };

  const handleBuyNow = (product: Product) => {
    // Store product in localStorage for checkout
    localStorage.setItem('checkout_product', JSON.stringify(product));
    
    // Navigate to checkout with product data
    const productData = encodeURIComponent(JSON.stringify(product));
    window.location.href = `/checkout?product=${productData}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation cartItemCount={cartItems.length} />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={() => <Home onBuyNow={handleBuyNow} onAddToCart={handleAddToCart} />} />
          <Route path="/products" component={() => <Products onBuyNow={handleBuyNow} onAddToCart={handleAddToCart} />} />
          <Route path="/checkout" component={Checkout} />
          <Route path="/success" component={Success} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
