// ===================================
// CONSTANTES DE LA APLICACIÓN
// ===================================

// Configuración general de la aplicación
export const APP_CONFIG = {
  name: 'Stadium Deportes',
  description: 'Tienda especializada en equipamiento de básquet',
  version: '1.0.0',
  contact: {
    email: 'info@stadiumdeportes.com',
    phone: '+54 11 1234-5678',
    whatsapp: '+54 11 1234-5678',
  },
  social: {
    facebook: 'https://facebook.com/stadiumdeportes',
    instagram: 'https://instagram.com/stadiumdeportes',
    twitter: 'https://twitter.com/stadiumdeportes',
  },
  address: {
    street: 'Av. Corrientes 1234',
    city: 'Buenos Aires',
    country: 'Argentina',
    zipCode: '1043',
  }
} as const;

// Configuración del carrito
export const CART_CONFIG = {
  maxItems: 50,
  maxQuantityPerItem: 99,
  storageKey: 'stadium-cart',
  sessionTimeout: 24 * 60 * 60 * 1000, // 24 horas en ms
} as const;

export const DEPORTES = [
  { id: 'basquet', name: 'Básquet', icon: '🏀' },
  { id: 'futbol', name: 'Fútbol', icon: '⚽' },
  { id: 'handball', name: 'Handball', icon: '🤾‍♂️' },
  { id: 'rugby', name: 'Rugby', icon: '🏉' },
  { id: 'otros', name: 'Otros', icon: '' },

];

export const BASKETBALL_CATEGORIES = [
  {
    id: 'pelotas-basketball',
    name: 'Pelotas',
    slug: 'pelotas',
    description: 'Pelotas de básquet profesionales y recreativas',
    image: '/stadium-deportes/assets/categorias/pelotas.png',
    featured: true,
    productCount: 0
  },
  {
    id: 'aros-tableros',
    name: 'Aros y Tableros',
    slug: 'aros-tableros',
    description: 'Aros, tableros y estructuras completas',
    image: '/stadium-deportes/assets/categorias/aro-tablero.png',
    featured: true,
    productCount: 0
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    slug: 'accesorios',
    description: 'Redes, soportes y accesorios varios',
    image: '/stadium-deportes/assets/productos/aro-tablero.png',
    featured: false,
    productCount: 0
  },
  {
    id: 'equipamiento-profesional',
    name: 'Equipamiento Profesional',
    slug: 'profesional',
    description: 'Equipamiento para canchas y gimnasios',
    image: '/stadium-deportes/assets/productos/aro-tablero.png',
    featured: true,
    productCount: 0
  },
  {
    id: 'pisos-deportivos',
    name: 'Pisos Deportivos',
    slug: 'pisos',
    description: 'Pisos especializados para canchas de básquet',
    image: '/stadium-deportes/assets/productos/aro-tablero.png',
    featured: false,
    productCount: 0
  }
] as const;

// Opciones de ordenamiento para productos
export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Más relevantes' },
  { value: 'price_asc', label: 'Menor precio' },
  { value: 'price_desc', label: 'Mayor precio' },
  { value: 'newest', label: 'Más nuevos' },
  { value: 'best_selling', label: 'Más vendidos' },
  { value: 'name_asc', label: 'Nombre A-Z' },
  { value: 'name_desc', label: 'Nombre Z-A' },
] as const;

// Filtros de precio predefinidos
export const PRICE_RANGES = [
  { min: 0, max: 50000, label: 'Hasta $50.000' },
  { min: 50000, max: 100000, label: '$50.000 - $100.000' },
  { min: 100000, max: 200000, label: '$100.000 - $200.000' },
  { min: 200000, max: 500000, label: '$200.000 - $500.000' },
  { min: 500000, max: null, label: 'Más de $500.000' },
] as const;

// Configuración de paginación
export const PAGINATION_CONFIG = {
  defaultPageSize: 20,
  pageSizeOptions: [12, 20, 36, 48],
  maxPages: 100,
} as const;

// Marcas disponibles
export const BRANDS = [
  { id: 'spalding', name: 'Spalding', logo: '/stadium-deportes/assets/marcas/spalding.png' },
  { id: 'wilson', name: 'Wilson', logo: '/stadium-deportes/assets/marcas/wilson.png' },
  { id: 'molten', name: 'Molten', logo: '/stadium-deportes/assets/marcas/molten.png' },
  { id: 'mikasa', name: 'Mikasa', logo: '/stadium-deportes/assets/marcas/mikasa.png' },
  { id: 'penalty', name: 'Penalty', logo: '/stadium-deportes/assets/marcas/penalty.jpg' },
  { id: 'topper', name: 'Topper', logo: '/stadium-deportes/assets/marcas/topper.svg' },
  { id: 'adidas', name: 'Adidas', logo: '/stadium-deportes/assets/marcas/adidas.svg' },
  { id: 'gilbert', name: 'Gilbert', logo: '/stadium-deportes/assets/marcas/gilbert.png' },
  { id: 'donnay', name: 'Donnay', logo: '/stadium-deportes/assets/marcas/donnay.png' },
] as const;

// URLs y enlaces útiles
export const URLS = {
  home: '/',
  products: '/productos',
  categories: '/categorias',
  cart: '/carrito',
  checkout: '/checkout',
  profile: '/perfil',
  orders: '/pedidos',
  contact: '/contacto',
  about: '/nosotros',
  terms: '/terminos',
  privacy: '/privacidad',
} as const;

// Configuración de medios de pago
export const PAYMENT_METHODS = [
  { id: 'visa', name: 'Visa', logo: '/stadium-deportes/assets/medios/visa.svg' },
  { id: 'mastercard', name: 'Mastercard', logo: '/stadium-deportes/assets/medios/mastercard.svg' },
  { id: 'rapipago', name: 'Rapipago', logo: '/stadium-deportes/assets/medios/rapipago.svg' },
  { id: 'pagofacil', name: 'Pago Fácil', logo: '/stadium-deportes/assets/medios/pagofacil.svg' },
] as const;

// Configuración SEO por defecto
export const SEO_CONFIG = {
  defaultTitle: 'Stadium Deportes - Equipamiento de Básquet',
  defaultDescription: 'Encontrá todo el equipamiento que necesitás para básquet: pelotas, aros, tableros y accesorios. Marcas reconocidas y la mejor calidad.',
  defaultKeywords: ['básquet', 'basketball', 'pelotas', 'aros', 'tableros', 'equipamiento deportivo'],
  siteName: 'Stadium Deportes',
  locale: 'es_AR',
  type: 'website',
} as const;

// Configuración de notificaciones
export const NOTIFICATION_CONFIG = {
  defaultDuration: 5000,
  maxNotifications: 5,
  position: 'top-right' as const,
} as const;

// ===================================
// CONSTANTES DEL CHECKOUT
// ===================================

// Configuración del checkout
export const CHECKOUT_CONFIG = {
  maxSteps: 4,
  autoSaveDelay: 1000, // ms
  sessionTimeout: 30 * 60 * 1000, // 30 minutos
  storageKey: 'stadium-checkout-progress',
} as const;

// Provincias de Argentina
export const PROVINCIAS_ARGENTINA = [
  { id: 'caba', nombre: 'Ciudad Autónoma de Buenos Aires' },
  { id: 'buenos-aires', nombre: 'Buenos Aires' },
  { id: 'catamarca', nombre: 'Catamarca' },
  { id: 'chaco', nombre: 'Chaco' },
  { id: 'chubut', nombre: 'Chubut' },
  { id: 'cordoba', nombre: 'Córdoba' },
  { id: 'corrientes', nombre: 'Corrientes' },
  { id: 'entre-rios', nombre: 'Entre Ríos' },
  { id: 'formosa', nombre: 'Formosa' },
  { id: 'jujuy', nombre: 'Jujuy' },
  { id: 'la-pampa', nombre: 'La Pampa' },
  { id: 'la-rioja', nombre: 'La Rioja' },
  { id: 'mendoza', nombre: 'Mendoza' },
  { id: 'misiones', nombre: 'Misiones' },
  { id: 'neuquen', nombre: 'Neuquén' },
  { id: 'rio-negro', nombre: 'Río Negro' },
  { id: 'salta', nombre: 'Salta' },
  { id: 'san-juan', nombre: 'San Juan' },
  { id: 'san-luis', nombre: 'San Luis' },
  { id: 'santa-cruz', nombre: 'Santa Cruz' },
  { id: 'santa-fe', nombre: 'Santa Fe' },
  { id: 'santiago-del-estero', nombre: 'Santiago del Estero' },
  { id: 'tierra-del-fuego', nombre: 'Tierra del Fuego' },
  { id: 'tucuman', nombre: 'Tucumán' }
] as const;

// Ciudades por provincia
export const CIUDADES_POR_PROVINCIA: Record<string, string[]> = {
  'caba': [
    'Ciudad Autónoma de Buenos Aires'
  ],
  'buenos-aires': [
    'La Plata', 'Mar del Plata', 'Bahía Blanca', 'Tandil', 'San Nicolás',
    'Avellaneda', 'Quilmes', 'Lanús', 'San Isidro', 'Vicente López',
    'Tigre', 'San Fernando', 'Pilar', 'Morón', 'Hurlingham',
    'Ituzaingó', 'Merlo', 'Moreno', 'San Miguel', 'José C. Paz',
    'Malvinas Argentinas', 'Tres de Febrero', 'General San Martín',
    'La Matanza', 'Lomas de Zamora', 'Almirante Brown', 'Florencio Varela',
    'Berazategui', 'Esteban Echeverría', 'Ezeiza', 'Presidente Perón'
  ],
  'cordoba': [
    'Córdoba', 'Villa Carlos Paz', 'Río Cuarto', 'Villa María',
    'San Francisco', 'Alta Gracia', 'Jesús María', 'La Calera'
  ],
  'santa-fe': [
    'Rosario', 'Santa Fe', 'Rafaela', 'Venado Tuerto', 'Reconquista',
    'Villa Gobernador Gálvez', 'Esperanza', 'Santo Tomé'
  ],
  'mendoza': [
    'Mendoza', 'San Rafael', 'Godoy Cruz', 'Guaymallén', 'Las Heras',
    'Maipú', 'Luján de Cuyo', 'Rivadavia'
  ],
  'tucuman': [
    'San Miguel de Tucumán', 'Yerba Buena', 'Tafí Viejo', 'Banda del Río Salí',
    'Concepción', 'Aguilares', 'Monteros'
  ],
  'entre-rios': [
    'Paraná', 'Concordia', 'Gualeguaychú', 'Concepción del Uruguay',
    'Victoria', 'Crespo', 'Villaguay'
  ],
  'salta': [
    'Salta', 'San Ramón de la Nueva Orán', 'Tartagal', 'Metán',
    'Cafayate', 'General Güemes', 'Rosario de Lerma'
  ],
  'misiones': [
    'Posadas', 'Puerto Iguazú', 'Oberá', 'Eldorado', 'Puerto Rico',
    'Leandro N. Alem', 'Apóstoles'
  ],
  'neuquen': [
    'Neuquén', 'Cipolletti', 'Plottier', 'Cutral Có', 'Plaza Huincul',
    'Villa La Angostura', 'San Martín de los Andes'
  ],
  'chaco': [
    'Resistencia', 'Barranqueras', 'Puerto Vilelas', 'Fontana',
    'Presidencia Roque Sáenz Peña', 'Villa Ángela', 'Charata'
  ],
  'corrientes': [
    'Corrientes', 'Goya', 'Mercedes', 'Paso de los Libres',
    'Curuzú Cuatiá', 'Santo Tomé', 'Esquina'
  ],
  'jujuy': [
    'San Salvador de Jujuy', 'Palpalá', 'San Pedro', 'Libertador General San Martín',
    'Perico', 'El Carmen', 'Tilcara'
  ],
  'rio-negro': [
    'Viedma', 'Bariloche', 'General Roca', 'Cipolletti', 'Villa Regina',
    'Catriel', 'Allen'
  ],
  'chubut': [
    'Rawson', 'Comodoro Rivadavia', 'Puerto Madryn', 'Trelew',
    'Esquel', 'Dolavon', 'Gaiman'
  ],
  'santa-cruz': [
    'Río Gallegos', 'Caleta Olivia', 'Pico Truncado', 'Puerto Deseado',
    'El Calafate', 'Puerto Santa Cruz', 'Las Heras'
  ],
  'catamarca': [
    'San Fernando del Valle de Catamarca', 'Recreo', 'Valle Viejo',
    'Belén', 'Andalgalá', 'Tinogasta'
  ],
  'la-rioja': [
    'La Rioja', 'Chilecito', 'Aimogasta', 'Chepes',
    'Villa Unión', 'Chamical'
  ],
  'san-luis': [
    'San Luis', 'Villa Mercedes', 'Merlo', 'La Punta',
    'Juana Koslay', 'Villa de la Quebrada'
  ],
  'san-juan': [
    'San Juan', 'Chimbas', 'Rivadavia', 'Santa Lucía',
    'Pocito', 'Rawson', 'Albardón'
  ],
  'santiago-del-estero': [
    'Santiago del Estero', 'La Banda', 'Termas de Río Hondo',
    'Añatuya', 'Frías', 'Monte Quemado'
  ],
  'tierra-del-fuego': [
    'Ushuaia', 'Río Grande', 'Tolhuin'
  ],
  'formosa': [
    'Formosa', 'Clorinda', 'Pirané', 'El Colorado',
    'Las Lomitas', 'Ingeniero Juárez'
  ],
  'la-pampa': [
    'Santa Rosa', 'General Pico', 'Toay', 'Eduardo Castex',
    'Realicó', 'Intendente Alvear'
  ]
} as const;

// Datos bancarios para transferencias (mock)
export const DATOS_BANCARIOS = {
  titular: 'Stadium Deportes S.A.',
  banco: 'Banco Galicia',
  cbu: '0070999930000012345678',
  alias: 'stadium.deportes.pago',
  cuit: '30-12345678-9'
} as const;

// Sucursales para retiro
export const SUCURSALES = [
  {
    id: '1',
    nombre: 'Sucursal Palermo',
    direccion: 'Av. Santa Fe 3000',
    ciudad: 'CABA',
    horario: 'Lun-Sab 10-20hs',
    telefono: '011-1234-5678',
    coordenadas: { lat: -34.5912, lng: -58.4056 }
  },
  {
    id: '2',
    nombre: 'Sucursal Belgrano',
    direccion: 'Cabildo 2500',
    ciudad: 'CABA',
    horario: 'Lun-Sab 10-20hs',
    telefono: '011-2345-6789',
    coordenadas: { lat: -34.5624, lng: -58.4584 }
  },
  {
    id: '3',
    nombre: 'Sucursal Microcentro',
    direccion: 'Florida 500',
    ciudad: 'CABA',
    horario: 'Lun-Vie 9-19hs',
    telefono: '011-3456-7890',
    coordenadas: { lat: -34.6037, lng: -58.3816 }
  },
  {
    id: '4',
    nombre: 'Sucursal San Isidro',
    direccion: 'Av. Libertador 1000',
    ciudad: 'San Isidro',
    horario: 'Lun-Sab 10-19hs',
    telefono: '011-4567-8901',
    coordenadas: { lat: -34.4708, lng: -58.5080 }
  }
] as const;

// Métodos de pago disponibles
export const METODOS_PAGO = {
  tarjeta: {
    id: 'tarjeta',
    nombre: 'Tarjeta de crédito/débito',
    descripcion: 'Visa, Mastercard, American Express',
    icono: 'CreditCard',
    disponible: true,
    cuotas: [1, 3, 6, 9, 12]
  },
  transferencia: {
    id: 'transferencia',
    nombre: 'Transferencia bancaria',
    descripcion: 'CBU/CVU/Alias - 5% descuento',
    icono: 'Building2',
    disponible: true,
    descuento: 5
  },
  mercadopago: {
    id: 'mercadopago',
    nombre: 'MercadoPago',
    descripcion: 'Todas las opciones de MercadoPago',
    icono: 'Smartphone',
    disponible: true
  },
  efectivo: {
    id: 'efectivo',
    nombre: 'Efectivo (contra entrega)',
    descripcion: 'Solo envío estándar',
    icono: 'Banknote',
    disponible: true,
    restricciones: ['envio-estandar']
  }
} as const;

// Opciones de envío
export const OPCIONES_ENVIO = {
  estandar: {
    id: 'estandar',
    nombre: 'Envío Estándar',
    descripcion: 'Recibilo en tu domicilio',
    precio: 2500,
    tiempoEntrega: '5-7 días hábiles',
    disponible: true,
    icono: 'Truck'
  },
  express: {
    id: 'express',
    nombre: 'Envío Express',
    descripcion: 'Envío prioritario',
    precio: 5000,
    tiempoEntrega: '2-3 días hábiles',
    disponible: true,
    icono: 'Package'
  },
  retiro: {
    id: 'retiro',
    nombre: 'Retiro en Sucursal',
    descripcion: 'Gratis - Retirá en nuestras sucursales',
    precio: 0,
    tiempoEntrega: '24-48 horas',
    disponible: true,
    icono: 'Store'
  }
} as const;

// Configuración de cuotas para tarjetas
export const CUOTAS_CONFIG = {
  1: { recargo: 0, descripcion: 'Sin interés' },
  3: { recargo: 0.05, descripcion: '5% recargo' },
  6: { recargo: 0.12, descripcion: '12% recargo' },
  9: { recargo: 0.18, descripcion: '18% recargo' },
  12: { recargo: 0.25, descripcion: '25% recargo' }
} as const;

// Cupones de descuento disponibles (mock)
export const CUPONES_DISPONIBLES = {
  'DESCUENTO10': {
    codigo: 'DESCUENTO10',
    tipo: 'porcentaje' as const,
    valor: 10,
    descripcion: '10% de descuento',
    minimoCompra: 20000,
    activo: true
  },
  'PRIMERACOMPRA': {
    codigo: 'PRIMERACOMPRA',
    tipo: 'porcentaje' as const,
    valor: 15,
    descripcion: '15% descuento primera compra',
    minimoCompra: 15000,
    activo: true
  },
  'VERANO2024': {
    codigo: 'VERANO2024',
    tipo: 'porcentaje' as const,
    valor: 20,
    descripcion: '20% descuento verano',
    minimoCompra: 25000,
    activo: true
  }
} as const;

// Configuración de validaciones
export const VALIDACIONES = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    maxLength: 100
  },
  telefono: {
    pattern: /^\+?54\s?(\d{2,4})\s?(\d{4})\s?(\d{4})$/,
    maxLength: 20
  },
  dni: {
    pattern: /^\d{7,8}$/,
    maxLength: 8
  },
  codigoPostal: {
    pattern: /^\d{4}$/,
    maxLength: 4
  },
  tarjeta: {
    visa: /^4[0-9]{12}(?:[0-9]{3})?$/,
    mastercard: /^5[1-5][0-9]{14}$/,
    amex: /^3[47][0-9]{13}$/,
    cvv: {
      visa: /^\d{3}$/,
      mastercard: /^\d{3}$/,
      amex: /^\d{4}$/
    }
  }
} as const;