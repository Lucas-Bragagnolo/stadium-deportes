/**
 * Servicio de Marcas
 * Funciones para interactuar con la API de marcas
 */

import { apiClient } from './apiClient';
import type { Marca } from '../types/producto';
import type { BrandListResponse, BrandDetailResponse } from '../types/api';

// Endpoints de la API
const ENDPOINTS = {
  brands: '/brands',
  brandDetail: (slug: string) => `/brands/${slug}`,
};

/**
 * Servicio de marcas
 */
export const brandService = {
  /**
   * Obtener todas las marcas
   */
  async getBrands(): Promise<BrandListResponse> {
    return apiClient.get<BrandListResponse>(ENDPOINTS.brands);
  },

  /**
   * Obtener detalle de una marca por slug
   */
  async getBrandBySlug(slug: string): Promise<BrandDetailResponse> {
    return apiClient.get<BrandDetailResponse>(ENDPOINTS.brandDetail(slug));
  },

  /**
   * Obtener marcas con productos
   * Solo retorna marcas que tienen al menos un producto
   */
  async getBrandsWithProducts(): Promise<Marca[]> {
    const response = await apiClient.get<BrandListResponse>(
      ENDPOINTS.brands,
      { hasProducts: true }
    );
    return response.data;
  },
};

export default brandService;
