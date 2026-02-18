import { useCart, useUpdateCartItem, useRemoveCartItem, useClearCart } from "@/hooks/use-cart";
import { useCreateOrder } from "@/hooks/use-orders";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const { data: cartItems, isLoading } = useCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();
  const clearCart = useClearCart();
  const createOrder = useCreateOrder();

  const subtotal = cartItems?.reduce(
    (acc, item) => acc + Number(item.product.price) * item.quantity, 
    0
  ) || 0;

  if (isLoading) {
    return <div className="container mx-auto px-4 py-12 animate-pulse">Loading cart...</div>;
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold mb-4 font-display">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Button size="lg" asChild className="rounded-full px-8">
          <Link href="/products">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold font-display mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-end mb-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => clearCart.mutate()}
              disabled={clearCart.isPending}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              Clear Cart
            </Button>
          </div>
          
          <AnimatePresence>
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                className="flex gap-4 p-4 bg-card rounded-2xl border border-border/50 shadow-sm"
              >
                <div className="h-24 w-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                  <img 
                    src={item.product.imageUrl} 
                    alt={item.product.name} 
                    className="h-full w-full object-cover"
                  />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg font-display">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{item.product.description}</p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => removeItem.mutate(item.id)}
                      className="text-muted-foreground hover:text-destructive -mr-2 -mt-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border rounded-lg bg-background">
                      <button 
                        className="p-1 px-2 hover:bg-muted rounded-l-lg transition-colors"
                        onClick={() => updateItem.mutate({ id: item.id, quantity: Math.max(1, item.quantity - 1) })}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button 
                        className="p-1 px-2 hover:bg-muted rounded-r-lg transition-colors"
                        onClick={() => updateItem.mutate({ id: item.id, quantity: item.quantity + 1 })}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-bold text-lg">
                      ${(Number(item.product.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-lg sticky top-24">
            <h2 className="text-xl font-bold font-display mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>${(subtotal * 0.08).toFixed(2)}</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${(subtotal * 1.08).toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              className="w-full h-12 text-lg rounded-xl shadow-lg shadow-primary/25"
              onClick={() => createOrder.mutate()}
              disabled={createOrder.isPending}
            >
              {createOrder.isPending ? "Processing..." : "Checkout"}
              {!createOrder.isPending && <ArrowRight className="ml-2 w-5 h-5" />}
            </Button>
            
            <p className="text-xs text-center text-muted-foreground mt-4">
              Secure checkout powered by Replit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
