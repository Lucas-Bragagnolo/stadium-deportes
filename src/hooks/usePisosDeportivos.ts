/**
 * Hook para obtener datos de Pisos Deportivos Profesionales
 */

import { useQuery } from '@tanstack/react-query';
import { pisosDeportivosService } from '../services/pisosDeportivosService';
import type { DatosPisosDeportivos } from '../types/pisosDeportivos';

// Clave de caché para React Query
const CLAVE_PISOS = 'pisos-deportivos';

/**
 * Hook principal para obtener todos los datos de la página
 */
export const usePisosDeportivos = () => {
  return useQuery<DatosPisosDeportivos>({
    queryKey: [CLAVE_PISOS],
    queryFn: pisosDeportivosService.obtenerDatosPisosDeportivos,
    staleTime: 1000 * 60 * 10, // 10 minutos
    gcTime: 1000 * 60 * 30, // 30 minutos en caché
  });
};

/**
 * Hook para obtener solo el hero
 */
export const useHeroPisos = () => {
  return useQuery({
    queryKey: [CLAVE_PISOS, 'hero'],
    queryFn: pisosDeportivosService.obtenerHero,
    staleTime: 1000 * 60 * 10,
  });
};

/**
 * Hook para obtener los tipos de pisos
 */
export const useTiposPisos = () => {
  return useQuery({
    queryKey: [CLAVE_PISOS, 'tipos'],
    queryFn: pisosDeportivosService.obtenerTiposPisos,
    staleTime: 1000 * 60 * 10,
  });
};

/**
 * Hook para obtener la galería
 */
export const useGaleriaPisos = () => {
  return useQuery({
    queryKey: [CLAVE_PISOS, 'galeria'],
    queryFn: pisosDeportivosService.obtenerGaleria,
    staleTime: 1000 * 60 * 10,
  });
};

// Export por defecto
export default usePisosDeportivos;
