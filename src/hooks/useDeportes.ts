/**
 * Hook useDeportes
 * Hook de React Query para obtener deportes
 */

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { deporteService } from '../services/deporteService';
import { queryKeys } from '../types/api';
import type { DeporteInfo } from '../types/api';

/**
 * Hook para obtener todos los deportes
 */
export const useDeportes = (enabled = true) => {
  const query = useQuery({
    queryKey: queryKeys.deportes.list(),
    queryFn: () => deporteService.getDeportes(),
    enabled,
    staleTime: 30 * 60 * 1000, // 30 minutos
  });

  // Separar deportes principales y no principales
  const { deportesPrincipales, deportesOtros } = useMemo(() => {
    const deportes = query.data?.deportes || [];
    return {
      deportesPrincipales: deportes.filter((d: DeporteInfo) => d.principal),
      deportesOtros: deportes.filter((d: DeporteInfo) => !d.principal),
    };
  }, [query.data]);

  return {
    ...query,
    deportesPrincipales,
    deportesOtros,
    allDeportes: query.data?.deportes || [],
  };
};

export default useDeportes;
