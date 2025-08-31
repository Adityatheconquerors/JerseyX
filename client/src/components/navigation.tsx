import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Shirt, Menu, X, User } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { AuthModal } from "./auth-modal";

interface NavigationProps {
  cartItemCount?: number;
}

export function Navigation({ cartItemCount = 0 }: NavigationProps) {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const [location] = useLocation();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <>
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center" data-testid="link-home">
              <h1 className="text-2xl font-bold text-primary">JerseyHub</h1>
              <Shirt className="ml-2 text-accent" size={24} />
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link 
                href="/" 
                className={`transition-colors ${location === '/' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                data-testid="link-home-nav"
              >
                Home
              </Link>
              <Link 
                href="/products" 
                className={`transition-colors ${location === '/products' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                data-testid="link-products"
              >
                Jerseys
              </Link>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Teams</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Sale</a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors" data-testid="button-cart">
                <ShoppingCart size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center" data-testid="text-cart-count">
                    {cartItemCount}
                  </span>
                )}
              </button>

              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground hidden sm:block" data-testid="text-username">
                    Welcome, {user.fullName}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSignOut}
                    data-testid="button-signout"
                  >
                    <User size={16} className="mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => setIsAuthModalOpen(true)}
                  data-testid="button-signin"
                >
                  Sign In
                </Button>
              )}

              <button 
                className="md:hidden text-muted-foreground"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4">
              <div className="flex flex-col space-y-2">
                <Link href="/" className="py-2 text-muted-foreground hover:text-foreground" data-testid="link-home-mobile">
                  Home
                </Link>
                <Link href="/products" className="py-2 text-muted-foreground hover:text-foreground" data-testid="link-products-mobile">
                  Jerseys
                </Link>
                <a href="#" className="py-2 text-muted-foreground hover:text-foreground">Teams</a>
                <a href="#" className="py-2 text-muted-foreground hover:text-foreground">Sale</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  );
}
