/**
 * Cliente API base para Stadium Deportes
 * Configuración centralizada para todas las peticiones HTTP
 */

// Configuración base de la API
const API_BASE_URL = import.meta.env.VITE_BACKEND_API_URL || 'https://stadium.planbsistemas.com.ar/api';
const API_TIMEOUT = Number(import.meta.env.VITE_BACKEND_TIMEOUT) || 30000;
const DEBUG_MODE = import.meta.env.VITE_ENABLE_DEBUG_LOGS === 'true';

// Log de configuración al cargar
console.log('[API Client] Configuration:', {
  API_BASE_URL,
  API_TIMEOUT,
  DEBUG_MODE,
  VITE_BACKEND_API_URL: import.meta.env.VITE_BACKEND_API_URL,
});

// Función de logging condicional
const logDebug = (message: string, data?: unknown) => {
  if (DEBUG_MODE) {
    console.log(`[API Client] ${message}`, data || '');
  }
};

// Tipos para el cliente API
export interface ApiConfig {
  baseURL: string;
  timeout: number;
  headers: Record<string, string>;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  errors?: Record<string, string[]>;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

// Clase de error personalizada para la API
export class ApiRequestError extends Error {
  public status: number;
  public code?: string;
  public errors?: Record<string, string[]>;

  constructor(error: ApiError) {
    super(error.message);
    this.name = 'ApiRequestError';
    this.status = error.status;
    this.code = error.code;
    this.errors = error.errors;
  }
}

// Configuración por defecto
const defaultConfig: ApiConfig = {
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// Token de autenticación (si es necesario)
let authToken: string | null = null;

export const setAuthToken = (token: string | null) => {
  authToken = token;
};

export const getAuthToken = () => authToken;

// Función para construir headers
const buildHeaders = (customHeaders?: Record<string, string>): Record<string, string> => {
  const headers: Record<string, string> = {
    ...defaultConfig.headers,
    ...customHeaders,
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
};

// Función para construir URL con query params
const buildUrl = (endpoint: string, params?: Record<string, unknown>): string => {
  const url = new URL(`${defaultConfig.baseURL}${endpoint}`);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          // Para arrays, los agregamos como múltiples parámetros o como string separado por comas
          if (value.length > 0) {
            url.searchParams.append(key, value.join(','));
          }
        } else {
          url.searchParams.append(key, String(value));
        }
      }
    });
  }
  
  return url.toString();
};

// Función para manejar respuestas
const handleResponse = async <T>(response: Response): Promise<T> => {
  // Si no hay contenido, retornar objeto vacío
  if (response.status === 204) {
    return {} as T;
  }

  const contentType = response.headers.get('content-type');
  
  // Si la respuesta no es JSON
  if (!contentType?.includes('application/json')) {
    if (!response.ok) {
      throw new ApiRequestError({
        message: 'Error en la respuesta del servidor',
        status: response.status,
      });
    }
    return {} as T;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new ApiRequestError({
      message: data.message || `Error ${response.status}`,
      status: response.status,
      code: data.code,
      errors: data.errors,
    });
  }

  return data;
};

// Función para manejar timeout
const fetchWithTimeout = async (
  url: string,
  options: RequestInit,
  timeout: number
): Promise<Response> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiRequestError({
        message: 'La solicitud excedió el tiempo de espera',
        status: 408,
        code: 'TIMEOUT',
      });
    }
    throw error;
  }
};

// Cliente API principal
export const apiClient = {
  /**
   * Petición GET
   */
  async get<T>(
    endpoint: string,
    params?: Record<string, unknown>,
    customHeaders?: Record<string, string>
  ): Promise<T> {
    const url = buildUrl(endpoint, params);
    const headers = buildHeaders(customHeaders);

    // Log siempre para depuración
    console.log(`[API Client] GET Request to: ${url}`);
    logDebug(`GET ${endpoint}`, params);

    try {
      const response = await fetchWithTimeout(
        url,
        {
          method: 'GET',
          headers,
        },
        defaultConfig.timeout
      );

      const data = await handleResponse<T>(response);
      console.log(`[API Client] GET ${endpoint} - Success`, data);
      logDebug(`GET ${endpoint} - Success`);
      return data;
    } catch (error) {
      console.error(`[API Client] GET ${endpoint} - Error`, error);
      logDebug(`GET ${endpoint} - Error`, error);
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError({
        message: 'Error de conexión con el servidor',
        status: 0,
        code: 'NETWORK_ERROR',
      });
    }
  },

  /**
   * Petición POST
   */
  async post<T>(
    endpoint: string,
    body?: unknown,
    customHeaders?: Record<string, string>
  ): Promise<T> {
    const url = `${defaultConfig.baseURL}${endpoint}`;
    const headers = buildHeaders(customHeaders);

    try {
      const response = await fetchWithTimeout(
        url,
        {
          method: 'POST',
          headers,
          body: body ? JSON.stringify(body) : undefined,
        },
        defaultConfig.timeout
      );

      return handleResponse<T>(response);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError({
        message: 'Error de conexión con el servidor',
        status: 0,
        code: 'NETWORK_ERROR',
      });
    }
  },

  /**
   * Petición PUT
   */
  async put<T>(
    endpoint: string,
    body?: unknown,
    customHeaders?: Record<string, string>
  ): Promise<T> {
    const url = `${defaultConfig.baseURL}${endpoint}`;
    const headers = buildHeaders(customHeaders);

    try {
      const response = await fetchWithTimeout(
        url,
        {
          method: 'PUT',
          headers,
          body: body ? JSON.stringify(body) : undefined,
        },
        defaultConfig.timeout
      );

      return handleResponse<T>(response);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError({
        message: 'Error de conexión con el servidor',
        status: 0,
        code: 'NETWORK_ERROR',
      });
    }
  },

  /**
   * Petición PATCH
   */
  async patch<T>(
    endpoint: string,
    body?: unknown,
    customHeaders?: Record<string, string>
  ): Promise<T> {
    const url = `${defaultConfig.baseURL}${endpoint}`;
    const headers = buildHeaders(customHeaders);

    try {
      const response = await fetchWithTimeout(
        url,
        {
          method: 'PATCH',
          headers,
          body: body ? JSON.stringify(body) : undefined,
        },
        defaultConfig.timeout
      );

      return handleResponse<T>(response);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError({
        message: 'Error de conexión con el servidor',
        status: 0,
        code: 'NETWORK_ERROR',
      });
    }
  },

  /**
   * Petición DELETE
   */
  async delete<T>(
    endpoint: string,
    customHeaders?: Record<string, string>
  ): Promise<T> {
    const url = `${defaultConfig.baseURL}${endpoint}`;
    const headers = buildHeaders(customHeaders);

    try {
      const response = await fetchWithTimeout(
        url,
        {
          method: 'DELETE',
          headers,
        },
        defaultConfig.timeout
      );

      return handleResponse<T>(response);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError({
        message: 'Error de conexión con el servidor',
        status: 0,
        code: 'NETWORK_ERROR',
      });
    }
  },
};

export default apiClient;
