import { useRoute } from "wouter";
import { useProduct } from "@/hooks/use-products";
import { useAddToCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check, Shield, Truck } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const id = Number(params?.id);
  const { data: product, isLoading } = useProduct(id);
  const addToCart = useAddToCart();
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square bg-muted animate-pulse rounded-3xl" />
          <div className="space-y-6">
            <div className="h-10 bg-muted animate-pulse rounded-lg w-3/4" />
            <div className="h-4 bg-muted animate-pulse rounded w-1/4" />
            <div className="h-32 bg-muted animate-pulse rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart.mutate({ productId: product.id, quantity });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden bg-muted border border-border/50 shadow-lg"
        >
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover aspect-square"
          />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <h1 className="text-4xl font-extrabold font-display text-foreground tracking-tight mb-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-primary">
                ${Number(product.price).toFixed(2)}
              </span>
              {product.stock > 0 ? (
                <span className="inline-flex items-center text-sm font-medium text-green-600 bg-green-100 dark:bg-green-900/30 px-2.5 py-0.5 rounded-full">
                  <Check className="w-3 h-3 mr-1" />
                  In Stock
                </span>
              ) : (
                <span className="text-destructive font-medium bg-destructive/10 px-2.5 py-0.5 rounded-full text-sm">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <div className="p-6 bg-muted/30 rounded-2xl border border-border/50 space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Quantity</span>
              <div className="flex items-center border rounded-lg bg-background">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 hover:bg-muted rounded-l-lg transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-1 hover:bg-muted rounded-r-lg transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-lg font-bold rounded-xl shadow-xl shadow-primary/20"
              onClick={handleAddToCart}
              disabled={addToCart.isPending || product.stock === 0}
            >
              {addToCart.isPending ? "Adding..." : "Add to Cart"}
              {!addToCart.isPending && <ShoppingCart className="ml-2 w-5 h-5" />}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-background border shadow-sm">
              <Shield className="w-6 h-6 text-primary" />
              <div className="text-sm">
                <p className="font-bold">2 Year Warranty</p>
                <p className="text-muted-foreground">Full coverage</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-background border shadow-sm">
              <Truck className="w-6 h-6 text-primary" />
              <div className="text-sm">
                <p className="font-bold">Free Shipping</p>
                <p className="text-muted-foreground">On orders over $50</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
