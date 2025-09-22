/**
 * Configuración centralizada de la aplicación
 * Maneja las variables de entorno y feature flags
 */

// Tipo para las fuentes de datos disponibles
export type DataSource = 'mercadolibre' | 'backend' | 'mock';

// Configuración de APIs
export const API_CONFIG = {
  // Backend propio
  backend: {
    baseUrl: import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:3001/api/v1',
    timeout: parseInt(import.meta.env.VITE_BACKEND_TIMEOUT) || 10000,
    maxRetries: parseInt(import.meta.env.VITE_MAX_RETRIES) || 3,
    retryDelay: parseInt(import.meta.env.VITE_RETRY_DELAY) || 1000,
  },
  
  // Mercado Libre (configuración existente)
  mercadolibre: {
    baseUrl: import.meta.env.VITE_ML_API_URL || 'https://api.mercadolibre.com',
    siteId: 'MLA',
    clientId: import.meta.env.VITE_ML_CLIENT_ID || '',
    clientSecret: import.meta.env.VITE_ML_CLIENT_SECRET || '',
    redirectUri: import.meta.env.VITE_ML_REDIRECT_URI || '',
  },
  
  // Configuración general
  cache: {
    defaultTime: parseInt(import.meta.env.VITE_CACHE_TIME) || 300000, // 5 minutos
  }
} as const;

// Feature flags para migración progresiva
export const FEATURE_FLAGS = {
  enableBackendProducts: import.meta.env.VITE_ENABLE_BACKEND_PRODUCTS === 'true',
  enableBackendCategories: import.meta.env.VITE_ENABLE_BACKEND_CATEGORIES === 'true',
  enableBackendSearch: import.meta.env.VITE_ENABLE_BACKEND_SEARCH === 'true',
  enableBackendFeatured: import.meta.env.VITE_ENABLE_BACKEND_FEATURED === 'true',
  useMockData: import.meta.env.VITE_USE_MOCK_DATA === 'true',
  enableDebugLogs: import.meta.env.VITE_ENABLE_DEBUG_LOGS === 'true',
} as const;

// Configuración del modo de desarrollo
export const APP_MODE = {
  isDevelopment: import.meta.env.VITE_APP_MODE === 'development',
  dataSource: (import.meta.env.VITE_DATA_SOURCE as DataSource) || 'mock',
} as const;

// URLs heredadas de constants.ts
export const ML_API_BASE_URL = API_CONFIG.mercadolibre.baseUrl;
export const ML_SITE_ID = API_CONFIG.mercadolibre.siteId;

// Logger condicional
export const logger = {
  debug: (...args: any[]) => {
    if (FEATURE_FLAGS.enableDebugLogs) {
      console.debug('[DEBUG]', ...args);
    }
  },
  info: (...args: any[]) => {
    if (FEATURE_FLAGS.enableDebugLogs) {
      console.info('[INFO]', ...args);
    }
  },
  warn: (...args: any[]) => {
    console.warn('[WARN]', ...args);
  },
  error: (...args: any[]) => {
    console.error('[ERROR]', ...args);
  }
};

// Helper para determinar qué servicio usar
export const shouldUseBackend = (feature: keyof typeof FEATURE_FLAGS): boolean => {
  if (APP_MODE.dataSource === 'backend') return true;
  if (APP_MODE.dataSource === 'mock') return false;
  if (APP_MODE.dataSource === 'mercadolibre') return false;
  
  // Si no está especificado, usar feature flags
  return FEATURE_FLAGS[feature];
};

// Helper para logging de requests
export const logRequest = (service: string, endpoint: string, params?: any) => {
  logger.debug(`${service} Request:`, { endpoint, params });
};

export const logResponse = (service: string, endpoint: string, data?: any) => {
  logger.debug(`${service} Response:`, { endpoint, dataLength: Array.isArray(data) ? data.length : 'object' });
};

export const logError = (service: string, endpoint: string, error: any) => {
  logger.error(`${service} Error:`, { endpoint, error: error.message || error });
};