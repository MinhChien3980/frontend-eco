import { notFound } from 'next/navigation';
import { ProductPageContent } from './product-page-content';
import { GetProductBySlugUsecase } from '@/domains/product/application/use-cases';
import { getDependency } from '@/infrastructure/ioc/container';
import TYPES from '@/infrastructure/ioc/inversify.types';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  
  // Fetch product data on the server using dependency injection
  const usecase = getDependency<GetProductBySlugUsecase>(TYPES.GetProductBySlugUsecase);
  const result = await usecase.execute(slug);
  
  if (!result.isSuccess() || !result.data) {
    notFound();
  }
  
  return <ProductPageContent product={result.data.toEntity()} />;
}
