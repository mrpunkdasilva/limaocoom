export interface CreateCategoryRequestDto {
  name: string;
  iconName?: string;
}

export interface UpdateCategoryRequestDto {
  id: string;
  name?: string;
  iconName?: string;
}

export interface CategoryQueryRequestDto {
  id?: string;
  name?: string;
}
