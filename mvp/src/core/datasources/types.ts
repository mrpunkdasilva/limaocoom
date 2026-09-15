export interface ProductData {
  _id?: string;
  id?: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
  imageUrl?: string;
  isHighlight?: boolean;
  categoryId?: string;
  categoryName?: string;
  specs?: Record<string, string>;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CategoryData {
  _id?: string;
  id?: string;
  name: string;
  iconName?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DataSource {
  getProducts(): Promise<ProductData[]>;
  getProductById(id: string): Promise<ProductData | null>;
  getProductBySku(sku: string): Promise<ProductData | null>;
  searchProducts(query: string, category?: string): Promise<ProductData[]>;
  
  getCategories(): Promise<CategoryData[]>;
  getCategoryById(id: string): Promise<CategoryData | null>;
  getCategoryByName(name: string): Promise<CategoryData | null>;
  
  createProduct?(product: Omit<ProductData, '_id' | 'id' | 'createdAt' | 'updatedAt'>): Promise<ProductData>;
  updateProduct?(id: string, product: Partial<ProductData>): Promise<ProductData | null>;
  deleteProduct?(id: string): Promise<boolean>;
  
  createCategory?(category: Omit<CategoryData, '_id' | 'id' | 'createdAt' | 'updatedAt'>): Promise<CategoryData>;
  
  syncProducts?(): Promise<{ imported: number; updated: number; errors: number }>;
}
