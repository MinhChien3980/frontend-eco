import type IProductRepository from '../../domain/repository';
import { ProductRepositoryMock } from './product-repository-mock';

export function getProductRepo(): IProductRepository {
  // For now, always use mock repository to get the app running
  return new ProductRepositoryMock();
}

export { ProductRepositoryMock };
