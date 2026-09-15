export interface CreateProductRequestDto {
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

export interface UpdateProductRequestDto {
  id: string;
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

export interface ProductQueryRequestDto {
  id?: string;
  sku?: string;
  q?: string;
  category?: string;
}
