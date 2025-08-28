import { ProductRepository } from '../../domain/repository';
import { Product, ProductEntity } from '../../domain/product';
import { httpClient } from '../../../../core/http/client';
import { ProductDto } from '../../application/dtos';

export class ProductRepositoryHttp implements ProductRepository {
  constructor(private baseURL: string) {}

  private mapDtoToEntity(dto: ProductDto): Product {
    return new ProductEntity(
      dto.id,
      dto.name,
      dto.slug,
      dto.priceCents,
      dto.imageUrl,
      dto.description,
      dto.category,
      dto.inStock,
      new Date(dto.createdAt),
      new Date(dto.updatedAt)
    );
  }

  async list(): Promise<Product[]> {
    try {
      const response = await httpClient.get<ProductDto[]>(`${this.baseURL}/products`);
      return response.map(this.mapDtoToEntity);
    } catch (error) {
      console.error('Failed to fetch products from API:', error);
      throw new Error('Failed to fetch products from API');
    }
  }

  async getBySlug(slug: string): Promise<Product | null> {
    try {
      const response = await httpClient.get<ProductDto>(`${this.baseURL}/products/${slug}`);
      return this.mapDtoToEntity(response);
    } catch (error) {
      if (error instanceof Error && error.message.includes('404')) {
        return null;
      }
      console.error(`Failed to fetch product by slug ${slug}:`, error);
      throw new Error('Failed to fetch product from API');
    }
  }

  async getById(id: string): Promise<Product | null> {
    try {
      const response = await httpClient.get<ProductDto>(`${this.baseURL}/products/id/${id}`);
      return this.mapDtoToEntity(response);
    } catch (error) {
      if (error instanceof Error && error.message.includes('404')) {
        return null;
      }
      console.error(`Failed to fetch product by id ${id}:`, error);
      throw new Error('Failed to fetch product from API');
    }
  }

  async search(query: string): Promise<Product[]> {
    try {
      const response = await httpClient.get<ProductDto[]>(`${this.baseURL}/products/search?q=${encodeURIComponent(query)}`);
      return response.map(this.mapDtoToEntity);
    } catch (error) {
      console.error(`Failed to search products with query "${query}":`, error);
      throw new Error('Failed to search products from API');
    }
  }
}
