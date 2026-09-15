export interface ProductResponseDto {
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

export interface ProductListResponseDto {
  data: ProductResponseDto[];
}

export interface ProductSingleResponseDto {
  data: ProductResponseDto;
}

export interface ProductMessageResponseDto {
  message: string;
  data?: ProductResponseDto;
}

export interface ProductErrorResponseDto {
  error: string;
}
