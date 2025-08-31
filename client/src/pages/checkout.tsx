import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Product } from "@shared/schema";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface CheckoutFormProps {
  product: Product;
  amount: number;
}

const CheckoutForm = ({ product, amount }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements || isProcessing) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/success?product=${product.id}`,
        },
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="form-checkout">
      <PaymentElement />
      <Button 
        type="submit" 
        className="w-full" 
        disabled={!stripe || isProcessing}
        data-testid="button-pay"
      >
        {isProcessing ? "Processing..." : `Pay $${amount.toFixed(2)}`}
      </Button>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [product, setProduct] = useState<Product | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Get product from URL params or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const productData = urlParams.get('product');
    
    if (!productData) {
      setLocation('/products');
      return;
    }

    try {
      const parsedProduct = JSON.parse(decodeURIComponent(productData));
      setProduct(parsedProduct);

      // Create PaymentIntent
      apiRequest("POST", "/api/create-payment-intent", { 
        amount: parseFloat(parsedProduct.price),
        productId: parsedProduct.id,
        userId: user?.id
      })
        .then((res) => res.json())
        .then((data) => {
          setClientSecret(data.clientSecret);
        })
        .catch((error) => {
          toast({
            title: "Checkout Error",
            description: "Failed to initialize payment. Please try again.",
            variant: "destructive",
          });
          setLocation('/products');
        });
    } catch (error) {
      toast({
        title: "Invalid Product",
        description: "Product information is invalid.",
        variant: "destructive",
      });
      setLocation('/products');
    }
  }, [user, toast, setLocation]);

  if (!clientSecret || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="loading-checkout">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:px-6 lg:px-8" data-testid="page-checkout">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="text-order-summary-title">Order Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src={product.imageUrl} 
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg"
                data-testid={`img-checkout-product-${product.id}`}
              />
              <div>
                <h3 className="font-semibold" data-testid="text-checkout-product-name">{product.name}</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-checkout-product-team">{product.team}</p>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span>Subtotal:</span>
                <span data-testid="text-subtotal">${product.price}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Shipping:</span>
                <span className="text-green-600" data-testid="text-shipping">Free</span>
              </div>
              <div className="flex justify-between items-center font-semibold text-lg border-t pt-2 mt-2">
                <span>Total:</span>
                <span data-testid="text-total">${product.price}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Form */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="text-payment-title">Payment Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm product={product} amount={parseFloat(product.price)} />
            </Elements>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
