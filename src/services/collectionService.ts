/**
 * Servicio de Colecciones
 * Funciones para interactuar con la API de colecciones
 */

import { apiClient } from './apiClient';
import type { Coleccion } from '../types/producto';
import type { CollectionListResponse, CollectionDetailResponse } from '../types/api';

// Endpoints de la API
const ENDPOINTS = {
  collections: '/collections',
  collectionDetail: (slug: string) => `/collections/${slug}`,
};

/**
 * Servicio de colecciones
 */
export const collectionService = {
  /**
   * Obtener todas las colecciones
   */
  async getCollections(): Promise<CollectionListResponse> {
    return apiClient.get<CollectionListResponse>(ENDPOINTS.collections);
  },

  /**
   * Obtener detalle de una colección por slug
   */
  async getCollectionBySlug(slug: string): Promise<CollectionDetailResponse> {
    return apiClient.get<CollectionDetailResponse>(ENDPOINTS.collectionDetail(slug));
  },

  /**
   * Obtener colecciones activas
   */
  async getActiveCollections(): Promise<Coleccion[]> {
    const response = await apiClient.get<CollectionListResponse>(
      ENDPOINTS.collections,
      { active: true }
    );
    return response.data;
  },
};

export default collectionService;
