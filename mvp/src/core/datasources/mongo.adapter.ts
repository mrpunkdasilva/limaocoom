import { connectToDatabase } from "@/core/database";
import Product from "@/domain/models/product";
import Category from "@/domain/models/category";
import { DataSource, ProductData, CategoryData } from "./types";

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

export class MongoAdapter implements DataSource {
  private async ensureConnection() {
    await connectToDatabase();
  }

  async getProducts(): Promise<ProductData[]> {
    await this.ensureConnection();
    const products = await Product.find()
      .populate("categoryId", "name iconName")
      .sort({ createdAt: -1 })
      .lean();
    
    return products.map(this.mapProduct);
  }

  async getProductById(id: string): Promise<ProductData | null> {
    await this.ensureConnection();
    const product = await Product.findById(id)
      .populate("categoryId", "name iconName")
      .lean();
    
    return product ? this.mapProduct(product) : null;
  }

  async getProductBySku(sku: string): Promise<ProductData | null> {
    await this.ensureConnection();
    const product = await Product.findOne({ sku })
      .populate("categoryId", "name iconName")
      .lean();
    
    return product ? this.mapProduct(product) : null;
  }

  async searchProducts(query: string, category?: string): Promise<ProductData[]> {
    await this.ensureConnection();
    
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
    
    return products.map(this.mapProduct);
  }

  async getCategories(): Promise<CategoryData[]> {
    await this.ensureConnection();
    const categories = await Category.find().sort({ name: 1 }).lean();
    return categories.map(this.mapCategory);
  }

  async getCategoryById(id: string): Promise<CategoryData | null> {
    await this.ensureConnection();
    const category = await Category.findById(id).lean();
    return category ? this.mapCategory(category) : null;
  }

  async getCategoryByName(name: string): Promise<CategoryData | null> {
    await this.ensureConnection();
    const category = await Category.findOne({ name: { $regex: name, $options: "i" } }).lean();
    return category ? this.mapCategory(category) : null;
  }

  async createProduct(product: Omit<ProductData, '_id' | 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductData> {
    await this.ensureConnection();
    
    let categoryId = product.categoryId;
    if (!categoryId && product.categoryName) {
      const category = await Category.findOne({ name: { $regex: product.categoryName, $options: "i" } }).lean();
      if (category) {
        categoryId = category._id.toString();
      }
    }
    
    const created = await Product.create({
      name: product.name,
      sku: product.sku,
      price: product.price,
      description: product.description || "",
      imageUrl: product.imageUrl || "",
      isHighlight: product.isHighlight || false,
      categoryId: categoryId || "",
      specs: product.specs || {},
    });
    
    const populated = await Product.findById(created._id)
      .populate("categoryId", "name iconName")
      .lean();
    
    return this.mapProduct(populated!);
  }

  async updateProduct(id: string, product: Partial<ProductData>): Promise<ProductData | null> {
    await this.ensureConnection();
    
    const updateData: Record<string, unknown> = { ...product };
    delete updateData._id;
    delete updateData.id;
    delete updateData.createdAt;
    delete updateData.updatedAt;
    
    if (product.categoryName && !product.categoryId) {
      const category = await Category.findOne({ name: { $regex: product.categoryName, $options: "i" } }).lean();
      if (category) {
        updateData.categoryId = category._id;
      }
      delete updateData.categoryName;
    }
    
    const updated = await Product.findByIdAndUpdate(id, updateData, { new: true })
      .populate("categoryId", "name iconName")
      .lean();
    
    return updated ? this.mapProduct(updated) : null;
  }

  async deleteProduct(id: string): Promise<boolean> {
    await this.ensureConnection();
    const result = await Product.findByIdAndDelete(id);
    return result !== null;
  }

  async createCategory(category: Omit<CategoryData, '_id' | 'id' | 'createdAt' | 'updatedAt'>): Promise<CategoryData> {
    await this.ensureConnection();
    const created = await Category.create(category);
    return this.mapCategory(created.toObject());
  }

  private mapProduct(product: RawMongoProduct): ProductData {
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

  private mapCategory(category: RawMongoCategory): CategoryData {
    return {
      _id: category._id?.toString(),
      id: category._id?.toString(),
      name: category.name ?? "",
      iconName: category.iconName,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    };
  }
}
