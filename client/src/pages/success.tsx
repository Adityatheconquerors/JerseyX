import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { type Product } from "@shared/schema";

export default function Success() {
  const [product, setProduct] = useState<Product | null>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('product');
    
    if (productId) {
      // In a real app, you'd fetch the product by ID
      // For now, we'll get it from localStorage if available
      const checkoutProduct = localStorage.getItem('checkout_product');
      if (checkoutProduct) {
        try {
          setProduct(JSON.parse(checkoutProduct));
          localStorage.removeItem('checkout_product');
        } catch (error) {
          console.error('Error parsing checkout product:', error);
        }
      }
    }
  }, []);

  const orderNumber = `JH-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
  const orderDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  const deliveryDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center" data-testid="page-success">
      <Card className="p-8">
        <CardContent className="p-0">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" data-testid="icon-success" />
          </div>
          
          <h1 className="text-3xl font-bold mb-4" data-testid="text-success-title">
            Order Successful!
          </h1>
          <p className="text-muted-foreground mb-6" data-testid="text-success-message">
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>
          
          <div className="bg-muted/30 rounded-lg p-6 mb-6 text-left">
            <h3 className="font-semibold mb-4" data-testid="text-order-details-title">Order Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Order #:</span>
                <span className="font-mono" data-testid="text-order-number">{orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span data-testid="text-order-date">{orderDate}</span>
              </div>
              {product && (
                <>
                  <div className="flex justify-between">
                    <span>Item:</span>
                    <span data-testid="text-order-item">{product.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total:</span>
                    <span className="font-semibold" data-testid="text-order-total">${product.price}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between">
                <span>Estimated Delivery:</span>
                <span data-testid="text-delivery-date">{deliveryDate}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button className="w-full sm:w-auto" data-testid="button-continue-shopping">
                Continue Shopping
              </Button>
            </Link>
            <Button 
              variant="outline" 
              className="w-full sm:w-auto"
              data-testid="button-track-order"
            >
              Track Order
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
