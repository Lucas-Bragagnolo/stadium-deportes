/**
 * Servicio de Categorías
 * Funciones para interactuar con la API de categorías
 */

import { apiClient } from './apiClient';
import type { Categoria } from '../types/producto';
import type { CategoryListResponse, CategoryDetailResponse } from '../types/api';

// Endpoints de la API
const ENDPOINTS = {
  categories: '/categorias',
  categoryDetail: (slug: string) => `/categorias/${slug}`,
};

/**
 * Servicio de categorías
 */
export const categoryService = {
  /**
   * Obtener todas las categorías
   */
  async getCategories(): Promise<CategoryListResponse> {
    return apiClient.get<CategoryListResponse>(ENDPOINTS.categories);
  },

  /**
   * Obtener detalle de una categoría por slug
   */
  async getCategoryBySlug(slug: string): Promise<CategoryDetailResponse> {
    return apiClient.get<CategoryDetailResponse>(ENDPOINTS.categoryDetail(slug));
  },

  /**
   * Obtener categorías con productos
   * Solo retorna categorías que tienen al menos un producto
   */
  async getCategoriesWithProducts(): Promise<Categoria[]> {
    const response = await apiClient.get<CategoryListResponse>(
      ENDPOINTS.categories,
      { hasProducts: true }
    );
    return response.data;
  },
};

export default categoryService;
