/**
 * Hook useCategories
 * Hook de React Query para obtener categorías
 */

import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../services/categoryService';
import { queryKeys } from '../types/api';

/**
 * Hook para obtener todas las categorías
 */
export const useCategories = (enabled = true) => {
  return useQuery({
    queryKey: queryKeys.categories.list(),
    queryFn: () => categoryService.getCategories(),
    enabled,
    staleTime: 30 * 60 * 1000, // 30 minutos (las categorías cambian poco)
  });
};

/**
 * Hook para obtener detalle de una categoría
 */
export const useCategoryDetail = (slug: string | undefined, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.categories.detail(slug || ''),
    queryFn: () => categoryService.getCategoryBySlug(slug!),
    enabled: enabled && !!slug,
    staleTime: 30 * 60 * 1000,
  });
};

/**
 * Hook para obtener categorías con productos
 */
export const useCategoriesWithProducts = (enabled = true) => {
  return useQuery({
    queryKey: [...queryKeys.categories.list(), 'withProducts'],
    queryFn: () => categoryService.getCategoriesWithProducts(),
    enabled,
    staleTime: 30 * 60 * 1000,
  });
};

export default useCategories;
