/**
 * Servicio de Equipamiento Profesional
 * Funciones para interactuar con la API de equipamiento profesional
 * Soporta modo mock para desarrollo sin backend
 */

import { apiClient } from './apiClient';
import { shouldUseMock } from './mockAdapter';
import type { EquipamientoProfesional } from '../data/professionalEquipment';
import { EQUIPAMIENTO_PROFESIONAL, CATEGORIAS_EQUIPAMIENTO } from '../data/professionalEquipment';

// Endpoints de la API
const ENDPOINTS = {
  list: '/equipamientos/lista.php',
  detail: '/equipamientos/lista.php',
  categories: '/equipamientos/categorias.php',
};

// Interfaces para las respuestas de la API
export interface EquipmentListParams {
  categoria?: string;
  deporte?: string; // Filtrar por deporte (ej: 'Básquet')
  instalacion?: boolean;
  financiacion?: boolean;
  garantia?: string;
  disponible?: boolean;
  page?: number;
  limit?: number;
}

export interface EquipmentListResponse {
  data: EquipamientoProfesional[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface EquipmentDetailResponse {
  success: boolean;
  data: EquipamientoProfesional;
}

export interface EquipmentCategoryResponse {
  data: Array<{
    id: string;
    nombre: string;
    icono: string;
    descripcion?: string;
  }>;
}

// ============================================
// Funciones Mock (para desarrollo)
// ============================================

function mockGetEquipmentList(params: EquipmentListParams = {}): EquipmentListResponse {
  let filtered = [...EQUIPAMIENTO_PROFESIONAL];

  // Filtrar por disponibilidad (solo si se especifica explícitamente)
  if (params.disponible !== undefined) {
    filtered = filtered.filter(item => item.disponible === params.disponible);
  }

  // Filtrar por categoría
  if (params.categoria) {
    filtered = filtered.filter(item => item.categoria === params.categoria);
  }

  // Filtrar por deporte
  if (params.deporte) {
    filtered = filtered.filter(item => 
      item.deporte?.toLowerCase() === params.deporte!.toLowerCase()
    );
  }

  // Filtrar por instalación
  if (params.instalacion !== undefined) {
    filtered = filtered.filter(item => item.instalacion === params.instalacion);
  }

  // Filtrar por financiación
  if (params.financiacion !== undefined) {
    filtered = filtered.filter(item => item.financiacion === params.financiacion);
  }

  // Filtrar por garantía
  if (params.garantia) {
    filtered = filtered.filter(item => item.garantia === params.garantia);
  }

  // Paginación
  const page = params.page || 1;
  const limit = params.limit || 20;
  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = filtered.slice(startIndex, endIndex);

  return {
    data: paginatedData,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  };
}

function mockGetEquipmentDetail(id: string): EquipamientoProfesional | null {
  return EQUIPAMIENTO_PROFESIONAL.find(item => item.id === id) || null;
}

function mockGetCategories(): EquipmentCategoryResponse {
  return {
    data: CATEGORIAS_EQUIPAMIENTO,
  };
}

// ============================================
// Funciones del Servicio (API real o mock)
// ============================================

/**
 * Obtener lista de equipamiento profesional
 */
export async function getEquipmentList(params: EquipmentListParams = {}): Promise<EquipmentListResponse> {
  // Usar mock si está habilitado
  if (shouldUseMock()) {
    console.log('[EquipmentService] Usando datos mock para lista');
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockGetEquipmentList(params);
  }

  try {
    // Construir query params
    const queryParams = new URLSearchParams();
    
    if (params.categoria) queryParams.append('categoria', params.categoria);
    if (params.deporte) queryParams.append('deporte', params.deporte);
    if (params.instalacion !== undefined) queryParams.append('instalacion', String(params.instalacion));
    if (params.financiacion !== undefined) queryParams.append('financiacion', String(params.financiacion));
    if (params.garantia) queryParams.append('garantia', params.garantia);
    if (params.disponible !== undefined) queryParams.append('disponible', String(params.disponible));
    if (params.page) queryParams.append('page', String(params.page));
    if (params.limit) queryParams.append('limit', String(params.limit));

    const queryString = queryParams.toString();
    const url = queryString ? `${ENDPOINTS.list}?${queryString}` : ENDPOINTS.list;

    console.log('[EquipmentService] Fetching equipment list:', url);
    const response = await apiClient.get<EquipmentListResponse>(url);
    
    return response;
  } catch (error) {
    console.error('[EquipmentService] Error fetching equipment list, using mock:', error);
    // Fallback a mock en caso de error
    return mockGetEquipmentList(params);
  }
}

/**
 * Obtener detalle de un equipamiento por ID
 */
export async function getEquipmentDetail(id: string): Promise<EquipamientoProfesional | null> {
  if (!id) {
    console.warn('[EquipmentService] ID no proporcionado');
    return null;
  }

  // Usar mock si está habilitado
  if (shouldUseMock()) {
    console.log('[EquipmentService] Usando datos mock para detalle:', id);
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockGetEquipmentDetail(id);
  }

  try {
    const url = `${ENDPOINTS.detail}?id=${encodeURIComponent(id)}`;
    console.log('[EquipmentService] Fetching equipment detail:', url);
    
    const response = await apiClient.get<EquipmentDetailResponse>(url);
    
    // La API puede devolver { success: true, data: {...} }
    if (response && 'success' in response && response.data) {
      return response.data;
    }
    
    // O puede devolver directamente el equipamiento
    return response as unknown as EquipamientoProfesional;
  } catch (error) {
    console.error('[EquipmentService] Error fetching equipment detail, using mock:', error);
    // Fallback a mock en caso de error
    return mockGetEquipmentDetail(id);
  }
}

/**
 * Obtener categorías de equipamiento
 */
export async function getEquipmentCategories(): Promise<EquipmentCategoryResponse> {
  // Usar mock si está habilitado
  if (shouldUseMock()) {
    console.log('[EquipmentService] Usando datos mock para categorías');
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockGetCategories();
  }

  try {
    console.log('[EquipmentService] Fetching equipment categories');
    const response = await apiClient.get<EquipmentCategoryResponse>(ENDPOINTS.categories);
    return response;
  } catch (error) {
    console.error('[EquipmentService] Error fetching categories, using mock:', error);
    return mockGetCategories();
  }
}

/**
 * Obtener equipamiento relacionado (misma categoría)
 */
export async function getRelatedEquipment(
  equipmentId: string, 
  categoria: string, 
  limit: number = 4
): Promise<EquipamientoProfesional[]> {
  const response = await getEquipmentList({ categoria, limit: limit + 1 });
  
  // Filtrar el equipamiento actual y limitar resultados
  return response.data
    .filter(item => item.id !== equipmentId)
    .slice(0, limit);
}

// Exportar todo el servicio como objeto
export const professionalEquipmentService = {
  getList: getEquipmentList,
  getDetail: getEquipmentDetail,
  getCategories: getEquipmentCategories,
  getRelated: getRelatedEquipment,
};

export default professionalEquipmentService;
