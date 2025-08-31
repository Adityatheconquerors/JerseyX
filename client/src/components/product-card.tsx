import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { type Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onBuyNow: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  showAddToCart?: boolean;
}

export function ProductCard({ product, onBuyNow, onAddToCart, showAddToCart = false }: ProductCardProps) {
  return (
    <Card className="product-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1" data-testid={`card-product-${product.id}`}>
      <div className="aspect-square overflow-hidden rounded-t-lg">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-product-${product.id}`}
        />
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold mb-2" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3" data-testid={`text-product-description-${product.id}`}>
          {product.description}
        </p>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
              ${product.price}
            </span>
            <span className="text-sm text-muted-foreground" data-testid={`text-product-league-${product.id}`}>
              {product.league}
            </span>
          </div>
          <div className="flex gap-2">
            {showAddToCart && onAddToCart && (
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => onAddToCart(product)}
                data-testid={`button-add-cart-${product.id}`}
              >
                Add to Cart
              </Button>
            )}
            <Button 
              className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => onBuyNow(product)}
              data-testid={`button-buy-now-${product.id}`}
            >
              Buy Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
