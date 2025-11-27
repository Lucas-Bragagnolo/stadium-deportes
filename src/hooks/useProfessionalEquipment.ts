/**
 * Hook para obtener equipamiento profesional desde la API
 * Usa React Query para caching y manejo de estado
 */

import { useQuery } from '@tanstack/react-query';
import { 
  getEquipmentList, 
  getEquipmentDetail, 
  getEquipmentCategories,
  getRelatedEquipment,
  type EquipmentListParams 
} from '../services/professionalEquipmentService';

// Keys para React Query
export const equipmentKeys = {
  all: ['equipment'] as const,
  lists: () => [...equipmentKeys.all, 'list'] as const,
  list: (params: EquipmentListParams) => [...equipmentKeys.lists(), params] as const,
  details: () => [...equipmentKeys.all, 'detail'] as const,
  detail: (id: string) => [...equipmentKeys.details(), id] as const,
  categories: () => [...equipmentKeys.all, 'categories'] as const,
  related: (id: string, categoria: string) => [...equipmentKeys.all, 'related', id, categoria] as const,
};

/**
 * Hook para obtener la lista de equipamiento profesional
 */
export function useProfessionalEquipment(params: EquipmentListParams = {}) {
  return useQuery({
    queryKey: equipmentKeys.list(params),
    queryFn: () => getEquipmentList(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 30 * 60 * 1000, // 30 minutos en cache
  });
}

/**
 * Hook para obtener el detalle de un equipamiento específico
 */
export function useProfessionalEquipmentDetail(id: string | undefined) {
  return useQuery({
    queryKey: equipmentKeys.detail(id || ''),
    queryFn: () => getEquipmentDetail(id || ''),
    enabled: !!id, // Solo ejecutar si hay ID
    staleTime: 10 * 60 * 1000, // 10 minutos
    gcTime: 60 * 60 * 1000, // 1 hora en cache
  });
}

/**
 * Hook para obtener las categorías de equipamiento
 */
export function useEquipmentCategories() {
  return useQuery({
    queryKey: equipmentKeys.categories(),
    queryFn: getEquipmentCategories,
    staleTime: 30 * 60 * 1000, // 30 minutos (las categorías cambian poco)
    gcTime: 60 * 60 * 1000, // 1 hora en cache
  });
}

/**
 * Hook para obtener equipamiento relacionado
 */
export function useRelatedEquipment(id: string | undefined, categoria: string | undefined, limit: number = 4) {
  return useQuery({
    queryKey: equipmentKeys.related(id || '', categoria || ''),
    queryFn: () => getRelatedEquipment(id || '', categoria || '', limit),
    enabled: !!id && !!categoria, // Solo ejecutar si hay ID y categoría
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
}
