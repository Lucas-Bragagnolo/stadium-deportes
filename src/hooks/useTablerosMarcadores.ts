/**
 * Hook para obtener datos de Tableros y Marcadores
 */

import { useQuery } from '@tanstack/react-query';
import { tablerosService } from '../services/tablerosService';
import type { DatosTablerosMarcadores } from '../types/tablerosMarcadores';

// Clave de caché para React Query
const CLAVE_TABLEROS = 'tableros-marcadores';

/**
 * Hook principal para obtener todos los datos de la página
 */
export const useTablerosMarcadores = () => {
  return useQuery<DatosTablerosMarcadores>({
    queryKey: [CLAVE_TABLEROS],
    queryFn: tablerosService.obtenerDatosTablerosMarcadores,
    staleTime: 1000 * 60 * 10, // 10 minutos
    gcTime: 1000 * 60 * 30, // 30 minutos en caché
  });
};

/**
 * Hook para obtener solo los slides del hero
 */
export const useSlidesHero = () => {
  return useQuery({
    queryKey: [CLAVE_TABLEROS, 'hero'],
    queryFn: tablerosService.obtenerSlidesHero,
    staleTime: 1000 * 60 * 10,
  });
};

/**
 * Hook para obtener la galería
 */
export const useGaleriaTableros = () => {
  return useQuery({
    queryKey: [CLAVE_TABLEROS, 'galeria'],
    queryFn: tablerosService.obtenerGaleria,
    staleTime: 1000 * 60 * 10,
  });
};

// Export por defecto
export default useTablerosMarcadores;
