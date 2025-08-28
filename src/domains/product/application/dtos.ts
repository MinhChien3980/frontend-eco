export interface ProductDto {
  id: string;
  name: string;
  slug: string;
  priceCents: number;
  imageUrl?: string;
  description?: string;
  category?: string;
  inStock: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductListResponse {
  products: ProductDto[];
  total: number;
}

export interface ProductSearchRequest {
  query: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

export interface ProductSearchResponse {
  products: ProductDto[];
  total: number;
  query: string;
}
