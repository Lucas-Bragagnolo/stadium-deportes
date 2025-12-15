/**
 * Servicio de Deportes
 * Funciones para interactuar con la API de deportes
 */

import { apiClient } from './apiClient';
import type { DeportesListResponse } from '../types/api';

// Endpoints de la API
const ENDPOINTS = {
  deportes: '/deportes/lista.php',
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
};

export default deporteService;
