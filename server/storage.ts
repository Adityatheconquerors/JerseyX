import { type User, type InsertUser, type Product, type InsertProduct, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Product methods
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Order methods
  createOrder(order: InsertOrder): Promise<Order>;
  getOrdersByUser(userId: string): Promise<Order[]>;
  updateOrderStatus(orderId: string, status: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.orders = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Lakers Home Jersey",
        description: "Authentic NBA jersey with premium stitching",
        price: "129.99",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "basketball",
        team: "Los Angeles Lakers",
        league: "NBA",
        inStock: true,
      },
      {
        name: "Patriots Away Jersey",
        description: "Official NFL replica with team branding",
        price: "109.99",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "football",
        team: "New England Patriots",
        league: "NFL",
        inStock: true,
      },
      {
        name: "Manchester United Home",
        description: "Premier League official jersey",
        price: "94.99",
        imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "soccer",
        team: "Manchester United",
        league: "Premier League",
        inStock: true,
      },
      {
        name: "Cowboys Home Jersey",
        description: "Official NFL merchandise",
        price: "119.99",
        imageUrl: "https://images.unsplash.com/photo-1577212017184-80cc0da11082?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "football",
        team: "Dallas Cowboys",
        league: "NFL",
        inStock: true,
      },
      {
        name: "Warriors Away Jersey",
        description: "NBA authentic jersey",
        price: "134.99",
        imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "basketball",
        team: "Golden State Warriors",
        league: "NBA",
        inStock: true,
      },
      {
        name: "Real Madrid Home",
        description: "La Liga official jersey",
        price: "89.99",
        imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "soccer",
        team: "Real Madrid",
        league: "La Liga",
        inStock: true,
      },
      {
        name: "Yankees Classic",
        description: "MLB replica jersey",
        price: "99.99",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "baseball",
        team: "New York Yankees",
        league: "MLB",
        inStock: true,
      },
      {
        name: "Celtics Home Jersey",
        description: "NBA championship edition",
        price: "139.99",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
        category: "basketball",
        team: "Boston Celtics",
        league: "NBA",
        inStock: true,
      },
    ];

    sampleProducts.forEach(product => {
      const id = randomUUID();
      const fullProduct: Product = { ...product, id, createdAt: new Date(), inStock: product.inStock ?? true };
      this.products.set(id, fullProduct);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  // Product methods
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category,
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id, createdAt: new Date(), inStock: insertProduct.inStock ?? true };
    this.products.set(id, product);
    return product;
  }

  // Order methods
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      createdAt: new Date(),
      status: insertOrder.status ?? "pending",
      quantity: insertOrder.quantity ?? 1,
      userId: insertOrder.userId ?? null,
      stripePaymentIntentId: insertOrder.stripePaymentIntentId ?? null
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrdersByUser(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.userId === userId,
    );
  }

  async updateOrderStatus(orderId: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(orderId);
    if (order) {
      order.status = status;
      this.orders.set(orderId, order);
    }
    return order;
  }
}

export const storage = new MemStorage();
