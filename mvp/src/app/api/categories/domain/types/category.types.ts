export interface CategoryDomain {
  id: string;
  name: string;
  iconName: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCategoryData {
  name: string;
  iconName?: string;
}

export interface UpdateCategoryData {
  name?: string;
  iconName?: string;
}

export interface CategoryQueryParams {
  id?: string;
  name?: string;
}
