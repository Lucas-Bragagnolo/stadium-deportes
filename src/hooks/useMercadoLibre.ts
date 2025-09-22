import { useQuery, useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import type { MLSearchParams } from '../types';
import {
  searchProducts,
  getProduct,
  getProductDescription,
  getCategories,
  getCategory,
  getFeaturedProducts,
  getSearchSuggestions,
  getRelatedProducts,
  searchBasketballProducts
} from '../services/api'; // Cambiado de mercadolibre a api

// Query keys para React Query
export const queryKeys = {
  products: ['products'] as const,
  product: (id: string) => ['products', id] as const,
  productDescription: (id: string) => ['products', id, 'description'] as const,
  search: (params: MLSearchParams) => ['products', 'search', params] as const,
  categories: ['categories'] as const,
  category: (id: string) => ['categories', id] as const,
  featured: ['products', 'featured'] as const,
  suggestions: (query: string) => ['suggestions', query] as const,
  related: (id: string) => ['products', id, 'related'] as const,
  basketball: (category?: string, params?: MLSearchParams) => 
    ['products', 'basketball', category, params] as const,
} as const;

/**
 * Hook para buscar productos
 */
export const useSearchProducts = (params: MLSearchParams, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.search(params),
    queryFn: () => searchProducts(params),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

/**
 * Hook para búsqueda infinita de productos (paginación)
 */
export const useInfiniteSearchProducts = (params: Omit<MLSearchParams, 'offset'>) => {
  return useInfiniteQuery({
    queryKey: queryKeys.search(params),
    queryFn: ({ pageParam = 0 }) => searchProducts({ ...params, offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const { paging } = lastPage;
      const nextOffset = paging.offset + paging.limit;
      
      // Si no hay más resultados, retornar undefined
      if (nextOffset >= paging.total) {
        return undefined;
      }
      
      return nextOffset;
    },
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook para obtener detalles de un producto
 */
export const useProduct = (productId: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.product(productId),
    queryFn: () => getProduct(productId),
    enabled: enabled && !!productId,
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

/**
 * Hook para obtener la descripción de un producto
 */
export const useProductDescription = (productId: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.productDescription(productId),
    queryFn: () => getProductDescription(productId),
    enabled: enabled && !!productId,
    staleTime: 15 * 60 * 1000, // 15 minutos (descripción cambia raramente)
  });
};

/**
 * Hook para obtener todas las categorías
 */
export const useCategories = () => {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: getCategories,
    staleTime: 30 * 60 * 1000, // 30 minutos (categorías son estables)
  });
};

/**
 * Hook para obtener detalles de una categoría
 */
export const useCategory = (categoryId: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.category(categoryId),
    queryFn: () => getCategory(categoryId),
    enabled: enabled && !!categoryId,
    staleTime: 30 * 60 * 1000,
  });
};

/**
 * Hook para obtener productos destacados
 */
export const useFeaturedProducts = (limit = 12) => {
  return useQuery({
    queryKey: [...queryKeys.featured, limit],
    queryFn: () => getFeaturedProducts(limit),
    staleTime: 15 * 60 * 1000,
  });
};

/**
 * Hook para obtener sugerencias de búsqueda
 */
export const useSearchSuggestions = (query: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.suggestions(query),
    queryFn: () => getSearchSuggestions(query),
    enabled: enabled && query.length >= 2,
    staleTime: 10 * 60 * 1000,
  });
};

/**
 * Hook para obtener productos relacionados
 */
export const useRelatedProducts = (productId: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.related(productId),
    queryFn: () => getRelatedProducts(productId),
    enabled: enabled && !!productId,
    staleTime: 15 * 60 * 1000,
  });
};

/**
 * Hook para buscar productos específicos de básquet
 */
export const useBasketballProducts = (
  category?: string, 
  params?: MLSearchParams, 
  enabled = true
) => {
  return useQuery({
    queryKey: queryKeys.basketball(category, params),
    queryFn: () => searchBasketballProducts(category, params),
    enabled,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook para búsqueda infinita de productos de básquet
 */
export const useInfiniteBasketballProducts = (
  category?: string,
  params?: Omit<MLSearchParams, 'offset'>
) => {
  return useInfiniteQuery({
    queryKey: queryKeys.basketball(category, params),
    queryFn: ({ pageParam = 0 }) => 
      searchBasketballProducts(category, { ...params, offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const { paging } = lastPage;
      const nextOffset = paging.offset + paging.limit;
      
      if (nextOffset >= paging.total) {
        return undefined;
      }
      
      return nextOffset;
    },
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook para prefetch de productos (útil para precargar datos)
 */
export const usePrefetchProduct = () => {
  const queryClient = useQueryClient();
  
  return (productId: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.product(productId),
      queryFn: () => getProduct(productId),
      staleTime: 10 * 60 * 1000,
    });
  };
};