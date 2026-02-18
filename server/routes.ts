import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./replit_integrations/auth";
import { registerAuthRoutes } from "./replit_integrations/auth";
import { db } from "./db";
import { products, categories } from "@shared/schema";
import { eq } from "drizzle-orm";

async function seedDatabase() {
  const existingCategories = await db.select().from(categories);
  if (existingCategories.length === 0) {
    const cats = await db.insert(categories).values([
      { name: "Electronics", slug: "electronics" },
      { name: "Clothing", slug: "clothing" },
      { name: "Home & Garden", slug: "home-garden" },
      { name: "Sports", slug: "sports" },
    ]).returning();

    const electronicsId = cats.find(c => c.slug === "electronics")!.id;
    const clothingId = cats.find(c => c.slug === "clothing")!.id;
    const homeId = cats.find(c => c.slug === "home-garden")!.id;

    await db.insert(products).values([
      {
        name: "Wireless Headphones",
        description: "Premium noise-canceling wireless headphones with 30-hour battery life and crystal clear sound.",
        price: "199.99",
        categoryId: electronicsId,
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        stock: 50
      },
      {
        name: "Smart Watch Series 5",
        description: "Advanced health monitoring, GPS tracking, and seamless connectivity in a sleek design.",
        price: "299.99",
        categoryId: electronicsId,
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        stock: 30
      },
      {
        name: "Minimalist Leather Backpack",
        description: "Handcrafted genuine leather backpack with laptop compartment and ergonomic straps.",
        price: "129.99",
        categoryId: clothingId,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
        stock: 20
      },
      {
        name: "Ceramic Coffee Set",
        description: "Artisanal ceramic coffee set including 4 mugs and a matching pour-over dripper.",
        price: "89.99",
        categoryId: homeId,
        imageUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80",
        stock: 15
      },
      {
        name: "Running Shoes Pro",
        description: "Lightweight, breathable running shoes designed for marathon performance.",
        price: "149.99",
        categoryId: clothingId,
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        stock: 40
      },
      {
        name: "Mechanical Keyboard",
        description: "RGB backlit mechanical keyboard with hot-swappable switches for the ultimate typing experience.",
        price: "159.99",
        categoryId: electronicsId,
        imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=800&q=80",
        stock: 25
      }
    ]);
    console.log("Database seeded successfully!");
  }
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  await setupAuth(app);
  registerAuthRoutes(app);
  
  // Seed database on startup
  seedDatabase().catch(console.error);

  app.get("/api/products", async (req, res) => {
    const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
    const products = await storage.getProducts(categoryId);
    res.json(products);
  });

  app.get("/api/products/:id", async (req, res) => {
    const id = Number(req.params.id);
    const product = await storage.getProduct(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  app.get("/api/categories", async (req, res) => {
    const categories = await storage.getCategories();
    res.json(categories);
  });

  app.get("/api/cart", async (req, res) => {
    if (!req.isAuthenticated()) return res.json([]);
    const userId = (req.user as any).id; // Replit Auth ID
    const items = await storage.getCartItems(userId);
    res.json(items);
  });

  app.post("/api/cart", async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const userId = (req.user as any).id;
    const { productId, quantity } = req.body;
    const item = await storage.addToCart(userId, productId, quantity || 1);
    res.json(item);
  });

  app.patch("/api/cart/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const { quantity } = req.body;
    const item = await storage.updateCartItem(Number(req.params.id), quantity);
    res.json(item);
  });

  app.delete("/api/cart/:id", async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    await storage.removeFromCart(Number(req.params.id));
    res.sendStatus(204);
  });

  app.post("/api/orders", async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const userId = (req.user as any).id;

    // Get cart items to create order
    const cartItems = await storage.getCartItems(userId);
    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const totalAmount = cartItems.reduce((sum, item) => sum + (Number(item.product.price) * item.quantity), 0);
    const orderItems = cartItems.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
      price: Number(item.product.price)
    }));

    const order = await storage.createOrder(userId, totalAmount, orderItems);
    await storage.clearCart(userId);

    res.status(201).json(order);
  });

  app.get("/api/orders", async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const userId = (req.user as any).id;
    const orders = await storage.getOrders(userId);
    res.json(orders);
  });

  return httpServer;
}
