import type { 
  MLProduct, 
  MLCategory, 
  MLSearchParams, 
  MLSearchResponse
} from '../types';

import { APP_MODE, shouldUseBackend, logger } from '../config/app';

// Import dinámico de servicios para evitar problemas de dependencias circulares
import * as mlService from './mercadolibre';
import * as backendService from './backend';
import * as mockService from './mock';

/**
 * Servicio principal que actúa como router entre diferentes fuentes de datos
 * Basado en configuración y feature flags
 */
class DataService {
  
  /**
   * Determina qué servicio usar para una operación específica
   */
  private getService(feature?: keyof typeof import('../config/app').FEATURE_FLAGS) {
    switch (APP_MODE.dataSource) {
      case 'mock':
        logger.debug('Using Mock Service');
        return mockService;
      
      case 'backend':
        logger.debug('Using Backend Service');
        return backendService;
      
      case 'mercadolibre':
        logger.debug('Using Mercado Libre Service');
        return mlService;
      
      default:
        // Si no está especificado el dataSource, usar feature flags
        if (feature && shouldUseBackend(feature)) {
          logger.debug(`Using Backend Service (feature: ${feature})`);
          return backendService;
        }
        
        logger.debug('Using Mercado Libre Service (default)');
        return mlService;
    }
  }

  /**
   * Wrapper con manejo de errores y fallback
   */
  private async withFallback<T>(
    primaryOperation: () => Promise<T>,
    fallbackOperation?: () => Promise<T>,
    operationName?: string
  ): Promise<T> {
    try {
      return await primaryOperation();
    } catch (error) {
      logger.error(`Error in ${operationName}:`, error);
      
      if (fallbackOperation) {
        logger.info(`Trying fallback for ${operationName}`);
        try {
          return await fallbackOperation();
        } catch (fallbackError) {
          logger.error(`Fallback failed for ${operationName}:`, fallbackError);
          throw error; // Lanzar el error original
        }
      }
      
      throw error;
    }
  }

  /**
   * Busca productos
   */
  async searchProducts(params: MLSearchParams): Promise<MLSearchResponse> {
    const service = this.getService('enableBackendProducts');
    
    // Si estamos usando el backend, intentar fallback a ML en caso de error
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.searchProducts(params),
        () => mlService.searchProducts(params),
        'searchProducts'
      );
    }
    
    return service.searchProducts(params);
  }

  /**
   * Obtiene un producto por ID
   */
  async getProduct(productId: string): Promise<MLProduct> {
    const service = this.getService('enableBackendProducts');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getProduct(productId),
        () => mlService.getProduct(productId),
        'getProduct'
      );
    }
    
    return service.getProduct(productId);
  }

  /**
   * Obtiene múltiples productos por sus IDs
   */
  async getProducts(productIds: string[]): Promise<MLProduct[]> {
    const service = this.getService('enableBackendProducts');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getProducts(productIds),
        () => mlService.getProducts(productIds),
        'getProducts'
      );
    }
    
    return service.getProducts(productIds);
  }

  /**
   * Obtiene la descripción de un producto
   */
  async getProductDescription(productId: string): Promise<string> {
    const service = this.getService('enableBackendProducts');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getProductDescription(productId),
        () => mlService.getProductDescription(productId),
        'getProductDescription'
      );
    }
    
    return service.getProductDescription(productId);
  }

  /**
   * Obtiene las categorías disponibles
   */
  async getCategories(): Promise<MLCategory[]> {
    const service = this.getService('enableBackendCategories');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getCategories(),
        () => mlService.getCategories(),
        'getCategories'
      );
    }
    
    return service.getCategories();
  }

  /**
   * Obtiene una categoría por ID
   */
  async getCategory(categoryId: string): Promise<MLCategory> {
    const service = this.getService('enableBackendCategories');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getCategory(categoryId),
        () => mlService.getCategory(categoryId),
        'getCategory'
      );
    }
    
    return service.getCategory(categoryId);
  }

  /**
   * Busca productos por categoría
   */
  async getProductsByCategory(
    categoryId: string, 
    additionalParams?: Omit<MLSearchParams, 'category'>
  ): Promise<MLSearchResponse> {
    const service = this.getService('enableBackendProducts');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getProductsByCategory(categoryId, additionalParams),
        () => mlService.getProductsByCategory(categoryId, additionalParams),
        'getProductsByCategory'
      );
    }
    
    return service.getProductsByCategory(categoryId, additionalParams);
  }

  /**
   * Obtiene productos destacados
   */
  async getFeaturedProducts(limit: number = 12): Promise<MLProduct[]> {
    const service = this.getService('enableBackendFeatured');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getFeaturedProducts(limit),
        () => mlService.getFeaturedProducts(limit),
        'getFeaturedProducts'
      );
    }
    
    return service.getFeaturedProducts(limit);
  }

  /**
   * Obtiene sugerencias de búsqueda
   */
  async getSearchSuggestions(query: string): Promise<string[]> {
    const service = this.getService('enableBackendSearch');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getSearchSuggestions(query),
        () => mlService.getSearchSuggestions(query),
        'getSearchSuggestions'
      );
    }
    
    return service.getSearchSuggestions(query);
  }

  /**
   * Obtiene productos relacionados
   */
  async getRelatedProducts(productId: string): Promise<MLProduct[]> {
    const service = this.getService('enableBackendProducts');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.getRelatedProducts(productId),
        () => mlService.getRelatedProducts(productId),
        'getRelatedProducts'
      );
    }
    
    return service.getRelatedProducts(productId);
  }

  /**
   * Busca productos específicos de básquet
   */
  async searchBasketballProducts(
    category?: string,
    additionalParams?: MLSearchParams
  ): Promise<MLSearchResponse> {
    const service = this.getService('enableBackendProducts');
    
    if (service === backendService && APP_MODE.dataSource !== 'backend') {
      return this.withFallback(
        () => service.searchBasketballProducts(category, additionalParams),
        () => mlService.searchBasketballProducts(category, additionalParams),
        'searchBasketballProducts'
      );
    }
    
    return service.searchBasketballProducts(category, additionalParams);
  }

  /**
   * Health check del servicio activo
   */
  async healthCheck(): Promise<{ service: string; status: string; timestamp: string }> {
    const service = this.getService();
    const serviceName = service === mockService ? 'mock' : 
                       service === backendService ? 'backend' : 'mercadolibre';
    
    try {
      if (service === backendService && 'healthCheck' in service) {
        const result = await service.healthCheck();
        return {
          service: serviceName,
          ...result
        };
      }
      
      // Para otros servicios, devolver un health check básico
      return {
        service: serviceName,
        status: 'ok',
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        service: serviceName,
        status: 'error',
        timestamp: new Date().toISOString()
      };
    }
  }
}

// Instancia singleton del servicio de datos
export const dataService = new DataService();

// Funciones helper envueltas para uso directo (mantienen compatibilidad)
export const searchProducts = (params: MLSearchParams) => dataService.searchProducts(params);
export const getProduct = (productId: string) => dataService.getProduct(productId);
export const getProducts = (productIds: string[]) => dataService.getProducts(productIds);
export const getProductDescription = (productId: string) => dataService.getProductDescription(productId);
export const getCategories = () => dataService.getCategories();
export const getCategory = (categoryId: string) => dataService.getCategory(categoryId);
export const getProductsByCategory = (categoryId: string, params?: Omit<MLSearchParams, 'category'>) => 
  dataService.getProductsByCategory(categoryId, params);
export const getFeaturedProducts = (limit?: number) => dataService.getFeaturedProducts(limit);
export const getSearchSuggestions = (query: string) => dataService.getSearchSuggestions(query);
export const getRelatedProducts = (productId: string) => dataService.getRelatedProducts(productId);
export const searchBasketballProducts = (category?: string, params?: MLSearchParams) => 
  dataService.searchBasketballProducts(category, params);
export const healthCheck = () => dataService.healthCheck();