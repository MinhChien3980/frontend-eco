import { injectable, inject } from 'inversify';
import IUsecase from '@/shared/contracts/IUsecase';
import FlexibleResponse from '@/shared/responses/FlexibleResponse';
import ProductDTO from './ProductDTO';
import type IProductRepository from '../domain/repository';
import TYPES from '@/infrastructure/ioc/inversify.types';

/**
 * Get Products Use Case
 * Handles retrieval of products with pagination and filtering
 */
@injectable()
export class GetProductsUsecase implements IUsecase<{
  page: number;
  limit: number;
  filters?: {
    categoryId?: number;
    brandId?: number;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    featured?: boolean;
  };
}, FlexibleResponse<ProductDTO[]>> {
  
  constructor(
    @inject(TYPES.IProductRepository)
    private productRepository: IProductRepository
  ) {}

  async execute(input: {
    page: number;
    limit: number;
    filters?: Record<string, unknown>;
  }): Promise<FlexibleResponse<ProductDTO[]>> {
    try {
      const response = await this.productRepository.getProducts(
        input.page,
        input.limit,
        input.filters
      );

      if (response.isSuccess() && response.data) {
        const productDTOs = response.data.map(product => ProductDTO.fromEntity(product));
        return FlexibleResponse.successWithMeta(
          productDTOs,
          response.message,
          response.meta
        );
      }

      return FlexibleResponse.error('Failed to fetch products');
    } catch (error) {
      return FlexibleResponse.error(
        `Error fetching products: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }
}

/**
 * Get Product By Slug Use Case
 * Handles retrieval of a single product by its slug
 */
@injectable()
export class GetProductBySlugUsecase implements IUsecase<string, FlexibleResponse<ProductDTO>> {
  
  constructor(
    @inject(TYPES.IProductRepository)
    private productRepository: IProductRepository
  ) {}

  async execute(slug: string): Promise<FlexibleResponse<ProductDTO>> {
    try {
      if (!slug || slug.trim().length === 0) {
        return FlexibleResponse.error('Product slug is required');
      }

      const response = await this.productRepository.getProductBySlug(slug);

      if (response.isSuccess() && response.data) {
        const productDTO = ProductDTO.fromEntity(response.data);
        return FlexibleResponse.success(productDTO, response.message);
      }

      return FlexibleResponse.error('Product not found');
    } catch (error) {
      return FlexibleResponse.error(
        `Error fetching product: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }
}

/**
 * Search Products Use Case
 * Handles product search functionality
 */
@injectable()
export class SearchProductsUsecase implements IUsecase<{
  query: string;
  filters?: {
    categoryId?: number;
    brandId?: number;
    minPrice?: number;
    maxPrice?: number;
  };
}, FlexibleResponse<ProductDTO[]>> {
  
  constructor(
    @inject(TYPES.IProductRepository)
    private productRepository: IProductRepository
  ) {}

  async execute(input: {
    query: string;
    filters?: Record<string, unknown>;
  }): Promise<FlexibleResponse<ProductDTO[]>> {
    try {
      if (!input.query || input.query.trim().length === 0) {
        return FlexibleResponse.error('Search query is required');
      }

      const response = await this.productRepository.searchProducts(
        input.query,
        input.filters
      );

      if (response.isSuccess() && response.data) {
        const productDTOs = response.data.map(product => ProductDTO.fromEntity(product));
        return FlexibleResponse.success(productDTOs, response.message);
      }

      return FlexibleResponse.error('No products found');
    } catch (error) {
      return FlexibleResponse.error(
        `Error searching products: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }
}

/**
 * Get Featured Products Use Case
 * Handles retrieval of featured products
 */
@injectable()
export class GetFeaturedProductsUsecase implements IUsecase<number | undefined, FlexibleResponse<ProductDTO[]>> {
  
  constructor(
    @inject(TYPES.IProductRepository)
    private productRepository: IProductRepository
  ) {}

  async execute(limit?: number): Promise<FlexibleResponse<ProductDTO[]>> {
    try {
      const response = await this.productRepository.getFeaturedProducts(limit);

      if (response.isSuccess() && response.data) {
        const productDTOs = response.data.map(product => ProductDTO.fromEntity(product));
        return FlexibleResponse.success(productDTOs, response.message);
      }

      return FlexibleResponse.error('No featured products found');
    } catch (error) {
      return FlexibleResponse.error(
        `Error fetching featured products: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }
}