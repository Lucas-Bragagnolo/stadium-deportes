import type { 
  MLProduct, 
  MLCategory, 
  MLSearchParams, 
  MLSearchResponse
} from '../types';
import { logger } from '../config/app';

/**
 * Datos mock para desarrollo
 */

// Productos mock de ejemplo
const MOCK_PRODUCTS: MLProduct[] = [
  {
    id: 'MLA123456789',
    title: 'Tablero De Basquet Profesional FIBA Aro Rebatible Y Red',
    price: 2402500,
    currency_id: 'ARS',
    available_quantity: 50,
    sold_quantity: 25,
    condition: 'new',
    permalink: 'https://articulo.mercadolibre.com.ar/MLA123456789',
    thumbnail: '/stadium-deportes/assets/productos-mock/tablero-profesional-fiba.webp',
    pictures: [
      {
        id: '1',
        url: '/assets/productos-mock/tablero-profesional-fiba.webp',
        secure_url: '/stadium-deportes/assets/productos-mock/tablero-profesional-fiba.webp',
        size: '500x500',
        max_size: '1200x1200'
      },
      {
        id: '2',
        url: '/assets/productos-mock/tablero-profesional-fiba2.webp',
        secure_url: '/stadium-deportes/assets/productos-mock/tablero-profesional-fiba2.webp',
        size: '500x500',
        max_size: '1200x1200'
      }
    ],
    category_id: 'MLA409431',
    attributes: [
      {
        id: 'BRAND',
        name: 'Marca',
        value_name: 'Stadium Deportes',
        values: [{ id: 'stadium_deportes', name: 'Stadium Deportes' }]
      },
      {
        id: 'MATERIAL',
        name: 'Material',
        value_name: 'Cuero sintético',
        values: [{ id: 'synthetic_leather', name: 'Cuero sintético' }]
      },
      {
        id: 'SPORT',
        name: 'Deporte',
        value_name: 'Basquet',
        values: [{ id: 'basketball', name: 'Basquet' }]
      }
    ],
    seller: {
      id: 12345,
      nickname: 'STADIUM_DEPORTES',
      car_dealer: false,
      real_estate_agency: false,
      tags: []
    },
    shipping: {
      free_shipping: false,
      mode: 'me2',
      tags: [],
      dimensions: undefined,
      local_pick_up: true
    },
    tags: ['good_quality_thumbnail', 'brand_verified'],
    reviews: {
      rating_average: 4.5,
      total: 120
    }
  },
  {
    id: 'MLA987654321',
    title: 'Aro de Basketball Profesional con Soporte',
    price: 89999,
    currency_id: 'ARS',
    available_quantity: 10,
    sold_quantity: 5,
    condition: 'new',
    permalink: 'https://articulo.mercadolibre.com.ar/MLA987654321',
    thumbnail: '/aro-soporte.png',
    pictures: [
      {
        id: '2',
        url: '/aro-soporte.png',
        secure_url: '/aro-soporte.png',
        size: '500x500',
        max_size: '1200x1200'
      }
    ],
    category_id: 'MLA1276',
    attributes: [
      {
        id: 'BRAND',
        name: 'Marca',
        value_name: 'Wilson',
        values: [{ id: 'wilson', name: 'Wilson' }]
      },
      {
        id: 'HEIGHT',
        name: 'Altura',
        value_name: '3.05m',
        values: [{ id: '305cm', name: '3.05m' }]
      },
      {
        id: 'SPORT',
        name: 'Deporte',
        value_name: 'Basquet',
        values: [{ id: 'basketball', name: 'Basquet' }]
      }
    ],
    seller: {
      id: 12345,
      nickname: 'STADIUM_DEPORTES',
      car_dealer: false,
      real_estate_agency: false,
      tags: []
    },
    shipping: {
      free_shipping: false,
      mode: 'me2',
      tags: [],
      dimensions: undefined,
      local_pick_up: true
    },
    tags: ['good_quality_thumbnail'],
    reviews: {
      rating_average: 4.8,
      total: 45
    }
  },
  {
    id: 'MLA555666777',
    title: 'Basquet Tablero de Malla Metálica + Aro Semi Profesional + redes',
    price: 325000,
    currency_id: 'ARS',
    available_quantity: 15,
    sold_quantity: 8,
    condition: 'new',
    permalink: 'https://articulo.mercadolibre.com.ar/MLA555666777',
    thumbnail: '/stadium-deportes/assets/productos-mock/tablero-malla.webp',
    pictures: [
      {
        id: '3',    
        url: '/stadium-deportes/assets/productos-mock/tablero-malla.webp',
        secure_url: '/stadium-deportes/assets/productos-mock/tablero-malla.webp',
        size: '500x500',
        max_size: '1200x1200'
      },
      {
        id: '4',
        url: '/stadium-deportes/assets/productos-mock/tablero-malla2.webp',
        secure_url: '/stadium-deportes/assets/productos-mock/tablero-malla2.webp',
        size: '500x500',
        max_size: '1200x1200'
      },
      {
        id: '5',
        url: '/stadium-deportes/assets/productos-mock/tablero-malla3.webp',
        secure_url: '/stadium-deportes/assets/productos-mock/tablero-malla3.webp',
        size: '500x500',
        max_size: '1200x1200'
      },
        {
        id: '6',
        url: '/stadium-deportes/assets/productos-mock/tablero-malla4.webp',
        secure_url: '/stadium-deportes/assets/productos-mock/tablero-malla4.webp',
        size: '500x500',
        max_size: '1200x1200'
      }
    ],
    category_id: 'MLA1276',
    attributes: [
      {
        id: 'BRAND',
        name: 'Marca',
        value_name: 'Stadium Deportes',
        values: [{ id: 'stadium_deportes', name: 'Stadium Deportes' }]
      },
      {
        id: 'MATERIAL',
        name: 'Material',
        value_name: 'Policarbonato',
        values: [{ id: 'polycarbonate', name: 'Policarbonato' }]
      },
      {
        id: 'SPORT',
        name: 'Deporte',
        value_name: 'Basketball',
        values: [{ id: 'basketball', name: 'Basketball' }]
      }
    ],
    seller: {
      id: 12345,
      nickname: 'STADIUM_DEPORTES',
      car_dealer: false,
      real_estate_agency: false,
      tags: []
    },
    shipping: {
      free_shipping: true,
      mode: 'me2',
      tags: [],
      dimensions: undefined,
      local_pick_up: true
    },
    tags: ['good_quality_thumbnail', 'immediate_payment'],
    reviews: {
      rating_average: 4.3,
      total: 78
    }
  },
  {
    id: 'MLA111222333',
    title: 'Pelota De Basquet Molten Oficial Fiba N°7 B7g2000',
    price: 45500,
    currency_id: 'ARS',
    available_quantity: 20,
    sold_quantity: 15,
    condition: 'new',
    permalink: 'https://articulo.mercadolibre.com.ar/MLA111222333',
    thumbnail: '/stadium-deportes/assets/productos-mock/pelota-molten.webp',
    pictures: [
      {
        id: '4',
        url: '/stadium-deportes/assets/productos-mock/pelota-molten.webp',
        secure_url: '/stadium-deportes/assets/productos-mock/pelota-molten.webp',
        size: '500x500',
        max_size: '1200x1200'
      }
    ],
    category_id: 'MLA109027',
    attributes: [
      {
        id: 'BRAND',
        name: 'Marca',
        value_name: 'Molten',
        values: [{ id: 'molten', name: 'Molten' }]
      },
      {
        id: 'MODEL',
        name: 'Modelo',
        value_name: 'B7G2000',
        values: [{ id: 'b7g2000', name: 'B7G2000' }]
      },
      {
        id: 'SPORT',
        name: 'Deporte',
        value_name: 'Basquet',
        values: [{ id: 'basketball', name: 'Basquet' }]
      }
    ],
    seller: {
      id: 12345,
      nickname: 'STADIUM_DEPORTES',
      car_dealer: false,
      real_estate_agency: false,
      tags: []
    },
    shipping: {
      free_shipping: true,
      mode: 'me2',
      tags: [],
      dimensions: undefined,
      local_pick_up: true
    },
    tags: ['good_quality_thumbnail', 'brand_verified'],
    reviews: {
      rating_average: 4.7,
      total: 89
    }
  },
  {
    id: 'MLA444555666',
    title: 'Set Completo Equipamiento Basquet Profesional',
    price: 125999,
    currency_id: 'ARS',
    available_quantity: 5,
    sold_quantity: 2,
    condition: 'new',
    permalink: 'https://articulo.mercadolibre.com.ar/MLA444555666',
    thumbnail: '/set-basquet.jpg',
    pictures: [
      {
        id: '5',
        url: '/set-basquet.jpg',
        secure_url: '/set-basquet.jpg',
        size: '500x500',
        max_size: '1200x1200'
      }
    ],
    category_id: 'MLA1276',
    attributes: [
      {
        id: 'INCLUDES',
        name: 'Incluye',
        value_name: 'Aro, Tablero, Soporte, Pelota',
        values: [{ id: 'complete_set', name: 'Set Completo' }]
      },
      {
        id: 'SPORT',
        name: 'Deporte',
        value_name: 'Basketball',
        values: [{ id: 'basketball', name: 'Basketball' }]
      }
    ],
    seller: {
      id: 12345,
      nickname: 'STADIUM_DEPORTES',
      car_dealer: false,
      real_estate_agency: false,
      tags: []
    },
    shipping: {
      free_shipping: false,
      mode: 'me2',
      tags: [],
      dimensions: undefined,
      local_pick_up: true
    },
    tags: ['good_quality_thumbnail'],
    reviews: {
      rating_average: 4.9,
      total: 23
    }
  }
];

// Categorías mock
const MOCK_CATEGORIES: MLCategory[] = [
  {
    id: 'MLA1276',
    name: 'Soportes de Básquet',
    picture: '/assets/categorias/aro-tablero.png',
    permalink: '',
    total_items_in_this_category: 150
  },
  {
    id: 'MLA409431',
    name: 'Pelotas de Básquet',
    picture: '/assets/categorias/pelotas.png',
    permalink: '',
    total_items_in_this_category: 200
  }
];

/**
 * Servicio mock para desarrollo sin backend
 */
class MockAPI {
  constructor() {
    console.log('🎭 MockAPI initialized with', MOCK_PRODUCTS.length, 'products');
  }

  /**
   * Simula delay de red para mayor realismo
   */
  private async delay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Filtra productos según los parámetros de búsqueda
   */
  private filterProducts(products: MLProduct[], params: MLSearchParams): MLProduct[] {
    let filtered = [...products];

    // Filtrar por término de búsqueda
    if (params.q) {
      const query = params.q.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, ''); // Remover acentos
      
      filtered = filtered.filter(product => {
        const titleNormalized = product.title.toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '');
        
        const attributeMatch = product.attributes.some(attr => {
          const valueNormalized = attr.value_name.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
          return valueNormalized.includes(query);
        });
        
        return titleNormalized.includes(query) || attributeMatch;
      });
    }

    // Filtrar por categoría
    if (params.category) {
      filtered = filtered.filter(product => product.category_id === params.category);
    }

    // Filtrar por condición
    if (params.condition) {
      filtered = filtered.filter(product => product.condition === params.condition);
    }

    // Ordenar resultados
    if (params.sort) {
      switch (params.sort) {
        case 'price_asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price_desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'relevance':
        default:
          // Ordenar por sold_quantity como relevancia
          filtered.sort((a, b) => (b.sold_quantity || 0) - (a.sold_quantity || 0));
          break;
      }
    }

    return filtered;
  }

  /**
   * Aplica paginación a los resultados
   */
  private paginate<T>(items: T[], offset: number = 0, limit: number = 50): T[] {
    return items.slice(offset, offset + limit);
  }

  /**
   * Busca productos con parámetros de ML
   */
  async searchProducts(params: MLSearchParams): Promise<MLSearchResponse> {
    logger.debug('Mock API: searchProducts', params);
    await this.delay();

    const filtered = this.filterProducts(MOCK_PRODUCTS, params);
    const offset = params.offset || 0;
    const limit = params.limit || 50;
    const paginated = this.paginate(filtered, offset, limit);

    return {
      site_id: 'MLA',
      country_default_time_zone: 'GMT-03:00',
      query: params.q,
      paging: {
        total: filtered.length,
        primary_results: filtered.length,
        offset,
        limit
      },
      results: paginated,
      sort: {
        id: params.sort || 'relevance',
        name: params.sort || 'Más relevantes'
      },
      available_sorts: [
        { id: 'relevance', name: 'Más relevantes' },
        { id: 'price_asc', name: 'Menor precio' },
        { id: 'price_desc', name: 'Mayor precio' }
      ],
      filters: [],
      available_filters: []
    };
  }

  /**
   * Obtiene un producto por ID
   */
  async getProduct(productId: string): Promise<MLProduct> {
    logger.debug('Mock API: getProduct', productId);
    await this.delay();

    const product = MOCK_PRODUCTS.find(p => p.id === productId);
    if (!product) {
      throw new Error(`Producto con ID ${productId} no encontrado`);
    }

    return product;
  }

  /**
   * Obtiene múltiples productos por sus IDs
   */
  async getProducts(productIds: string[]): Promise<MLProduct[]> {
    logger.debug('Mock API: getProducts', productIds);
    await this.delay();

    return MOCK_PRODUCTS.filter(product => productIds.includes(product.id));
  }

  /**
   * Obtiene la descripción de un producto
   */
  async getProductDescription(productId: string): Promise<string> {
    logger.debug('Mock API: getProductDescription', productId);
    await this.delay();

    const descriptions: Record<string, string> = {
      'MLA123456789': `Lo podrán retirar en nuestra Planta de Villa Soldati o podemos despachar por expreso con cobro en destino (Podemos enviar por su expreso de confianza)

Especificaciones Tablero :

• 1 Tablero Profesional Reglamentario F.I.B.A construido en caño rectangular 50x30 mm en 3.25 mm de espesor
• Vidrio templado 10 mm, con marco metálico, según normas F.I.B.A
• 1 Aro Profesional Rebatible a 104 kg según normas F.I.B.A
• 1 Red Basquet 12 enganches Modelo NBA
• Material Red Basquet: Nylon 5mm

** NO INCLUYE PROTECCIONES DE BAJO GOLPE**

**NO INCLUYE JIRAFA NI SOPORTES, SOLICITAR COTIZACIÓN, FABRICAMOS DE TODO TIPO DE TABLEROS (FIJOS, MÓVILES, DE PARED, PROFESIONALES, DOMÉSTICOS)**`,
      'MLA987654321': 'Aro de básquet profesional con soporte ajustable. Altura reglamentaria de 3.05m. Incluye tablero de fibra de vidrio y red resistente.',
      'MLA555666777': `La Publicación incluye Tablero Malla Metalica + Aro SEMI PROFESIONAL + Red Basquet

Medida Tablero: 90 x 60 cm

ATENCIÓN!!!

Con oreja ( para pared) sin oreja para estructura. Avisar una vez realizada la compra

Especificaciones Tablero:

• Medida Tablero: 90 x 60 cm
• Tablero construido en marco de caño cuadrado de 20 x 20 mm por lado en 2 mm de espesor.
• Con su pared frontal de malla metalizada de forma hexagonal con separaciones y sujeciones a la pared NO NECESITA SEPARADOR.

Especificaciones ARO:
Aro Semi Profesional Con Red Diámetro Reglamentario

Especificaciones:

• Material: Hierro Macizo de 13 mm
• Medida. 45 cm diametro
• Rebatible
• Sistema de doble resorte
• 12 Enganches para red. No hacen falta precintos!
• Incluye Red Lite Basquet

TODO SE ENCUENTRA PINTADO CON PINTURA POLIURATANICA DE DOS COMPONENTES PARA MAYOR RESISTENCIA A LA INTENPERIE.

Una vez realizada la compra le damos todo el asesoramiento necesario.

Encontra todos nuestros artículos en la sección "Ver mas productos de este vendedor" tenemos otras medidas disponibles e insumos deportivos`,
      'MLA444555666': 'Set completo de equipamiento para básquet profesional. Incluye aro, tablero, soporte y pelota. Todo lo necesario para comenzar a jugar.'
    };

    return descriptions[productId] || 'Descripción no disponible en modo mock.';
  }

  /**
   * Obtiene las categorías disponibles
   */
  async getCategories(): Promise<MLCategory[]> {
    logger.debug('Mock API: getCategories');
    await this.delay();

    return MOCK_CATEGORIES;
  }

  /**
   * Obtiene una categoría por ID
   */
  async getCategory(categoryId: string): Promise<MLCategory> {
    logger.debug('Mock API: getCategory', categoryId);
    await this.delay();

    const category = MOCK_CATEGORIES.find(c => c.id === categoryId);
    if (!category) {
      throw new Error(`Categoría con ID ${categoryId} no encontrada`);
    }

    return category;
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
    logger.debug('Mock API: getFeaturedProducts', limit);
    await this.delay();

    // Devolver los productos más vendidos
    const featured = [...MOCK_PRODUCTS]
      .sort((a, b) => (b.sold_quantity || 0) - (a.sold_quantity || 0))
      .slice(0, limit);

    return featured;
  }

  /**
   * Obtiene sugerencias de búsqueda
   */
  async getSearchSuggestions(query: string): Promise<string[]> {
    logger.debug('Mock API: getSearchSuggestions', query);
    await this.delay();

    const suggestions = [
      'pelota básquet',
      'aro básquet',
      'tablero básquet',
      'zapatillas básquet',
      'camiseta básquet',
      'short básquet'
    ];

    // Filtrar sugerencias que contengan el query
    return suggestions.filter(s => 
      s.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6);
  }

  /**
   * Obtiene productos relacionados
   */
  async getRelatedProducts(productId: string): Promise<MLProduct[]> {
    logger.debug('Mock API: getRelatedProducts', productId);
    await this.delay();

    const product = MOCK_PRODUCTS.find(p => p.id === productId);
    if (!product) return [];

    // Devolver productos de la misma categoría
    return MOCK_PRODUCTS
      .filter(p => p.id !== productId && p.category_id === product.category_id)
      .slice(0, 4);
  }

  /**
   * Busca productos específicos de básquet
   */
  async searchBasketballProducts(
    category?: string,
    additionalParams?: MLSearchParams
  ): Promise<MLSearchResponse> {
    const params: MLSearchParams = {
      q: 'basquet',
      ...additionalParams
    };

    if (category) {
      params.category = category;
    }

    return this.searchProducts(params);
  }
}

// Instancia singleton del servicio mock
export const mockAPI = new MockAPI();

// Funciones helper envueltas para uso directo
export const searchProducts = (params: MLSearchParams) => mockAPI.searchProducts(params);
export const getProduct = (productId: string) => mockAPI.getProduct(productId);
export const getProducts = (productIds: string[]) => mockAPI.getProducts(productIds);
export const getProductDescription = (productId: string) => mockAPI.getProductDescription(productId);
export const getCategories = () => mockAPI.getCategories();
export const getCategory = (categoryId: string) => mockAPI.getCategory(categoryId);
export const getProductsByCategory = (categoryId: string, params?: Omit<MLSearchParams, 'category'>) => 
  mockAPI.getProductsByCategory(categoryId, params);
export const getFeaturedProducts = (limit?: number) => mockAPI.getFeaturedProducts(limit);
export const getSearchSuggestions = (query: string) => mockAPI.getSearchSuggestions(query);
export const getRelatedProducts = (productId: string) => mockAPI.getRelatedProducts(productId);
export const searchBasketballProducts = (category?: string, params?: MLSearchParams) => 
  mockAPI.searchBasketballProducts(category, params);