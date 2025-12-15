/**
 * Hook useMarcasPrincipales
 * Hook de React Query para obtener las marcas principales del marquee
 */

import { useQuery } from '@tanstack/react-query';
import { marcasPrincipalesService } from '../services/marcasPrincipalesService';

/**
 * Hook para obtener las marcas principales
 */
export const useMarcasPrincipales = (enabled = true) => {
  return useQuery({
    queryKey: ['marcas', 'principales'],
    queryFn: () => marcasPrincipalesService.getMarcasPrincipales(),
    enabled,
    staleTime: 30 * 60 * 1000, // 30 minutos - las marcas principales no cambian frecuentemente
    gcTime: 60 * 60 * 1000, // 1 hora en cache
  });
};

export default useMarcasPrincipales;
