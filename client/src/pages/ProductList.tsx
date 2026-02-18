import { useState } from "react";
import { useLocation } from "wouter";
import { useProducts, useCategories } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductList() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const categoryIdParam = searchParams.get("categoryId");
  const searchParam = searchParams.get("search");

  const [search, setSearch] = useState(searchParam || "");
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(
    categoryIdParam ? Number(categoryIdParam) : undefined
  );

  const { data: products, isLoading } = useProducts(selectedCategory, search);
  const { data: categories } = useCategories();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Update URL logic could go here
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory(undefined);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 space-y-8 flex-shrink-0">
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Search</h3>
            <form onSubmit={handleSearch} className="relative">
              <Input 
                placeholder="Search products..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 rounded-xl bg-background"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </form>
          </div>

          <div>
            <h3 className="font-display font-bold text-xl mb-4">Categories</h3>
            <div className="space-y-2">
              <Button
                variant={selectedCategory === undefined ? "secondary" : "ghost"}
                className="w-full justify-start rounded-xl"
                onClick={() => setSelectedCategory(undefined)}
              >
                All Products
              </Button>
              {categories?.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "secondary" : "ghost"}
                  className="w-full justify-start rounded-xl"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
          
          {(search || selectedCategory) && (
            <Button 
              variant="outline" 
              onClick={clearFilters}
              className="w-full rounded-xl border-dashed"
            >
              <X className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          )}
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-3xl font-bold font-display">
              {selectedCategory 
                ? categories?.find(c => c.id === selectedCategory)?.name 
                : "All Products"
              }
            </h1>
            <p className="text-muted-foreground mt-1">
              {products?.length || 0} items found
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-[400px] rounded-2xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : products?.length === 0 ? (
            <div className="text-center py-20 bg-muted/30 rounded-3xl">
              <p className="text-xl font-medium text-muted-foreground">No products found.</p>
              <Button variant="link" onClick={clearFilters} className="mt-2">
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {products?.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    layout
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
