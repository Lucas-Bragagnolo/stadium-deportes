/**
 * Servicio de Novedades
 * Obtiene las novedades desde la API
 */

import type { Novedad, NovedadTipo } from '../types/novedades';

// Tipos para la respuesta de la API
export interface NovedadesListResponse {
  success: boolean;
  data: Novedad[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  message?: string;
}

export interface NovedadDetailResponse {
  success: boolean;
  data: Novedad;
  relacionadas?: Novedad[];
  message?: string;
}

export interface NovedadesDestacadasResponse {
  success: boolean;
  data: Novedad[];
  message?: string;
}

// Parámetros de filtrado
export interface NovedadesParams {
  tipo?: NovedadTipo | 'todos';
  etiqueta?: string;
  busqueda?: string;
  destacado?: boolean;
  page?: number;
  limit?: number;
}

// URL base de la API
const API_BASE_URL = 'https://stadium.planbsistemas.com.ar/api';

/**
 * Servicio de novedades
 */
export const novedadesService = {
  /**
   * Obtener lista de novedades con filtros opcionales
   */
  async getNovedades(params?: NovedadesParams): Promise<NovedadesListResponse> {
    const searchParams = new URLSearchParams();
    
    if (params?.tipo && params.tipo !== 'todos') {
      searchParams.append('tipo', params.tipo);
    }
    if (params?.etiqueta) {
      searchParams.append('etiqueta', params.etiqueta);
    }
    if (params?.busqueda) {
      searchParams.append('busqueda', params.busqueda);
    }
    if (params?.destacado !== undefined) {
      searchParams.append('destacado', params.destacado.toString());
    }
    if (params?.page) {
      searchParams.append('page', params.page.toString());
    }
    if (params?.limit) {
      searchParams.append('limit', params.limit.toString());
    }

    const queryString = searchParams.toString();
    const url = `${API_BASE_URL}/novedades/listar.php${queryString ? `?${queryString}` : ''}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Error al obtener novedades: ${response.status}`);
    }
    
    const data: NovedadesListResponse = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Error al obtener novedades');
    }
    
    return data;
  },

  /**
   * Obtener una novedad por su slug
   */
  async getNovedadBySlug(slug: string): Promise<NovedadDetailResponse> {
    const response = await fetch(`${API_BASE_URL}/novedades/detalle.php?slug=${encodeURIComponent(slug)}`);
    
    if (!response.ok) {
      throw new Error(`Error al obtener novedad: ${response.status}`);
    }
    
    const data: NovedadDetailResponse = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Novedad no encontrada');
    }
    
    return data;
  },

  /**
   * Obtener novedades destacadas
   */
  async getNovedadesDestacadas(limit = 5): Promise<Novedad[]> {
    const response = await fetch(`${API_BASE_URL}/novedades/destacadas.php?limit=${limit}`);
    
    if (!response.ok) {
      throw new Error(`Error al obtener novedades destacadas: ${response.status}`);
    }
    
    const data: NovedadesDestacadasResponse = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Error al obtener novedades destacadas');
    }
    
    return data.data;
  },

  /**
   * Obtener novedades relacionadas (mismo tipo)
   */
  async getNovedadesRelacionadas(slug: string, limit = 3): Promise<Novedad[]> {
    const response = await fetch(`${API_BASE_URL}/novedades/relacionadas.php?slug=${encodeURIComponent(slug)}&limit=${limit}`);
    
    if (!response.ok) {
      throw new Error(`Error al obtener novedades relacionadas: ${response.status}`);
    }
    
    const data: NovedadesDestacadasResponse = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Error al obtener novedades relacionadas');
    }
    
    return data.data;
  },

  /**
   * Obtener estadísticas de novedades
   */
  async getEstadisticas(): Promise<{
    total: number;
    eventos: number;
    proyectos: number;
    logros: number;
    noticias: number;
    promociones: number;
  }> {
    const response = await fetch(`${API_BASE_URL}/novedades/estadisticas.php`);
    
    if (!response.ok) {
      throw new Error(`Error al obtener estadísticas: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Error al obtener estadísticas');
    }
    
    return data.data;
  },
};

export default novedadesService;
