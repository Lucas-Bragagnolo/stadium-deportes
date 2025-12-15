/**
 * Hook useNovedades
 * Hooks de React Query para obtener novedades desde la API
 */

import { useQuery } from '@tanstack/react-query';
import { novedadesService, type NovedadesParams } from '../services/novedadesService';

// Query keys
export const novedadesKeys = {
  all: ['novedades'] as const,
  lists: () => [...novedadesKeys.all, 'list'] as const,
  list: (params?: NovedadesParams) => [...novedadesKeys.lists(), params] as const,
  details: () => [...novedadesKeys.all, 'detail'] as const,
  detail: (slug: string) => [...novedadesKeys.details(), slug] as const,
  destacadas: () => [...novedadesKeys.all, 'destacadas'] as const,
  relacionadas: (slug: string) => [...novedadesKeys.all, 'relacionadas', slug] as const,
  estadisticas: () => [...novedadesKeys.all, 'estadisticas'] as const,
};

/**
 * Hook para obtener lista de novedades con filtros
 */
export const useNovedades = (params?: NovedadesParams, enabled = true) => {
  return useQuery({
    queryKey: novedadesKeys.list(params),
    queryFn: () => novedadesService.getNovedades(params),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

/**
 * Hook para obtener una novedad por slug
 */
export const useNovedadDetalle = (slug: string | undefined, enabled = true) => {
  return useQuery({
    queryKey: novedadesKeys.detail(slug || ''),
    queryFn: () => novedadesService.getNovedadBySlug(slug!),
    enabled: enabled && !!slug,
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

/**
 * Hook para obtener novedades destacadas
 */
export const useNovedadesDestacadas = (limit = 5, enabled = true) => {
  return useQuery({
    queryKey: [...novedadesKeys.destacadas(), limit],
    queryFn: () => novedadesService.getNovedadesDestacadas(limit),
    enabled,
    staleTime: 10 * 60 * 1000, // 10 minutos
  });
};

/**
 * Hook para obtener novedades relacionadas
 */
export const useNovedadesRelacionadas = (slug: string | undefined, limit = 3, enabled = true) => {
  return useQuery({
    queryKey: novedadesKeys.relacionadas(slug || ''),
    queryFn: () => novedadesService.getNovedadesRelacionadas(slug!, limit),
    enabled: enabled && !!slug,
    staleTime: 10 * 60 * 1000,
  });
};

/**
 * Hook para obtener estadísticas de novedades
 */
export const useNovedadesEstadisticas = (enabled = true) => {
  return useQuery({
    queryKey: novedadesKeys.estadisticas(),
    queryFn: () => novedadesService.getEstadisticas(),
    enabled,
    staleTime: 15 * 60 * 1000, // 15 minutos
  });
};

export default useNovedades;
