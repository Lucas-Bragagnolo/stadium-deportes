import type { MLUser, MLProduct, MLCategory, MLSearchParams, MLSearchResponse } from './mercadolibre';

// Re-exportar tipos de Mercado Libre
export * from './mercadolibre';

// Tipos para el carrito de compras
export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
  availableQuantity: number;
  variationId?: number;
  attributes?: {
    name: string;
    value: string;
  }[];
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Tipos para cotizaciones
export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: 'floor_installation' | 'equipment_installation' | 'maintenance' | 'other';
  location: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  description: string;
  projectSize?: string;
  budget?: string;
  timeline?: string;
}

export interface Quote {
  id: string;
  formData: QuoteFormData;
  status: 'pending' | 'reviewed' | 'quoted' | 'accepted' | 'rejected';
  createdAt: string;
  estimatedPrice?: number;
  notes?: string;
}

// Tipos para el formulario de checkout
export interface CheckoutData {
  items: CartItem[];
  total: number;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  billingAddress?: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod: 'mercadopago' | 'transfer' | 'cash';
}

// Tipos para filtros de productos
export interface ProductFilters {
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  condition?: 'new' | 'used' | 'all';
  shipping?: 'free' | 'paid' | 'all';
  sort?: 'relevance' | 'price_asc' | 'price_desc' | 'newest';
  brand?: string;
  size?: string;
  color?: string;
}

// Tipos para estado de la aplicación
export interface AppState {
  isLoading: boolean;
  error: string | null;
  user: MLUser | null;
  isAuthenticated: boolean;
}

// Tipos para navegación
export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavigationItem[];
}

// Tipos para la API de respuesta genérica
export interface APIResponse<T> {
  data: T;
  status: 'success' | 'error';
  message?: string;
  error?: string;
}

// Tipos para notificaciones
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    handler: () => void;
  };
}

// Utilidades de tipos
export type Nullable<T> = T | null;
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// ===================================
// TIPOS PARA BACKEND PROPIO
// ===================================

// Parámetros extendidos para búsquedas en el backend
export interface BackendSearchParams extends MLSearchParams {
  price_min?: number;
  price_max?: number;
  brand?: string;
  rating_min?: number;
  in_stock?: boolean;
  tags?: string[];
}

// Respuesta del backend con metadatos adicionales
export interface BackendSearchResponse extends MLSearchResponse {
  search_time?: number;
  suggestions?: string[];
  facets?: BackendFacet[];
}

export interface BackendFacet {
  name: string;
  values: Array<{
    value: string;
    count: number;
    selected?: boolean;
  }>;
}

// Producto con información adicional del backend
export interface BackendProduct extends MLProduct {
  seo_url?: string;
  brand_info?: {
    name: string;
    logo?: string;
    description?: string;
  };
  stock_info?: {
    available: number;
    reserved: number;
    last_updated: string;
  };
  analytics?: {
    views: number;
    purchases: number;
    rating_count: number;
  };
}

// Categoría extendida del backend
export interface BackendCategory extends MLCategory {
  seo_url?: string;
  description?: string;
  parent_id?: string;
  level?: number;
  is_active?: boolean;
  sort_order?: number;
}

// Tipos para respuestas de endpoints específicos del backend
export interface BackendHealthResponse {
  status: 'ok' | 'error';
  timestamp: string;
  version?: string;
  services?: {
    database: 'ok' | 'error';
    cache: 'ok' | 'error';
    external_apis: 'ok' | 'error';
  };
}

export interface BackendProductBatchResponse {
  products: BackendProduct[];
  not_found: string[];
  total: number;
}

export interface BackendCategoriesResponse {
  categories: BackendCategory[];
  total: number;
  tree?: BackendCategoryTree[];
}

export interface BackendCategoryTree {
  id: string;
  name: string;
  children?: BackendCategoryTree[];
  product_count?: number;
}

// Tipos de unión para mejor compatibilidad
export type DataSource = 'mercadolibre' | 'backend' | 'mock';

export type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'best_sellers' | 'highest_rated';

// Tipos para configuración del servicio
export interface ServiceConfig {
  source: DataSource;
  baseUrl?: string;
  timeout?: number;
  retries?: number;
  cache?: boolean;
  fallback?: boolean;
}

// Tipo para el estado del servicio
export interface ServiceStatus {
  service: string;
  status: 'ok' | 'error' | 'degraded';
  timestamp: string;
  latency?: number;
  error?: string;
}

// Tipos para manejo de errores específicos de APIs
export interface APIError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
  service: string;
}

// Tipo para parámetros de búsqueda unificados
export type UnifiedSearchParams = BackendSearchParams & {
  include_variants?: boolean;
  include_related?: boolean;
  include_reviews?: boolean;
};

// Tipo para respuesta de búsqueda unificada
export type UnifiedSearchResponse = BackendSearchResponse & {
  source: DataSource;
  cached: boolean;
  response_time: number;
};