/**
 * Adaptador Mock para desarrollo
 * Simula las respuestas de la API usando datos mock
 * Se usa cuando VITE_USE_MOCK_DATA=true
 */

import { productosMock } from '../data/productosMock';
import type { Producto, Categoria, Marca, Coleccion } from '../types/producto';
import type {
  ProductListParams,
  ProductListResponse,
  ProductDetailResponse,
  ProductSearchResponse,
  SearchSuggestionsResponse,
  PaginatedResponse,
  CategoryListResponse,
  BrandListResponse,
  CollectionListResponse,
  DeportesListResponse,
} from '../types/api';

// Configuración
const USE_MOCK = import.meta.env.VITE_USE_MOCK_DATA === 'true';
const SIMULATED_DELAY = 300; // ms

// Helper para simular delay de red
const simulateDelay = (ms: number = SIMULATED_DELAY): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Helper para paginación
const paginate = <T>(items: T[], page: number, limit: number) => {
  const totalItems = items.length;
  const totalPages = Math.ceil(totalItems / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const data = items.slice(startIndex, endIndex);

  return {
    data,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems,
      itemsPerPage: limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
};

// Extraer opciones únicas de los productos
const extractOptions = () => {
  const deportes = new Set<string>();
  const marcas = new Map<string, Marca>();
  const categorias = new Map<string, Categoria>();
  const colecciones = new Map<string, Coleccion>();
  const atributos: Record<string, Set<string>> = {};
  let minPrice = Infinity;
  let maxPrice = 0;

  productosMock.forEach(producto => {
    // Deportes
    if (producto.deporte) {
      deportes.add(producto.deporte);
    }

    // Marcas
    if (producto.marca) {
      marcas.set(producto.marca.id, producto.marca);
    }

    // Categorías
    producto.categorias.forEach(cat => {
      categorias.set(cat.id, cat);
    });

    // Colecciones
    producto.colecciones?.forEach(col => {
      colecciones.set(col.id, col);
    });

    // Atributos
    producto.atributos.forEach(attr => {
      if (!atributos[attr.nombre]) {
        atributos[attr.nombre] = new Set();
      }
      atributos[attr.nombre].add(attr.valor);
    });

    // Precios
    const precio = producto.precioDeDescuento || producto.precio;
    minPrice = Math.min(minPrice, precio);
    maxPrice = Math.max(maxPrice, precio);
  });

  return {
    availableDeportes: Array.from(deportes).sort(),
    availableMarcas: Array.from(marcas.values()),
    availableCategorias: Array.from(categorias.values()),
    availableColecciones: Array.from(colecciones.values()),
    priceRange: { min: minPrice, max: maxPrice },
    availableAtributos: Object.fromEntries(
      Object.entries(atributos).map(([key, values]) => [key, Array.from(values).sort()])
    ),
  };
};

// Filtrar productos
const filterProducts = (params?: ProductListParams): Producto[] => {
  let productos = [...productosMock];

  if (!params) return productos;

  // Filtro de búsqueda
  if (params.search) {
    const searchLower = params.search.toLowerCase();
    productos = productos.filter(p =>
      p.nombre.toLowerCase().includes(searchLower) ||
      p.descripcion.toLowerCase().includes(searchLower) ||
      p.marca?.nombre.toLowerCase().includes(searchLower) ||
      p.categorias.some(c => c.nombre.toLowerCase().includes(searchLower))
    );
  }

  // Filtro de categorías
  if (params.categorias?.length) {
    productos = productos.filter(p =>
      p.categorias.some(c => 
        params.categorias!.includes(c.slug) || params.categorias!.includes(c.nombre)
      )
    );
  }

  // Filtro de marcas
  if (params.marcas?.length) {
    productos = productos.filter(p =>
      p.marca && (
        params.marcas!.includes(p.marca.slug || '') || 
        params.marcas!.includes(p.marca.nombre)
      )
    );
  }

  // Filtro de deportes
  if (params.deportes?.length) {
    productos = productos.filter(p =>
      p.deporte && params.deportes!.map(d => d.toLowerCase()).includes(p.deporte.toLowerCase())
    );
  }

  // Filtro de colecciones
  if (params.colecciones?.length) {
    productos = productos.filter(p =>
      p.colecciones?.some(c => 
        params.colecciones!.includes(c.slug) || params.colecciones!.includes(c.nombre)
      )
    );
  }

  // Filtro de precio
  if (params.precioMin !== undefined || params.precioMax !== undefined) {
    productos = productos.filter(p => {
      const precio = p.precioDeDescuento || p.precio;
      const minOk = params.precioMin === undefined || precio >= params.precioMin;
      const maxOk = params.precioMax === undefined || precio <= params.precioMax;
      return minOk && maxOk;
    });
  }

  // Filtro de stock
  if (params.soloConStock) {
    productos = productos.filter(p => p.stock > 0);
  }

  // Filtro de destacados
  if (params.soloDestacados) {
    productos = productos.filter(p => p.destacado);
  }

  // Filtro de activos
  if (params.soloActivos !== false) {
    productos = productos.filter(p => p.estaActivo);
  }

  return productos;
};

// Ordenar productos
const sortProducts = (productos: Producto[], sortBy?: string, sortOrder?: string): Producto[] => {
  const sorted = [...productos];
  const order = sortOrder === 'desc' ? -1 : 1;

  switch (sortBy) {
    case 'precio':
      return sorted.sort((a, b) => 
        order * ((a.precioDeDescuento || a.precio) - (b.precioDeDescuento || b.precio))
      );
    case 'nombre':
      return sorted.sort((a, b) => order * a.nombre.localeCompare(b.nombre));
    case 'fechaDeCreacion':
      return sorted.sort((a, b) => 
        order * (new Date(b.fechaDeCreacion).getTime() - new Date(a.fechaDeCreacion).getTime())
      );
    case 'stock':
      return sorted.sort((a, b) => order * (b.stock - a.stock));
    default: // relevance
      return sorted.sort((a, b) => {
        if (a.destacado && !b.destacado) return -1;
        if (!a.destacado && b.destacado) return 1;
        if (a.stock > 0 && b.stock === 0) return -1;
        if (a.stock === 0 && b.stock > 0) return 1;
        return 0;
      });
  }
};

/**
 * Mock Adapter - Servicios simulados
 */
export const mockAdapter = {
  /**
   * Obtener productos con filtros y paginación
   */
  async getProducts(params?: ProductListParams): Promise<ProductListResponse> {
    await simulateDelay();

    const filtered = filterProducts(params);
    const sorted = sortProducts(filtered, params?.sortBy, params?.sortOrder);
    const page = params?.page || 1;
    const limit = params?.limit || 12;
    
    const paginated = paginate(sorted, page, limit);
    const filters = extractOptions();

    return {
      ...paginated,
      filters,
    };
  },

  /**
   * Obtener producto por ID
   */
  async getProductById(id: string): Promise<ProductDetailResponse> {
    await simulateDelay();

    // Buscar producto comparando como string para manejar IDs numéricos o string
    const producto = productosMock.find(p => String(p.id) === String(id));
    
    if (!producto) {
      throw new Error(`Producto con ID ${id} no encontrado`);
    }

    // Productos relacionados (misma categoría o marca)
    const related = productosMock
      .filter(p => 
        String(p.id) !== String(id) && (
          p.categorias.some(c => producto.categorias.some(pc => pc.id === c.id)) ||
          p.marca?.id === producto.marca?.id
        )
      )
      .slice(0, 4);

    return {
      data: producto,
      relatedProducts: related,
    };
  },

  /**
   * Buscar productos
   */
  async searchProducts(query: string, params?: ProductListParams): Promise<ProductSearchResponse> {
    await simulateDelay();

    const searchParams: ProductListParams = {
      ...params,
      search: query,
    };

    const filtered = filterProducts(searchParams);
    const sorted = sortProducts(filtered, params?.sortBy, params?.sortOrder);
    const page = params?.page || 1;
    const limit = params?.limit || 12;
    
    const paginated = paginate(sorted, page, limit);

    return {
      ...paginated,
      query,
      suggestions: [],
    };
  },

  /**
   * Obtener sugerencias de búsqueda
   */
  async getSearchSuggestions(query: string): Promise<SearchSuggestionsResponse> {
    await simulateDelay(150);

    const queryLower = query.toLowerCase();
    const suggestions: SearchSuggestionsResponse['suggestions'] = [];

    // Buscar en productos
    productosMock
      .filter(p => p.nombre.toLowerCase().includes(queryLower))
      .slice(0, 3)
      .forEach(p => {
        suggestions.push({
          text: p.nombre,
          type: 'product',
          id: String(p.id),
        });
      });

    // Buscar en categorías
    const categorias = new Set<string>();
    productosMock.forEach(p => {
      p.categorias.forEach(c => {
        if (c.nombre.toLowerCase().includes(queryLower)) {
          categorias.add(c.nombre);
        }
      });
    });
    Array.from(categorias).slice(0, 2).forEach(cat => {
      suggestions.push({
        text: cat,
        type: 'category',
      });
    });

    // Buscar en marcas
    const marcas = new Set<string>();
    productosMock.forEach(p => {
      if (p.marca?.nombre.toLowerCase().includes(queryLower)) {
        marcas.add(p.marca.nombre);
      }
    });
    Array.from(marcas).slice(0, 2).forEach(marca => {
      suggestions.push({
        text: marca,
        type: 'brand',
      });
    });

    return {
      suggestions: suggestions.slice(0, 8),
      popularSearches: ['Pelotas', 'Zapatillas', 'Camisetas'],
    };
  },

  /**
   * Obtener productos destacados
   */
  async getFeaturedProducts(limit?: number): Promise<PaginatedResponse<Producto>> {
    await simulateDelay();

    const featured = productosMock
      .filter(p => p.destacado && p.estaActivo)
      .slice(0, limit || 8);

    return paginate(featured, 1, limit || 8);
  },

  /**
   * Obtener categorías
   */
  async getCategories(): Promise<CategoryListResponse> {
    await simulateDelay();

    const categorias = extractOptions().availableCategorias;
    return { data: categorias };
  },

  /**
   * Obtener marcas
   */
  async getBrands(): Promise<BrandListResponse> {
    await simulateDelay();

    const marcas = extractOptions().availableMarcas;
    return { data: marcas };
  },

  /**
   * Obtener colecciones
   */
  async getCollections(): Promise<CollectionListResponse> {
    await simulateDelay();

    const colecciones = extractOptions().availableColecciones;
    return { data: colecciones };
  },

  /**
   * Obtener deportes
   */
  async getDeportes(): Promise<DeportesListResponse> {
    await simulateDelay();

    // Deportes mock con la misma estructura que la API real
    const deportesMock = [
      { id: 1, nombre: 'Básquet', imagen: '/stadium-deportes/assets/categorias/basquet.jpg', principal: true },
      { id: 2, nombre: 'Fútbol', imagen: '/stadium-deportes/assets/categorias/futbol.jpg', principal: true },
      { id: 3, nombre: 'Handball', imagen: '/stadium-deportes/assets/categorias/handball.jpg', principal: true },
      { id: 4, nombre: 'Rugby', imagen: '/stadium-deportes/assets/categorias/rugby.jpg', principal: true },
      { id: 5, nombre: 'Voley', imagen: '/stadium-deportes/assets/categorias/voley.jpg', principal: true },
      { id: 6, nombre: 'Tenis', imagen: null, principal: false },
      { id: 7, nombre: 'Hockey', imagen: null, principal: false },
      { id: 8, nombre: 'Natación', imagen: null, principal: false },
      { id: 9, nombre: 'Atletismo', imagen: null, principal: false },
    ];

    return { 
      success: true,
      total: deportesMock.length,
      deportes: deportesMock 
    };
  },

  /**
   * Obtener productos relacionados
   */
  async getRelatedProducts(productId: string, limit?: number): Promise<Producto[]> {
    await simulateDelay();

    const producto = productosMock.find(p => p.id === productId);
    if (!producto) return [];

    return productosMock
      .filter(p => 
        p.id !== productId && (
          p.categorias.some(c => producto.categorias.some(pc => pc.id === c.id)) ||
          p.marca?.id === producto.marca?.id ||
          p.deporte === producto.deporte
        )
      )
      .slice(0, limit || 4);
  },
};

/**
 * Helper para verificar si usar mock
 */
export const shouldUseMock = (): boolean => USE_MOCK;

export default mockAdapter;
