/**
 * Tipos para la API de Stadium Deportes
 * Interfaces para requests, responses, paginación y filtros
 */

import type { Producto, Categoria, Marca, Coleccion } from './producto';

// ============================================
// TIPOS DE PAGINACIÓN
// ============================================

export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// ============================================
// TIPOS DE ORDENAMIENTO
// ============================================

export type SortOrder = 'asc' | 'desc';

export type ProductSortField = 
  | 'nombre'
  | 'precio'
  | 'fechaDeCreacion'
  | 'stock'
  | 'relevance';

export interface SortParams {
  sortBy?: ProductSortField;
  sortOrder?: SortOrder;
}

// ============================================
// FILTROS DE PRODUCTOS
// ============================================

export interface ProductFilters {
  // Filtros de texto
  search?: string;
  
  // Filtros de categorización
  categorias?: string[];
  marcas?: string[];
  deportes?: string[];
  colecciones?: string[];
  
  // Filtros de precio
  precioMin?: number;
  precioMax?: number;
  
  // Filtros de disponibilidad
  soloConStock?: boolean;
  soloDestacados?: boolean;
  soloActivos?: boolean;
  
  // Filtros de atributos dinámicos
  atributos?: Record<string, string[]>;
}

export interface ProductListParams extends PaginationParams, SortParams, ProductFilters {}

// ============================================
// RESPONSES DE PRODUCTOS
// ============================================

export interface ProductListResponse extends PaginatedResponse<Producto> {
  filters: {
    availableDeportes: string[];
    availableMarcas: Marca[];
    availableCategorias: Categoria[];
    availableColecciones: Coleccion[];
    priceRange: {
      min: number;
      max: number;
    };
    availableAtributos: Record<string, string[]>;
  };
}

export interface ProductDetailResponse {
  data: Producto;
  relatedProducts?: Producto[];
}

export interface ProductSearchResponse extends PaginatedResponse<Producto> {
  query: string;
  suggestions?: string[];
}

// ============================================
// REQUESTS DE PRODUCTOS
// ============================================

export interface CreateProductRequest {
  sku: string;
  nombre: string;
  descripcion: string;
  precio: number;
  precioDeDescuento?: number;
  stock: number;
  estaActivo?: boolean;
  destacado?: boolean;
  imagenes: Array<{
    url: string;
    textoAlternativo?: string;
  }>;
  categoriaIds: string[];
  marcaId?: string;
  coleccionIds?: string[];
  deporte?: string;
  atributos?: Array<{
    nombre: string;
    valor: string;
  }>;
  dimensiones?: {
    alto: number;
    ancho: number;
    profundidad: number;
    peso: number;
  };
  variantes?: Array<{
    sku: string;
    stock: number;
    precio?: number;
    precioDeDescuento?: number;
    opciones: Array<{
      nombre: string;
      valor: string;
    }>;
    imagenes?: Array<{
      url: string;
      textoAlternativo?: string;
    }>;
  }>;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  id: string;
}

// ============================================
// RESPONSES DE CATEGORÍAS
// ============================================

export interface CategoryListResponse {
  data: Categoria[];
}

export interface CategoryDetailResponse {
  data: Categoria;
  productCount: number;
}

// ============================================
// RESPONSES DE MARCAS
// ============================================

export interface BrandListResponse {
  data: Marca[];
}

export interface BrandDetailResponse {
  data: Marca;
  productCount: number;
}

// ============================================
// RESPONSES DE COLECCIONES
// ============================================

export interface CollectionListResponse {
  data: Coleccion[];
}

export interface CollectionDetailResponse {
  data: Coleccion;
  products: Producto[];
}

// ============================================
// TIPOS DE BÚSQUEDA
// ============================================

export interface SearchParams {
  q: string;
  page?: number;
  limit?: number;
  filters?: ProductFilters;
}

export interface SearchSuggestion {
  text: string;
  type: 'product' | 'category' | 'brand' | 'deporte';
  id?: string;
}

export interface SearchSuggestionsResponse {
  suggestions: SearchSuggestion[];
  popularSearches?: string[];
}

// ============================================
// RESPONSES DE DEPORTES
// ============================================

export interface DeporteInfo {
  id: number;
  nombre: string;
  imagen: string | null;
  principal: boolean;
}

export interface DeportesListResponse {
  success: boolean;
  total: number;
  deportes: DeporteInfo[];
}

// ============================================
// TIPOS DE ERROR
// ============================================

export interface ApiErrorResponse {
  success: false;
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
}

// ============================================
// TIPOS GENERALES DE RESPUESTA
// ============================================

export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

// ============================================
// QUERY KEYS PARA REACT QUERY
// ============================================

export const queryKeys = {
  products: {
    all: ['products'] as const,
    lists: () => [...queryKeys.products.all, 'list'] as const,
    list: (params: ProductListParams) => [...queryKeys.products.lists(), params] as const,
    details: () => [...queryKeys.products.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.products.details(), id] as const,
    search: (query: string, params?: ProductFilters) => [...queryKeys.products.all, 'search', query, params] as const,
    featured: () => [...queryKeys.products.all, 'featured'] as const,
    byCategory: (categorySlug: string) => [...queryKeys.products.all, 'category', categorySlug] as const,
    byBrand: (brandSlug: string) => [...queryKeys.products.all, 'brand', brandSlug] as const,
    byDeporte: (deporte: string) => [...queryKeys.products.all, 'deporte', deporte] as const,
    byCollection: (collectionSlug: string) => [...queryKeys.products.all, 'collection', collectionSlug] as const,
    related: (productId: string) => [...queryKeys.products.all, 'related', productId] as const,
  },
  categories: {
    all: ['categories'] as const,
    list: () => [...queryKeys.categories.all, 'list'] as const,
    detail: (slug: string) => [...queryKeys.categories.all, 'detail', slug] as const,
  },
  brands: {
    all: ['brands'] as const,
    list: () => [...queryKeys.brands.all, 'list'] as const,
    detail: (slug: string) => [...queryKeys.brands.all, 'detail', slug] as const,
  },
  collections: {
    all: ['collections'] as const,
    list: () => [...queryKeys.collections.all, 'list'] as const,
    detail: (slug: string) => [...queryKeys.collections.all, 'detail', slug] as const,
  },
  deportes: {
    all: ['deportes'] as const,
    list: () => [...queryKeys.deportes.all, 'list'] as const,
  },
  search: {
    suggestions: (query: string) => ['search', 'suggestions', query] as const,
  },
} as const;
