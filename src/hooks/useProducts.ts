/**
 * Hook useProducts
 * Hook de React Query para obtener lista de productos con filtros y paginación
 */

import { useQuery, useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { productService } from '../services/productService';
import { queryKeys } from '../types/api';
import type { ProductListParams, ProductListResponse } from '../types/api';

interface UseProductsOptions {
  params?: ProductListParams;
  enabled?: boolean;
}

/**
 * Hook para obtener lista de productos con paginación tradicional
 */
export const useProducts = (options: UseProductsOptions = {}) => {
  const { params = {}, enabled = true } = options;

  return useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: () => productService.getProducts(params),
    enabled,
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

/**
 * Hook para obtener productos con scroll infinito
 */
export const useInfiniteProducts = (options: Omit<UseProductsOptions, 'params'> & { 
  params?: Omit<ProductListParams, 'page'> 
} = {}) => {
  const { params = {}, enabled = true } = options;
  const limit = params.limit || 12;

  return useInfiniteQuery({
    queryKey: [...queryKeys.products.lists(), 'infinite', params],
    queryFn: ({ pageParam }) => 
      productService.getProducts({ ...params, page: pageParam, limit }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: ProductListResponse) => {
      if (lastPage.pagination.hasNextPage) {
        return lastPage.pagination.currentPage + 1;
      }
      return undefined;
    },
    getPreviousPageParam: (firstPage: ProductListResponse) => {
      if (firstPage.pagination.hasPrevPage) {
        return firstPage.pagination.currentPage - 1;
      }
      return undefined;
    },
    enabled,
  });
};

/**
 * Hook para obtener productos destacados
 */
export const useFeaturedProducts = (limit?: number) => {
  return useQuery({
    queryKey: queryKeys.products.featured(),
    queryFn: () => productService.getFeaturedProducts(limit),
    staleTime: 10 * 60 * 1000, // 10 minutos (los destacados cambian menos frecuentemente)
  });
};

/**
 * Hook para obtener productos por categoría
 */
export const useProductsByCategory = (
  categorySlug: string,
  params?: ProductListParams,
  enabled = true
) => {
  return useQuery({
    queryKey: queryKeys.products.byCategory(categorySlug),
    queryFn: () => productService.getProductsByCategory(categorySlug, params),
    enabled: enabled && !!categorySlug,
    placeholderData: keepPreviousData,
  });
};

/**
 * Hook para obtener productos por marca
 */
export const useProductsByBrand = (
  brandSlug: string,
  params?: ProductListParams,
  enabled = true
) => {
  return useQuery({
    queryKey: queryKeys.products.byBrand(brandSlug),
    queryFn: () => productService.getProductsByBrand(brandSlug, params),
    enabled: enabled && !!brandSlug,
    placeholderData: keepPreviousData,
  });
};

/**
 * Hook para obtener productos por deporte
 */
export const useProductsByDeporte = (
  deporte: string,
  params?: ProductListParams,
  enabled = true
) => {
  return useQuery({
    queryKey: queryKeys.products.byDeporte(deporte),
    queryFn: () => productService.getProductsByDeporte(deporte, params),
    enabled: enabled && !!deporte,
    placeholderData: keepPreviousData,
  });
};

/**
 * Hook para obtener productos por colección
 */
export const useProductsByCollection = (
  collectionSlug: string,
  params?: ProductListParams,
  enabled = true
) => {
  return useQuery({
    queryKey: queryKeys.products.byCollection(collectionSlug),
    queryFn: () => productService.getProductsByCollection(collectionSlug, params),
    enabled: enabled && !!collectionSlug,
    placeholderData: keepPreviousData,
  });
};

export default useProducts;
