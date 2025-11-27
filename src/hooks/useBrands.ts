/**
 * Hook useBrands
 * Hook de React Query para obtener marcas
 */

import { useQuery } from '@tanstack/react-query';
import { brandService } from '../services/brandService';
import { queryKeys } from '../types/api';

/**
 * Hook para obtener todas las marcas
 */
export const useBrands = (enabled = true) => {
  return useQuery({
    queryKey: queryKeys.brands.list(),
    queryFn: () => brandService.getBrands(),
    enabled,
    staleTime: 30 * 60 * 1000, // 30 minutos
  });
};

/**
 * Hook para obtener detalle de una marca
 */
export const useBrandDetail = (slug: string | undefined, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.brands.detail(slug || ''),
    queryFn: () => brandService.getBrandBySlug(slug!),
    enabled: enabled && !!slug,
    staleTime: 30 * 60 * 1000,
  });
};

/**
 * Hook para obtener marcas con productos
 */
export const useBrandsWithProducts = (enabled = true) => {
  return useQuery({
    queryKey: [...queryKeys.brands.list(), 'withProducts'],
    queryFn: () => brandService.getBrandsWithProducts(),
    enabled,
    staleTime: 30 * 60 * 1000,
  });
};

export default useBrands;
