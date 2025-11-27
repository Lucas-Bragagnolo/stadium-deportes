/**
 * Hook useCollections
 * Hook de React Query para obtener colecciones
 */

import { useQuery } from '@tanstack/react-query';
import { collectionService } from '../services/collectionService';
import { queryKeys } from '../types/api';

/**
 * Hook para obtener todas las colecciones
 */
export const useCollections = (enabled = true) => {
  return useQuery({
    queryKey: queryKeys.collections.list(),
    queryFn: () => collectionService.getCollections(),
    enabled,
    staleTime: 30 * 60 * 1000, // 30 minutos
  });
};

/**
 * Hook para obtener detalle de una colección
 */
export const useCollectionDetail = (slug: string | undefined, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.collections.detail(slug || ''),
    queryFn: () => collectionService.getCollectionBySlug(slug!),
    enabled: enabled && !!slug,
    staleTime: 30 * 60 * 1000,
  });
};

/**
 * Hook para obtener colecciones activas
 */
export const useActiveCollections = (enabled = true) => {
  return useQuery({
    queryKey: [...queryKeys.collections.list(), 'active'],
    queryFn: () => collectionService.getActiveCollections(),
    enabled,
    staleTime: 30 * 60 * 1000,
  });
};

export default useCollections;
