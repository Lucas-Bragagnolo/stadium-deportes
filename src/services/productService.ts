/**
 * Servicio de Productos
 * Funciones para interactuar con la API de productos
 * Soporta modo mock para desarrollo sin backend
 */

import { apiClient } from './apiClient';
import { mockAdapter, shouldUseMock } from './mockAdapter';
import type { Producto, Categoria, Marca, Coleccion } from '../types/producto';
import type {
  ProductListParams,
  ProductListResponse,
  ProductDetailResponse,
  ProductSearchResponse,
  SearchSuggestionsResponse,
  PaginatedResponse,
} from '../types/api';

// Endpoints de la API
const ENDPOINTS = {
  products: '/productos/lista.php',
  productDetail: '/productos/lista.php', // El ID se pasa como query param
  productBySlug: (slug: string) => `/products/slug/${slug}`,
  productSearch: '/products/search',
  productSuggestions: '/products/suggestions',
  productsFeatured: '/products/featured',
  productsByCategory: (slug: string) => `/products/category/${slug}`,
  productsByBrand: (slug: string) => `/products/brand/${slug}`,
  productsByDeporte: (deporte: string) => `/products/deporte/${deporte}`,
  productsByCollection: (slug: string) => `/products/collection/${slug}`,
  relatedProducts: (id: string) => `/products/${id}/related`,
};

// Interfaz para la respuesta raw de la API (lista)
interface ApiRawResponse {
  data: Producto[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Interfaz para la respuesta de detalle de producto
interface ApiProductDetailResponse {
  success: boolean;
  data: Producto;
}

/**
 * Transforma la respuesta de la API al formato esperado por el frontend
 */
function transformApiResponse(rawResponse: ApiRawResponse): ProductListResponse {
  const { data, pagination } = rawResponse;
  
  // Extraer filtros disponibles de los productos
  const deportes = new Set<string>();
  const marcas = new Map<string, Marca>();
  const categorias = new Map<string, Categoria>();
  const colecciones = new Map<string, Coleccion>();
  const atributos: Record<string, Set<string>> = {};
  let minPrice = Infinity;
  let maxPrice = 0;

  data.forEach(producto => {
    // Deportes
    if (producto.deporte && producto.deporte !== '0' && producto.deporte !== '') {
      deportes.add(producto.deporte);
    }

    // Marcas
    if (producto.marca) {
      marcas.set(producto.marca.id, producto.marca);
    }

    // Categorías
    producto.categorias?.forEach(cat => {
      categorias.set(cat.id, cat);
    });

    // Colecciones
    producto.colecciones?.forEach(col => {
      colecciones.set(col.id, col);
    });

    // Atributos
    producto.atributos?.forEach(attr => {
      if (!atributos[attr.nombre]) {
        atributos[attr.nombre] = new Set();
      }
      atributos[attr.nombre].add(attr.valor);
    });

    // Precios (solo si es mayor a 0)
    const precio = producto.precioDeDescuento || producto.precio;
    if (precio > 0) {
      minPrice = Math.min(minPrice, precio);
      maxPrice = Math.max(maxPrice, precio);
    }
  });

  // Si no hay precios válidos, usar valores por defecto
  if (minPrice === Infinity) minPrice = 0;
  if (maxPrice === 0) maxPrice = 999999;

  return {
    data,
    pagination: {
      currentPage: pagination.page,
      totalPages: pagination.totalPages,
      totalItems: pagination.total,
      itemsPerPage: pagination.limit,
      hasNextPage: pagination.page < pagination.totalPages,
      hasPrevPage: pagination.page > 1,
    },
    filters: {
      availableDeportes: Array.from(deportes).sort(),
      availableMarcas: Array.from(marcas.values()),
      availableCategorias: Array.from(categorias.values()),
      availableColecciones: Array.from(colecciones.values()),
      priceRange: {
        min: minPrice,
        max: maxPrice,
      },
      availableAtributos: Object.fromEntries(
        Object.entries(atributos).map(([key, values]) => [key, Array.from(values).sort()])
      ),
    },
  };
}

/**
 * Servicio de productos
 */
export const productService = {
  /**
   * Obtener lista de productos con filtros y paginación
   */
  async getProducts(params?: ProductListParams): Promise<ProductListResponse> {
    // Usar mock si está habilitado
    if (shouldUseMock()) {
      return mockAdapter.getProducts(params);
    }

    // Transformar los filtros de arrays a formato de query params
    const queryParams: Record<string, unknown> = {};
    
    if (params) {
      const {
        page,
        limit,
        offset,
        sortBy,
        sortOrder,
        search,
        categorias,
        marcas,
        deportes,
        colecciones,
        precioMin,
        precioMax,
        soloConStock,
        soloDestacados,
        soloActivos,
        atributos,
      } = params;

      if (page !== undefined) queryParams.page = page;
      if (limit !== undefined) queryParams.limit = limit;
      if (offset !== undefined) queryParams.offset = offset;
      if (sortBy) queryParams.sortBy = sortBy;
      if (sortOrder) queryParams.sortOrder = sortOrder;
      if (search) queryParams.search = search;
      if (categorias?.length) queryParams.categorias = categorias;
      if (marcas?.length) queryParams.marcas = marcas;
      if (deportes?.length) queryParams.deportes = deportes;
      if (colecciones?.length) queryParams.colecciones = colecciones;
      if (precioMin !== undefined) queryParams.precioMin = precioMin;
      if (precioMax !== undefined) queryParams.precioMax = precioMax;
      if (soloConStock) queryParams.soloConStock = soloConStock;
      if (soloDestacados) queryParams.soloDestacados = soloDestacados;
      if (soloActivos) queryParams.soloActivos = soloActivos;
      
      // Transformar atributos a query params
      if (atributos) {
        Object.entries(atributos).forEach(([key, values]) => {
          if (values.length > 0) {
            queryParams[`attr_${key}`] = values;
          }
        });
      }
    }

    try {
      // Intentar obtener datos de la API
      console.log('[ProductService] Fetching from API:', ENDPOINTS.products, queryParams);
      const rawResponse = await apiClient.get<ApiRawResponse>(ENDPOINTS.products, queryParams);
      console.log('[ProductService] API Response received:', rawResponse);
      // Transformar la respuesta de la API al formato esperado por el frontend
      const transformed = transformApiResponse(rawResponse);
      console.log('[ProductService] Transformed response:', transformed);
      return transformed;
    } catch (error) {
      // Si la API falla, usar datos mock como fallback
      console.warn('[ProductService] API failed, using mock data as fallback:', error);
      return mockAdapter.getProducts(params);
    }
  },

  /**
   * Obtener detalle de un producto por ID
   */
  async getProductById(id: string): Promise<ProductDetailResponse> {
    if (shouldUseMock()) {
      return mockAdapter.getProductById(id);
    }
    try {
      console.log('[ProductService] Fetching product detail for ID:', id);
      // La API de detalle devuelve { success: true, data: Producto }
      const rawResponse = await apiClient.get<ApiProductDetailResponse>(ENDPOINTS.productDetail, { id });
      console.log('[ProductService] Product detail response:', rawResponse);
      console.log('[ProductService] Product variantes:', rawResponse.data?.variantes);
      
      // Verificar que la respuesta sea exitosa y tenga datos
      if (!rawResponse.success || !rawResponse.data) {
        throw new Error('Producto no encontrado');
      }
      
      return { data: rawResponse.data };
    } catch (error) {
      console.warn('[ProductService] API failed for product detail, using mock:', error);
      return mockAdapter.getProductById(id);
    }
  },

  /**
   * Obtener detalle de un producto por slug
   */
  async getProductBySlug(slug: string): Promise<ProductDetailResponse> {
    if (shouldUseMock()) {
      // Para mock, buscar por ID o slug
      return mockAdapter.getProductById(slug);
    }
    try {
      return await apiClient.get<ProductDetailResponse>(ENDPOINTS.productBySlug(slug));
    } catch (error) {
      console.warn('[ProductService] API failed for product by slug, using mock:', error);
      return mockAdapter.getProductById(slug);
    }
  },

  /**
   * Buscar productos
   */
  async searchProducts(
    query: string,
    params?: Omit<ProductListParams, 'search'>
  ): Promise<ProductSearchResponse> {
    if (shouldUseMock()) {
      return mockAdapter.searchProducts(query, params);
    }

    const queryParams: Record<string, unknown> = {
      q: query,
      ...params,
    };

    return apiClient.get<ProductSearchResponse>(ENDPOINTS.productSearch, queryParams);
  },

  /**
   * Obtener sugerencias de búsqueda
   */
  async getSearchSuggestions(query: string): Promise<SearchSuggestionsResponse> {
    if (shouldUseMock()) {
      return mockAdapter.getSearchSuggestions(query);
    }
    return apiClient.get<SearchSuggestionsResponse>(ENDPOINTS.productSuggestions, { q: query });
  },

  /**
   * Obtener productos destacados
   */
  async getFeaturedProducts(limit?: number): Promise<PaginatedResponse<Producto>> {
    if (shouldUseMock()) {
      return mockAdapter.getFeaturedProducts(limit);
    }
    const params = limit ? { limit } : undefined;
    return apiClient.get<PaginatedResponse<Producto>>(ENDPOINTS.productsFeatured, params);
  },

  /**
   * Obtener productos por categoría
   */
  async getProductsByCategory(
    categorySlug: string,
    params?: ProductListParams
  ): Promise<ProductListResponse> {
    if (shouldUseMock()) {
      return mockAdapter.getProducts({ ...params, categorias: [categorySlug] });
    }
    return apiClient.get<ProductListResponse>(
      ENDPOINTS.productsByCategory(categorySlug),
      params as Record<string, unknown>
    );
  },

  /**
   * Obtener productos por marca
   */
  async getProductsByBrand(
    brandSlug: string,
    params?: ProductListParams
  ): Promise<ProductListResponse> {
    if (shouldUseMock()) {
      return mockAdapter.getProducts({ ...params, marcas: [brandSlug] });
    }
    return apiClient.get<ProductListResponse>(
      ENDPOINTS.productsByBrand(brandSlug),
      params as Record<string, unknown>
    );
  },

  /**
   * Obtener productos por deporte
   */
  async getProductsByDeporte(
    deporte: string,
    params?: ProductListParams
  ): Promise<ProductListResponse> {
    if (shouldUseMock()) {
      return mockAdapter.getProducts({ ...params, deportes: [deporte] });
    }
    return apiClient.get<ProductListResponse>(
      ENDPOINTS.productsByDeporte(deporte),
      params as Record<string, unknown>
    );
  },

  /**
   * Obtener productos por colección
   */
  async getProductsByCollection(
    collectionSlug: string,
    params?: ProductListParams
  ): Promise<ProductListResponse> {
    if (shouldUseMock()) {
      return mockAdapter.getProducts({ ...params, colecciones: [collectionSlug] });
    }
    return apiClient.get<ProductListResponse>(
      ENDPOINTS.productsByCollection(collectionSlug),
      params as Record<string, unknown>
    );
  },

  /**
   * Obtener productos relacionados
   */
  async getRelatedProducts(productId: string, limit?: number): Promise<Producto[]> {
    if (shouldUseMock()) {
      return mockAdapter.getRelatedProducts(productId, limit);
    }
    const params = limit ? { limit } : undefined;
    const response = await apiClient.get<{ data: Producto[] }>(
      ENDPOINTS.relatedProducts(productId),
      params
    );
    return response.data;
  },
};

export default productService;
