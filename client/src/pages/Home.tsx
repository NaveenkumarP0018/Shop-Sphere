import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  const { data: featuredProducts, isLoading } = useProducts();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-20 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-center space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl xl:text-7xl font-display">
                  Elevate Your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Lifestyle</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-[600px]">
                  Discover our curated collection of premium products designed to enhance your everyday life. Quality meets style.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg shadow-xl shadow-primary/20" asChild>
                  <Link href="/products">
                    Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg bg-background/50 backdrop-blur-sm" asChild>
                  <Link href="/products?category=new">New Arrivals</Link>
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
                <div className="flex flex-col items-center sm:items-start">
                  <span className="font-bold text-2xl font-display">2k+</span>
                  <span className="text-sm text-muted-foreground">Products</span>
                </div>
                <div className="flex flex-col items-center sm:items-start">
                  <span className="font-bold text-2xl font-display">50k+</span>
                  <span className="text-sm text-muted-foreground">Customers</span>
                </div>
                <div className="flex flex-col items-center sm:items-start">
                  <span className="font-bold text-2xl font-display">4.9</span>
                  <span className="text-sm text-muted-foreground">Rating</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:h-[600px] w-full"
            >
              {/* Abstract decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/10 to-accent/10 rounded-full blur-3xl" />
              
              {/* Hero image - living room interior */}
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000"
                alt="Modern Interior"
                className="relative rounded-3xl shadow-2xl object-cover w-full h-full border border-white/20"
              />
              
              {/* Floating cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-card p-4 rounded-2xl shadow-xl border border-border/50 hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Premium Quality</p>
                    <p className="text-xs text-muted-foreground">Certified Products</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-6 -right-6 bg-white dark:bg-card p-4 rounded-2xl shadow-xl border border-border/50 hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Fast Delivery</p>
                    <p className="text-xs text-muted-foreground">Worldwide Shipping</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold font-display mb-2">Featured Collection</h2>
              <p className="text-muted-foreground">Handpicked favorites just for you.</p>
            </div>
            <Link href="/products" className="text-primary font-medium hover:underline flex items-center">
              View All <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-[350px] rounded-2xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts?.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border border-border/50 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Best Quality</h3>
              <p className="text-muted-foreground">We partner directly with manufacturers to ensure every product meets our rigorous standards.</p>
            </div>
            <div className="bg-card p-8 rounded-2xl border border-border/50 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Payment</h3>
              <p className="text-muted-foreground">Your security is our priority. We use top-tier encryption for all transactions.</p>
            </div>
            <div className="bg-card p-8 rounded-2xl border border-border/50 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-600 mb-6">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Free Shipping</h3>
              <p className="text-muted-foreground">Enjoy free shipping on all orders over $50. Track your package every step of the way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden bg-primary px-6 py-16 md:px-16 md:py-24 text-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold text-white font-display">Ready to start shopping?</h2>
              <p className="text-primary-foreground/80 text-lg md:text-xl">
                Join thousands of satisfied customers and transform your lifestyle today.
              </p>
              <Button size="lg" variant="secondary" className="rounded-full px-8 h-12 font-bold" asChild>
                <Link href="/products">Explore Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 border-t mt-auto">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 Storefront Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
