/**
 * Hook useProductDetail
 * Hook de React Query para obtener el detalle de un producto
 */

import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/productService';
import { queryKeys } from '../types/api';
import type { Producto } from '../types/producto';

interface UseProductDetailOptions {
  enabled?: boolean;
}

/**
 * Hook para obtener detalle de un producto por ID
 */
export const useProductDetail = (
  productId: string | undefined,
  options: UseProductDetailOptions = {}
) => {
  const { enabled = true } = options;

  return useQuery({
    queryKey: queryKeys.products.detail(productId || ''),
    queryFn: () => productService.getProductById(productId!),
    enabled: enabled && !!productId,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

/**
 * Hook para obtener detalle de un producto por slug
 */
export const useProductBySlug = (
  slug: string | undefined,
  options: UseProductDetailOptions = {}
) => {
  const { enabled = true } = options;

  return useQuery({
    queryKey: [...queryKeys.products.details(), 'slug', slug || ''],
    queryFn: () => productService.getProductBySlug(slug!),
    enabled: enabled && !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

/**
 * Hook para obtener productos relacionados
 */
export const useRelatedProducts = (
  productId: string | undefined,
  limit?: number,
  options: UseProductDetailOptions = {}
) => {
  const { enabled = true } = options;

  return useQuery({
    queryKey: queryKeys.products.related(productId || ''),
    queryFn: () => productService.getRelatedProducts(productId!, limit),
    enabled: enabled && !!productId,
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

/**
 * Hook combinado para obtener producto y relacionados
 */
export const useProductWithRelated = (
  productId: string | undefined,
  relatedLimit?: number
) => {
  const productQuery = useProductDetail(productId);
  const relatedQuery = useRelatedProducts(
    productId,
    relatedLimit,
    { enabled: !!productQuery.data }
  );

  return {
    product: productQuery.data?.data as Producto | undefined,
    relatedProducts: relatedQuery.data || [],
    isLoading: productQuery.isLoading,
    isLoadingRelated: relatedQuery.isLoading,
    error: productQuery.error,
    relatedError: relatedQuery.error,
    refetch: productQuery.refetch,
    refetchRelated: relatedQuery.refetch,
  };
};

export default useProductDetail;
