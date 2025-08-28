import { ProductRepository } from '../domain/repository';
import { Product } from '../domain/product';

export const getProducts = (repo: ProductRepository) => async (): Promise<Product[]> => {
  try {
    return await repo.list();
  } catch (error) {
    console.error('Failed to get products:', error);
    throw new Error('Failed to fetch products');
  }
};

export const getProductBySlug = (repo: ProductRepository) => async (slug: string): Promise<Product | null> => {
  try {
    return await repo.getBySlug(slug);
  } catch (error) {
    console.error(`Failed to get product by slug ${slug}:`, error);
    throw new Error('Failed to fetch product');
  }
};

export const getProductById = (repo: ProductRepository) => async (id: string): Promise<Product | null> => {
  try {
    return await repo.getById(id);
  } catch (error) {
    console.error(`Failed to get product by id ${id}:`, error);
    throw new Error('Failed to fetch product');
  }
};

export const searchProducts = (repo: ProductRepository) => async (query: string): Promise<Product[]> => {
  try {
    if (!query.trim()) {
      return await repo.list();
    }
    return await repo.search(query.trim());
  } catch (error) {
    console.error(`Failed to search products with query "${query}":`, error);
    throw new Error('Failed to search products');
  }
};
