"use client";

import { useState, useEffect } from 'react';
import { Product } from '../../domain/product';

import { GetProductsUsecase, SearchProductsUsecase } from '../../application/use-cases';
import { getDependency } from '@/infrastructure/ioc/container';
import TYPES from '@/infrastructure/ioc/inversify.types';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const usecase = getDependency<GetProductsUsecase>(TYPES.GetProductsUsecase);
        const result = await usecase.execute({ page: 1, limit: 20 });
        
        if (result.isSuccess() && result.data) {
          setProducts(result.data.map(dto => dto.toEntity()));
        } else {
          setError(result.message || 'Failed to fetch products');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch products');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const search = async (query: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const usecase = getDependency<SearchProductsUsecase>(TYPES.SearchProductsUsecase);
      const result = await usecase.execute({ query });
      
      if (result.isSuccess() && result.data) {
        setProducts(result.data.map(dto => dto.toEntity()));
      } else {
        setError(result.message || 'No products found');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search products');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    products,
    isLoading,
    error,
    search,
    refetch: () => {
      setIsLoading(true);
      const fetchProducts = async () => {
        try {
          setError(null);
          const usecase = getDependency<GetProductsUsecase>(TYPES.GetProductsUsecase);
          const result = await usecase.execute({ page: 1, limit: 20 });
          
          if (result.isSuccess() && result.data) {
            setProducts(result.data.map(dto => dto.toEntity()));
          } else {
            setError(result.message || 'Failed to fetch products');
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch products');
        } finally {
          setIsLoading(false);
        }
      };
      fetchProducts();
    },
  };
}
