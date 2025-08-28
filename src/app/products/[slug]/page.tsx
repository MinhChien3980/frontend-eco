import { notFound } from 'next/navigation';
import { getProductRepo, getProductBySlug } from '@/domains/product';
import { ProductPageContent } from './product-page-content';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  
  // Fetch product data on the server
  const repo = getProductRepo();
  const product = await getProductBySlug(repo)(slug);
  
  if (!product) {
    notFound();
  }
  
  return <ProductPageContent product={product} />;
}
