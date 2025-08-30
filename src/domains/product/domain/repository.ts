import Product from '@/shared/entities/Product';
import FlexibleResponse from '@/shared/responses/FlexibleResponse';

/**
 * Product Repository Interface
 * Defines contract for product data access operations
 */
export default interface IProductRepository {
  /**
   * Get all products with pagination
   * @param page - Page number
   * @param limit - Number of items per page
   * @param filters - Optional filters
   */
  getProducts(
    page: number,
    limit: number,
    filters?: {
      categoryId?: number;
      brandId?: number;
      minPrice?: number;
      maxPrice?: number;
      search?: string;
      featured?: boolean;
    }
  ): Promise<FlexibleResponse<Product[]>>;

  /**
   * Get product by slug
   * @param slug - Product slug
   */
  getProductBySlug(slug: string): Promise<FlexibleResponse<Product>>;

  /**
   * Get product by ID
   * @param id - Product ID
   */
  getProductById(id: number): Promise<FlexibleResponse<Product>>;

  /**
   * Search products
   * @param query - Search query
   * @param filters - Optional filters
   */
  searchProducts(
    query: string,
    filters?: {
      categoryId?: number;
      brandId?: number;
      minPrice?: number;
      maxPrice?: number;
    }
  ): Promise<FlexibleResponse<Product[]>>;

  /**
   * Get featured products
   * @param limit - Number of products to return
   */
  getFeaturedProducts(limit?: number): Promise<FlexibleResponse<Product[]>>;

  /**
   * Get related products
   * @param productId - Product ID
   * @param limit - Number of products to return
   */
  getRelatedProducts(productId: number, limit?: number): Promise<FlexibleResponse<Product[]>>;

  /**
   * Get products by category
   * @param categoryId - Category ID
   * @param page - Page number
   * @param limit - Number of items per page
   */
  getProductsByCategory(
    categoryId: number,
    page: number,
    limit: number
  ): Promise<FlexibleResponse<Product[]>>;

  /**
   * Get products by brand
   * @param brandId - Brand ID
   * @param page - Page number
   * @param limit - Number of items per page
   */
  getProductsByBrand(
    brandId: number,
    page: number,
    limit: number
  ): Promise<FlexibleResponse<Product[]>>;
}