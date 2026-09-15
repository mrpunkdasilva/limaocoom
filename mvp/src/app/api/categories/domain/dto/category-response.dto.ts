export interface CategoryResponseDto {
  id: string;
  name: string;
  iconName: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryListResponseDto {
  data: CategoryResponseDto[];
}

export interface CategorySingleResponseDto {
  data: CategoryResponseDto;
}

export interface CategoryMessageResponseDto {
  message: string;
  data?: CategoryResponseDto;
}

export interface CategoryErrorResponseDto {
  error: string;
}
