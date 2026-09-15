import { connectToDatabase } from "@/core/database";
import Product from "@/domain/models/product";
import Category from "@/domain/models/category";
import { DataSource, ProductData, CategoryData } from "./types";
import { MongoAdapter } from "./mongo.adapter";

interface TrayConfig {
  apiUrl: string;
  apiKey: string;
  storeId: string;
}

interface TrayProduct {
  id: number;
  name: string;
  reference: string;
  price: string;
  description: string;
  image: string;
  category_id: number;
  stock: number;
  active: string;
}

interface TrayCategory {
  id: number;
  name: string;
  parent_id: number | null;
}

interface TrayApiResponse {
  products?: TrayProduct[];
  categories?: TrayCategory[];
  [key: string]: unknown;
}

interface RawMongoProduct {
  _id?: { toString(): string };
  name?: string;
  sku?: string;
  price?: number;
  description?: string;
  imageUrl?: string;
  isHighlight?: boolean;
  categoryId?: {
    _id?: { toString(): string };
    name?: string;
  };
  specs?: Record<string, string>;
  createdAt?: Date;
  updatedAt?: Date;
}

interface RawMongoCategory {
  _id?: { toString(): string };
  name?: string;
  iconName?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class TrayAdapter implements DataSource {
  private config: TrayConfig;
  private mongoAdapter: MongoAdapter;

  constructor() {
    this.config = {
      apiUrl: process.env.TRAY_API_URL || "",
      apiKey: process.env.TRAY_API_KEY || "",
      storeId: process.env.TRAY_STORE_ID || "",
    };

    if (!this.config.apiUrl || !this.config.apiKey) {
      console.warn("[TrayAdapter] Configurações da Tray não encontradas. Usando cache local.");
    }

    this.mongoAdapter = new MongoAdapter();
  }

  private async fetchTrayApi(endpoint: string): Promise<TrayApiResponse> {
    if (!this.config.apiUrl || !this.config.apiKey) {
      throw new Error("Tray API não configurada");
    }

    const url = `${this.config.apiUrl}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        "Access-Token": this.config.apiKey,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Tray API error: ${response.status}`);
    }

    return response.json();
  }

  async getProducts(): Promise<ProductData[]> {
    try {
      const data = await this.fetchTrayApi("/products");
      const products = Array.isArray(data) ? data as TrayProduct[] : (data.products ?? []) as TrayProduct[];
      
      return products
        .filter((p: TrayProduct) => p.active === "1")
        .map((product: TrayProduct) => this.mapProduct(product));
    } catch (error) {
      console.error("[TrayAdapter] Erro ao buscar produtos da Tray:", error);
      return this.getProductsFromCache();
    }
  }

  async getProductById(id: string): Promise<ProductData | null> {
    try {
      const data = await this.fetchTrayApi(`/products/${id}`);
      const product = Array.isArray(data) ? data[0] as TrayProduct | undefined : data as unknown as TrayProduct | undefined;
      return product ? this.mapProduct(product) : null;
    } catch (error) {
      console.error("[TrayAdapter] Erro ao buscar produto da Tray:", error);
      return this.getProductFromCache(id);
    }
  }

  async getProductBySku(sku: string): Promise<ProductData | null> {
    try {
      const data = await this.fetchTrayApi(`/products?reference=${sku}`);
      const products = Array.isArray(data) ? data as TrayProduct[] : (data.products ?? []) as TrayProduct[];
      return products.length > 0 ? this.mapProduct(products[0]) : null;
    } catch (error) {
      console.error("[TrayAdapter] Erro ao buscar produto por SKU da Tray:", error);
      return this.getProductFromCacheBySku(sku);
    }
  }

  async searchProducts(query: string, category?: string): Promise<ProductData[]> {
    try {
      let endpoint = `/products?search=${encodeURIComponent(query)}`;
      if (category) {
        endpoint += `&category=${encodeURIComponent(category)}`;
      }
      
      const data = await this.fetchTrayApi(endpoint);
      const products = Array.isArray(data) ? data as TrayProduct[] : (data.products ?? []) as TrayProduct[];
      
      return products
        .filter((p: TrayProduct) => p.active === "1")
        .map((product: TrayProduct) => this.mapProduct(product));
    } catch (error) {
      console.error("[TrayAdapter] Erro ao buscar produtos na Tray:", error);
      return this.searchProductsFromCache(query, category);
    }
  }

  async getCategories(): Promise<CategoryData[]> {
    try {
      const data = await this.fetchTrayApi("/categories");
      const categories = Array.isArray(data) ? data as TrayCategory[] : (data.categories ?? []) as TrayCategory[];
      
      return categories.map((category: TrayCategory) => this.mapCategory(category));
    } catch (error) {
      console.error("[TrayAdapter] Erro ao buscar categorias da Tray:", error);
      return this.getCategoriesFromCache();
    }
  }

  async getCategoryById(id: string): Promise<CategoryData | null> {
    try {
      const data = await this.fetchTrayApi(`/categories/${id}`);
      const category = Array.isArray(data) ? data[0] as TrayCategory | undefined : data as unknown as TrayCategory | undefined;
      return category ? this.mapCategory(category) : null;
    } catch (error) {
      console.error("[TrayAdapter] Erro ao buscar categoria da Tray:", error);
      return this.getCategoryFromCache(id);
    }
  }

  async getCategoryByName(name: string): Promise<CategoryData | null> {
    try {
      const data = await this.fetchTrayApi(`/categories?name=${encodeURIComponent(name)}`);
      const categories = Array.isArray(data) ? data as TrayCategory[] : (data.categories ?? []) as TrayCategory[];
      return categories.length > 0 ? this.mapCategory(categories[0]) : null;
    } catch (error) {
      console.error("[TrayAdapter] Erro ao buscar categoria por nome da Tray:", error);
      return this.getCategoryFromCacheByName(name);
    }
  }

  async syncProducts(): Promise<{ imported: number; updated: number; errors: number }> {
    await connectToDatabase();
    
    let imported = 0;
    let updated = 0;
    let errors = 0;

    try {
      const trayProducts = await this.getAllTrayProducts();
      const trayCategories = await this.getAllTrayCategories();

      for (const trayCategory of trayCategories) {
        try {
          await Category.findOneAndUpdate(
            { name: trayCategory.name },
            {
              name: trayCategory.name,
              iconName: this.getCategoryIcon(trayCategory.name),
            },
            { upsert: true, new: true }
          );
        } catch (error) {
          console.error(`[TrayAdapter] Erro ao sincronizar categoria ${trayCategory.name}:`, error);
          errors++;
        }
      }

      for (const trayProduct of trayProducts) {
        try {
          const category = await Category.findOne({ 
            name: { $regex: this.getCategoryNameFromId(trayProduct.category_id, trayCategories), $options: "i" } 
          });

          const productData = {
            name: trayProduct.name,
            sku: trayProduct.reference || `TRAY-${trayProduct.id}`,
            price: parseFloat(trayProduct.price) || 0,
            description: trayProduct.description || "",
            imageUrl: trayProduct.image || "",
            isHighlight: false,
            categoryId: category?._id,
            specs: {},
          };

          const existingProduct = await Product.findOne({ 
            $or: [
              { sku: productData.sku },
              { name: trayProduct.name }
            ]
          });

          if (existingProduct) {
            await Product.findByIdAndUpdate(existingProduct._id, productData);
            updated++;
          } else {
            await Product.create(productData);
            imported++;
          }
        } catch (error) {
          console.error(`[TrayAdapter] Erro ao sincronizar produto ${trayProduct.name}:`, error);
          errors++;
        }
      }

      return { imported, updated, errors };
    } catch (error) {
      console.error("[TrayAdapter] Erro geral na sincronização:", error);
      return { imported, updated, errors: errors + 1 };
    }
  }

  private async getAllTrayProducts(): Promise<TrayProduct[]> {
    const allProducts: TrayProduct[] = [];
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      try {
        const data = await this.fetchTrayApi(`/products?page=${page}&limit=100`);
        const products = Array.isArray(data) ? data as TrayProduct[] : (data.products ?? []) as TrayProduct[];
        
        if (products.length === 0) {
          hasMore = false;
        } else {
          allProducts.push(...products);
          page++;
        }
      } catch {
        hasMore = false;
      }
    }

    return allProducts;
  }

  private async getAllTrayCategories(): Promise<TrayCategory[]> {
    try {
      const data = await this.fetchTrayApi("/categories");
      return Array.isArray(data) ? data as TrayCategory[] : (data.categories ?? []) as TrayCategory[];
    } catch {
      return [];
    }
  }

  private async getProductsFromCache(): Promise<ProductData[]> {
    await connectToDatabase();
    const products = await Product.find()
      .populate("categoryId", "name iconName")
      .sort({ createdAt: -1 })
      .lean();
    
    return products.map(this.mapMongoProduct);
  }

  private async getProductFromCache(id: string): Promise<ProductData | null> {
    await connectToDatabase();
    const product = await Product.findById(id)
      .populate("categoryId", "name iconName")
      .lean();
    
    return product ? this.mapMongoProduct(product) : null;
  }

  private async getProductFromCacheBySku(sku: string): Promise<ProductData | null> {
    await connectToDatabase();
    const product = await Product.findOne({ sku })
      .populate("categoryId", "name iconName")
      .lean();
    
    return product ? this.mapMongoProduct(product) : null;
  }

  private async searchProductsFromCache(query: string, category?: string): Promise<ProductData[]> {
    await connectToDatabase();
    
    const filter: Record<string, unknown> = {};
    
    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { sku: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
      ];
    }
    
    if (category) {
      const categoryDoc = await Category.findOne({ name: { $regex: category, $options: "i" } }).lean();
      if (categoryDoc) {
        filter.categoryId = categoryDoc._id;
      }
    }
    
    const products = await Product.find(filter)
      .populate("categoryId", "name iconName")
      .sort({ createdAt: -1 })
      .lean();
    
    return products.map(this.mapMongoProduct);
  }

  private async getCategoriesFromCache(): Promise<CategoryData[]> {
    await connectToDatabase();
    const categories = await Category.find().sort({ name: 1 }).lean();
    return categories.map(this.mapMongoCategory);
  }

  private async getCategoryFromCache(id: string): Promise<CategoryData | null> {
    await connectToDatabase();
    const category = await Category.findById(id).lean();
    return category ? this.mapMongoCategory(category) : null;
  }

  private async getCategoryFromCacheByName(name: string): Promise<CategoryData | null> {
    await connectToDatabase();
    const category = await Category.findOne({ name: { $regex: name, $options: "i" } }).lean();
    return category ? this.mapMongoCategory(category) : null;
  }

  private mapProduct(product: TrayProduct): ProductData {
    return {
      id: product.id.toString(),
      name: product.name,
      sku: product.reference || `TRAY-${product.id}`,
      price: parseFloat(product.price) || 0,
      description: product.description,
      imageUrl: product.image,
      isHighlight: false,
      categoryId: product.category_id?.toString(),
      specs: {},
    };
  }

  private mapCategory(category: TrayCategory): CategoryData {
    return {
      id: category.id.toString(),
      name: category.name,
      iconName: this.getCategoryIcon(category.name),
    };
  }

  private mapMongoProduct(product: RawMongoProduct): ProductData {
    return {
      _id: product._id?.toString(),
      id: product._id?.toString(),
      name: product.name ?? "",
      sku: product.sku ?? "",
      price: product.price ?? 0,
      description: product.description,
      imageUrl: product.imageUrl,
      isHighlight: product.isHighlight,
      categoryId: product.categoryId?._id?.toString() || (typeof product.categoryId === "object" && product.categoryId !== null ? undefined : product.categoryId as string | undefined),
      categoryName: product.categoryId?.name,
      specs: product.specs,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }

  private mapMongoCategory(category: RawMongoCategory): CategoryData {
    return {
      _id: category._id?.toString(),
      id: category._id?.toString(),
      name: category.name ?? "",
      iconName: category.iconName,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    };
  }

  private getCategoryIcon(categoryName: string): string {
    const iconMap: Record<string, string> = {
      "fibra óptica": "Cable",
      "fibra": "Cable",
      "cabos": "Box",
      "cabo": "Box",
      "redes": "Router",
      "rede": "Router",
      "audiovisual": "MonitorSpeaker",
      "a/v": "MonitorSpeaker",
      "switch": "Router",
      "access point": "Wifi",
      "câmera": "Camera",
    };

    const lowerName = categoryName.toLowerCase();
    for (const [key, icon] of Object.entries(iconMap)) {
      if (lowerName.includes(key)) {
        return icon;
      }
    }
    return "Package";
  }

  private getCategoryNameFromId(categoryId: number, categories: TrayCategory[]): string {
    const category = categories.find(c => c.id === categoryId);
    return category?.name || "Sem Categoria";
  }
}
