"use client";

import { useState, useEffect } from 'react';
import { Product } from '../../domain/product';
import { getProductRepo, getProducts, searchProducts } from '../../index';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const repo = getProductRepo();
        const productList = await getProducts(repo)();
        setProducts(productList);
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
      const repo = getProductRepo();
      const results = await searchProducts(repo)(query);
      setProducts(results);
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
          const repo = getProductRepo();
          const productList = await getProducts(repo)();
          setProducts(productList);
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
