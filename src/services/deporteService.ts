/**
 * Servicio de Deportes
 * Funciones para interactuar con la API de deportes
 */

import { apiClient } from './apiClient';
import type { DeportesListResponse, DeporteInfo } from '../types/api';

// Endpoints de la API
const ENDPOINTS = {
  deportes: '/deportes',
  deporteDetail: (slug: string) => `/deportes/${slug}`,
};

/**
 * Servicio de deportes
 */
export const deporteService = {
  /**
   * Obtener todos los deportes disponibles
   */
  async getDeportes(): Promise<DeportesListResponse> {
    return apiClient.get<DeportesListResponse>(ENDPOINTS.deportes);
  },

  /**
   * Obtener deportes con conteo de productos
   */
  async getDeportesWithCount(): Promise<DeporteInfo[]> {
    const response = await apiClient.get<DeportesListResponse>(
      ENDPOINTS.deportes,
      { withCount: true }
    );
    return response.data;
  },
};

export default deporteService;
