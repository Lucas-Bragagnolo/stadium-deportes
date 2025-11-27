/**
 * Hook useDeportes
 * Hook de React Query para obtener deportes
 */

import { useQuery } from '@tanstack/react-query';
import { deporteService } from '../services/deporteService';
import { queryKeys } from '../types/api';

/**
 * Hook para obtener todos los deportes
 */
export const useDeportes = (enabled = true) => {
  return useQuery({
    queryKey: queryKeys.deportes.list(),
    queryFn: () => deporteService.getDeportes(),
    enabled,
    staleTime: 30 * 60 * 1000, // 30 minutos
  });
};

/**
 * Hook para obtener deportes con conteo de productos
 */
export const useDeportesWithCount = (enabled = true) => {
  return useQuery({
    queryKey: [...queryKeys.deportes.list(), 'withCount'],
    queryFn: () => deporteService.getDeportesWithCount(),
    enabled,
    staleTime: 30 * 60 * 1000,
  });
};

export default useDeportes;
