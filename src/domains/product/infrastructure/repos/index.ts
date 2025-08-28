import { ProductRepository } from '../../domain/repository';
import { ProductRepositoryMock } from './product-repository-mock';
import { ProductRepositoryHttp } from './product-repository-http';
import { env } from '../../../../core/env/env';

export function getProductRepo(): ProductRepository {
  if (env.NODE_ENV === 'development') {
    return new ProductRepositoryMock();
  }
  
  if (!env.NEXT_PUBLIC_API_BASE_URL) {
    throw new Error('NEXT_PUBLIC_API_BASE_URL is required in production environment');
  }
  
  return new ProductRepositoryHttp(env.NEXT_PUBLIC_API_BASE_URL);
}

export { ProductRepositoryMock, ProductRepositoryHttp };
