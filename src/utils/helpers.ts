/**
 * Formatea un precio en pesos argentinos
 */
export const formatPrice = (price: number, currency: string = 'ARS'): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

/**
 * Obtiene la URL base del backend para imágenes y recursos
 */
export const getBackendBaseUrl = (): string => {
  const apiUrl = import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:3001/api/v1';
  // Remover /api/v1 para obtener la URL base del servidor
  return apiUrl.replace(/\/api\/v\d+\/?$/, '');
};

/**
 * Construye la URL completa para una imagen del backend
 * @param imagePath - Ruta relativa de la imagen (ej: /uploads/deportes/imagen.png)
 * @returns URL completa de la imagen
 */
export const getBackendImageUrl = (imagePath: string | null): string | null => {
  if (!imagePath) return null;
  
  // Si ya es una URL completa, retornarla tal cual
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // Si es una ruta local del proyecto (ej: /stadium-deportes/assets/...)
  if (imagePath.startsWith('/stadium-deportes/')) {
    return imagePath;
  }
  
  // Construir URL completa del backend
  const baseUrl = getBackendBaseUrl();
  // Asegurar que la ruta comience con /
  const path = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  return `${baseUrl}${path}`;
};

/**
 * Formatea un número grande con separadores de miles
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-AR').format(num);
};

/**
 * Genera un slug a partir de un texto
 */
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remover acentos
    .replace(/[^a-z0-9\s-]/g, '') // Remover caracteres especiales
    .trim()
    .replace(/\s+/g, '-') // Reemplazar espacios con guiones
    .replace(/-+/g, '-'); // Remover guiones duplicados
};

/**
 * Trunca un texto a una longitud específica
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Valida si un email es válido
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Valida si un teléfono argentino es válido
 */
export const isValidPhone = (phone: string): boolean => {
  // Acepta formatos: +54 11 1234-5678, 011 1234-5678, 11 1234-5678, etc.
  const phoneRegex = /^(\+?54\s?)?(\d{2,4})\s?\d{4}[\s-]?\d{4}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * Formatea un número de teléfono argentino
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    // Formato: 11 1234-5678
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 6)}-${cleaned.slice(6)}`;
  }
  
  if (cleaned.length === 12 && cleaned.startsWith('54')) {
    // Formato: +54 11 1234-5678
    return `+54 ${cleaned.slice(2, 4)} ${cleaned.slice(4, 8)}-${cleaned.slice(8)}`;
  }
  
  return phone; // Retornar original si no coincide con formatos esperados
};

/**
 * Debounce function para optimizar búsquedas
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Convierte bytes a formato legible
 */
export const formatBytes = (bytes: number, decimals: number = 2): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

/**
 * Obtiene la URL de imagen optimizada de Mercado Libre
 */
export const getOptimizedImageUrl = (
  originalUrl: string, 
  width: number = 500, 
  height: number = 500
): string => {
  if (!originalUrl) return '';
  
  // ML permite redimensionar imágenes agregando parámetros
  // Reemplazar el tamaño en la URL si existe un patrón conocido
  const newUrl = originalUrl
    .replace(/(-[IO])\.jpg$/, `-F.jpg`) // Cambiar a formato estándar
    .replace(/\/(\d+)x(\d+)\//, `/${width}x${height}/`); // Cambiar dimensiones
  
  return newUrl;
};

/**
 * Calcula el descuento porcentual
 */
export const calculateDiscount = (originalPrice: number, currentPrice: number): number => {
  if (originalPrice <= currentPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

/**
 * Genera un ID único simple
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Convierte un objeto a query string para URLs
 */
export const objectToQueryString = (obj: Record<string, any>): string => {
  const params = new URLSearchParams();
  
  Object.entries(obj).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, String(value));
    }
  });
  
  return params.toString();
};

/**
 * Función para manejar errores de forma consistente
 */
export const handleError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  return 'Ha ocurrido un error inesperado';
};

/**
 * Función para storage del navegador con manejo de errores
 */
export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  
  set: (key: string, value: any): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn(`No se pudo guardar ${key} en localStorage`);
    }
  },
  
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch {
      console.warn(`No se pudo eliminar ${key} de localStorage`);
    }
  }
};