import type { 
  MLProduct, 
  MLCategory, 
  MLSearchParams, 
  MLSearchResponse
} from '../types';
import { 
  ML_API_BASE_URL, 
  ML_SITE_ID,
  PAGINATION_CONFIG 
} from '../utils/constants';
import { objectToQueryString, handleError } from '../utils/helpers';

/**
 * Cliente base para la API de Mercado Libre
 */
class MercadoLibreAPI {
  private baseURL: string;
  private siteId: string;

  constructor() {
    this.baseURL = ML_API_BASE_URL;
    this.siteId = ML_SITE_ID;
  }

  /**
   * Realiza una petición HTTP a la API de ML
   */
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers
        },
        ...options
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en petición a ML API:', error);
      throw new Error(handleError(error));
    }
  }

  /**
   * Busca productos en Mercado Libre
   */
  async searchProducts(params: MLSearchParams): Promise<MLSearchResponse> {
    const searchParams = {
      ...params,
      limit: params.limit || PAGINATION_CONFIG.defaultLimit,
      offset: params.offset || 0
    };

    const queryString = objectToQueryString(searchParams);
    const endpoint = `/sites/${this.siteId}/search?${queryString}`;

    return this.request<MLSearchResponse>(endpoint);
  }

  /**
   * Obtiene detalles de un producto específico
   */
  async getProduct(productId: string): Promise<MLProduct> {
    const endpoint = `/items/${productId}`;
    return this.request<MLProduct>(endpoint);
  }

  /**
   * Obtiene múltiples productos por sus IDs
   */
  async getProducts(productIds: string[]): Promise<MLProduct[]> {
    if (productIds.length === 0) return [];
    
    const ids = productIds.join(',');
    const endpoint = `/items?ids=${ids}`;
    
    const response = await this.request<Array<{ body: MLProduct }>>(endpoint);
    return response.map(item => item.body);
  }

  /**
   * Obtiene la descripción de un producto
   */
  async getProductDescription(productId: string): Promise<string> {
    const endpoint = `/items/${productId}/description`;
    const response = await this.request<{ plain_text: string }>(endpoint);
    return response.plain_text || '';
  }

  /**
   * Obtiene las categorías principales del sitio
   */
  async getCategories(): Promise<MLCategory[]> {
    const endpoint = `/sites/${this.siteId}/categories`;
    return this.request<MLCategory[]>(endpoint);
  }

  /**
   * Obtiene detalles de una categoría específica
   */
  async getCategory(categoryId: string): Promise<MLCategory> {
    const endpoint = `/categories/${categoryId}`;
    return this.request<MLCategory>(endpoint);
  }

  /**
   * Busca productos por categoría
   */
  async getProductsByCategory(
    categoryId: string, 
    additionalParams?: Omit<MLSearchParams, 'category'>
  ): Promise<MLSearchResponse> {
    return this.searchProducts({
      ...additionalParams,
      category: categoryId
    });
  }

  /**
   * Obtiene productos destacados (más vendidos)
   */
  async getFeaturedProducts(limit: number = 12): Promise<MLProduct[]> {
    try {
      // Buscar productos populares de básquet
      const basketballSearch = await this.searchProducts({
        q: 'basquet basketball',
        sort: 'relevance',
        limit,
        condition: 'new'
      });

      return basketballSearch.results;
    } catch (error) {
      console.error('Error obteniendo productos destacados:', error);
      return [];
    }
  }

  /**
   * Obtiene sugerencias de búsqueda
   */
  async getSearchSuggestions(query: string): Promise<string[]> {
    try {
      const endpoint = `/sites/${this.siteId}/autosuggest?q=${encodeURIComponent(query)}`;
      const response = await this.request<{ suggested_queries: Array<{ q: string }> }>(endpoint);
      return response.suggested_queries?.map(item => item.q) || [];
    } catch (error) {
      console.error('Error obteniendo sugerencias:', error);
      return [];
    }
  }

  /**
   * Obtiene productos relacionados
   */
  async getRelatedProducts(productId: string): Promise<MLProduct[]> {
    try {
      const endpoint = `/items/${productId}/related`;
      const response = await this.request<MLProduct[]>(endpoint);
      return response;
    } catch (error) {
      console.error('Error obteniendo productos relacionados:', error);
      return [];
    }
  }

  /**
   * Busca productos específicos de básquet
   */
  async searchBasketballProducts(
    category?: string,
    additionalParams?: MLSearchParams
  ): Promise<MLSearchResponse> {
    const basketballTerms = [
      'basquet', 'basketball', 'pelota basketball', 
      'zapatillas basketball', 'camiseta basketball'
    ];

    let searchQuery = basketballTerms.join(' OR ');
    
    if (category) {
      // Agregar términos específicos por categoría
      const categoryTerms: Record<string, string[]> = {
        'zapatillas': ['zapatillas basketball', 'botines basketball'],
        'pelotas': ['pelota basketball', 'balon basketball'],
        'camisetas': ['camiseta basketball', 'jersey basketball'],
        'shorts': ['short basketball', 'pantalon basketball'],
        'accesorios': ['protector basketball', 'rodillera basketball'],
        'equipamiento': ['aro basketball', 'tablero basketball']
      };
      
      if (categoryTerms[category]) {
        searchQuery = categoryTerms[category].join(' OR ');
      }
    }

    return this.searchProducts({
      q: searchQuery,
      ...additionalParams
    });
  }
}

// Instancia singleton del cliente de API
export const mlAPI = new MercadoLibreAPI();

// Funciones helper envueltas para uso directo
export const searchProducts = (params: MLSearchParams) => mlAPI.searchProducts(params);
export const getProduct = (productId: string) => mlAPI.getProduct(productId);
export const getProducts = (productIds: string[]) => mlAPI.getProducts(productIds);
export const getProductDescription = (productId: string) => mlAPI.getProductDescription(productId);
export const getCategories = () => mlAPI.getCategories();
export const getCategory = (categoryId: string) => mlAPI.getCategory(categoryId);
export const getProductsByCategory = (categoryId: string, params?: Omit<MLSearchParams, 'category'>) => 
  mlAPI.getProductsByCategory(categoryId, params);
export const getFeaturedProducts = (limit?: number) => mlAPI.getFeaturedProducts(limit);
export const getSearchSuggestions = (query: string) => mlAPI.getSearchSuggestions(query);
export const getRelatedProducts = (productId: string) => mlAPI.getRelatedProducts(productId);
export const searchBasketballProducts = (category?: string, params?: MLSearchParams) => 
  mlAPI.searchBasketballProducts(category, params);