export interface ProductDomain {
  id: string;
  name: string;
  sku: string;
  price: number;
  description: string;
  imageUrl: string;
  isHighlight: boolean;
  categoryId: string;
  categoryName?: string;
  specs: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProductData {
  name: string;
  sku: string;
  price: number;
  description?: string;
  imageUrl?: string;
  isHighlight?: boolean;
  categoryId?: string;
  categoryName?: string;
  specs?: Record<string, string>;
}

export interface UpdateProductData {
  name?: string;
  sku?: string;
  price?: number;
  description?: string;
  imageUrl?: string;
  isHighlight?: boolean;
  categoryId?: string;
  categoryName?: string;
  specs?: Record<string, string>;
}

export interface ProductQueryParams {
  id?: string;
  sku?: string;
  q?: string;
  category?: string;
}
