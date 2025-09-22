import type { 
  MLProduct, 
  MLCategory, 
  MLSearchParams, 
  MLSearchResponse
} from '../types';
import { API_CONFIG, logger, logRequest, logResponse, logError } from '../config/app';
import { handleError } from '../utils/helpers';

/**
 * Cliente para la API del backend propio
 */
class BackendAPI {
  private baseURL: string;
  private timeout: number;
  private maxRetries: number;
  private retryDelay: number;

  constructor() {
    this.baseURL = API_CONFIG.backend.baseUrl;
    this.timeout = API_CONFIG.backend.timeout;
    this.maxRetries = API_CONFIG.backend.maxRetries;
    this.retryDelay = API_CONFIG.backend.retryDelay;
  }

  /**
   * Realiza una petición HTTP al backend con retry automático
   */
  private async request<T>(
    endpoint: string, 
    options?: RequestInit,
    retryCount = 0
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    logRequest('Backend', endpoint, options?.body);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...options?.headers
        },
        ...options
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      logResponse('Backend', endpoint, data);
      return data;

    } catch (error) {
      logError('Backend', endpoint, error);

      // Retry logic
      if (retryCount < this.maxRetries && this.shouldRetry(error)) {
        logger.info(`Retrying request to ${endpoint} (attempt ${retryCount + 1}/${this.maxRetries})`);
        await this.delay(this.retryDelay * Math.pow(2, retryCount)); // Exponential backoff
        return this.request<T>(endpoint, options, retryCount + 1);
      }

      throw new Error(handleError(error));
    }
  }

  /**
   * Determina si un error es retryable
   */
  private shouldRetry(error: any): boolean {
    // Retry en casos de timeout, problemas de red, o errores 5xx del servidor
    return (
      error.name === 'AbortError' ||
      error.message.includes('fetch') ||
      error.message.includes('network') ||
      error.message.includes('5')
    );
  }

  /**
   * Delay helper para retry
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Busca productos en el backend
   */
  async searchProducts(params: MLSearchParams): Promise<MLSearchResponse> {
    const queryParams = new URLSearchParams();
    
    if (params.q) queryParams.set('q', params.q);
    if (params.category) queryParams.set('category', params.category);
    if (params.sort) queryParams.set('sort', params.sort);
    if (params.limit) queryParams.set('limit', params.limit.toString());
    if (params.offset) queryParams.set('offset', params.offset.toString());
    if (params.condition) queryParams.set('condition', params.condition);
    if (params.seller_id) queryParams.set('seller_id', params.seller_id.toString());
    if (params.shipping) queryParams.set('shipping', params.shipping);

    const endpoint = `/products?${queryParams.toString()}`;
    return this.request<MLSearchResponse>(endpoint);
  }

  /**
   * Obtiene detalles de un producto específico
   */
  async getProduct(productId: string): Promise<MLProduct> {
    const endpoint = `/products/${productId}`;
    return this.request<MLProduct>(endpoint);
  }

  /**
   * Obtiene múltiples productos por sus IDs
   */
  async getProducts(productIds: string[]): Promise<MLProduct[]> {
    if (productIds.length === 0) return [];
    
    const endpoint = `/products/batch`;
    const response = await this.request<{ products: MLProduct[] }>(endpoint, {
      method: 'POST',
      body: JSON.stringify({ ids: productIds })
    });
    
    return response.products;
  }

  /**
   * Obtiene la descripción de un producto
   */
  async getProductDescription(productId: string): Promise<string> {
    const endpoint = `/products/${productId}/description`;
    const response = await this.request<{ description: string }>(endpoint);
    return response.description || '';
  }

  /**
   * Obtiene las categorías principales
   */
  async getCategories(): Promise<MLCategory[]> {
    const endpoint = `/categories`;
    const response = await this.request<{ categories: MLCategory[] }>(endpoint);
    return response.categories;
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
   * Obtiene productos destacados
   */
  async getFeaturedProducts(limit: number = 12): Promise<MLProduct[]> {
    const endpoint = `/products/featured?limit=${limit}`;
    const response = await this.request<{ products: MLProduct[] }>(endpoint);
    return response.products;
  }

  /**
   * Obtiene sugerencias de búsqueda
   */
  async getSearchSuggestions(query: string): Promise<string[]> {
    const endpoint = `/search/suggestions?q=${encodeURIComponent(query)}`;
    const response = await this.request<{ suggestions: string[] }>(endpoint);
    return response.suggestions || [];
  }

  /**
   * Obtiene productos relacionados
   */
  async getRelatedProducts(productId: string): Promise<MLProduct[]> {
    const endpoint = `/products/${productId}/related`;
    const response = await this.request<{ products: MLProduct[] }>(endpoint);
    return response.products || [];
  }

  /**
   * Busca productos específicos de básquet
   */
  async searchBasketballProducts(
    category?: string,
    additionalParams?: MLSearchParams
  ): Promise<MLSearchResponse> {
    const params: MLSearchParams = {
      q: 'basquet basketball',
      ...additionalParams
    };

    if (category) {
      // El backend debería manejar categorías específicas
      params.category = category;
    }

    return this.searchProducts(params);
  }

  /**
   * Health check del backend
   */
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const endpoint = '/health';
    return this.request<{ status: string; timestamp: string }>(endpoint);
  }
}

// Instancia singleton del cliente de API del backend
export const backendAPI = new BackendAPI();

// Funciones helper envueltas para uso directo
export const searchProducts = (params: MLSearchParams) => backendAPI.searchProducts(params);
export const getProduct = (productId: string) => backendAPI.getProduct(productId);
export const getProducts = (productIds: string[]) => backendAPI.getProducts(productIds);
export const getProductDescription = (productId: string) => backendAPI.getProductDescription(productId);
export const getCategories = () => backendAPI.getCategories();
export const getCategory = (categoryId: string) => backendAPI.getCategory(categoryId);
export const getProductsByCategory = (categoryId: string, params?: Omit<MLSearchParams, 'category'>) => 
  backendAPI.getProductsByCategory(categoryId, params);
export const getFeaturedProducts = (limit?: number) => backendAPI.getFeaturedProducts(limit);
export const getSearchSuggestions = (query: string) => backendAPI.getSearchSuggestions(query);
export const getRelatedProducts = (productId: string) => backendAPI.getRelatedProducts(productId);
export const searchBasketballProducts = (category?: string, params?: MLSearchParams) => 
  backendAPI.searchBasketballProducts(category, params);
export const healthCheck = () => backendAPI.healthCheck();