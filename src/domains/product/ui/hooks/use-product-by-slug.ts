"use client";

import { useState, useEffect } from 'react';
import { Product } from '../../domain/product';
import { getProductRepo, GetProductBySlugUsecase } from '../../index';
import { getDependency } from '@/infrastructure/ioc/container';
import TYPES from '@/infrastructure/ioc/inversify.types';

export function useProductBySlug(slug: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!slug) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const usecase = getDependency<GetProductBySlugUsecase>(TYPES.GetProductBySlugUsecase);
        const result = await usecase.execute(slug);
        if (result.isSuccess() && result.data) {
          setProduct(result.data as any);
        } else {
          throw new Error(result.message || 'Failed to fetch product');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch product');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  return {
    product,
    isLoading,
    error,
  };
}
