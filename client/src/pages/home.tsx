import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { type Product } from "@shared/schema";

interface HomeProps {
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function Home({ onBuyNow, onAddToCart }: HomeProps) {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const featuredProducts = products?.slice(0, 3) || [];

  return (
    <div data-testid="page-home">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
              Premium Sports Jerseys
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90" data-testid="text-hero-subtitle">
              Authentic jerseys from your favorite teams and players
            </p>
            <Link href="/products">
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 py-4"
                data-testid="button-shop-now"
              >
                Shop Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-categories-title">
            Shop by Sport
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group cursor-pointer" data-testid="category-football">
              <img 
                src="https://images.unsplash.com/photo-1577212017184-80cc0da11082?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Football" 
                className="w-full h-64 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-semibold mb-2">Football</h3>
              <p className="text-muted-foreground">NFL & College Teams</p>
            </div>
            <div className="text-center group cursor-pointer" data-testid="category-basketball">
              <img 
                src="https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Basketball" 
                className="w-full h-64 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-semibold mb-2">Basketball</h3>
              <p className="text-muted-foreground">NBA & NCAA</p>
            </div>
            <div className="text-center group cursor-pointer" data-testid="category-soccer">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Soccer" 
                className="w-full h-64 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-semibold mb-2">Soccer</h3>
              <p className="text-muted-foreground">Premier League & MLS</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4" data-testid="text-featured-title">
              Featured Jerseys
            </h2>
            <p className="text-muted-foreground">
              Discover our most popular authentic sports jerseys
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg border border-border animate-pulse">
                  <div className="w-full h-64 bg-muted rounded-t-lg"></div>
                  <div className="p-6">
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-3 bg-muted rounded mb-4 w-2/3"></div>
                    <div className="flex justify-between items-center">
                      <div className="h-6 bg-muted rounded w-20"></div>
                      <div className="h-8 bg-muted rounded w-24"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-testid="grid-featured-products">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onBuyNow={onBuyNow}
                  onAddToCart={onAddToCart}
                  showAddToCart
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/products">
              <Button 
                size="lg" 
                className="px-8 py-3"
                data-testid="button-view-all"
              >
                View All Jerseys
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
