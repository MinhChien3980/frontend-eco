// Domain exports
export * from './domain/product';
export * from './domain/repository';

// Application exports
export * from './application/use-cases';
export * from './application/dtos';

// Repository factory
export { getProductRepo } from './infrastructure/repos';
