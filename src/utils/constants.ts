// URLs de la API (ahora configurables)
import { API_CONFIG } from '../config/app';

export const ML_API_BASE_URL = API_CONFIG.mercadolibre.baseUrl;
export const ML_AUTH_URL = 'https://auth.mercadolibre.com.ar/authorization';
export const ML_SITE_ID = API_CONFIG.mercadolibre.siteId;

// Configuración OAuth de Mercado Libre
export const ML_CLIENT_ID = API_CONFIG.mercadolibre.clientId;
export const ML_CLIENT_SECRET = API_CONFIG.mercadolibre.clientSecret;
export const ML_REDIRECT_URI = API_CONFIG.mercadolibre.redirectUri;

// URLs de Mercado Pago
export const MP_BASE_URL = 'https://api.mercadopago.com';
export const MP_PUBLIC_KEY = import.meta.env.VITE_MP_PUBLIC_KEY || '';

// Configuración de la aplicación
export const APP_CONFIG = {
  name: 'Stadium deportes',
  description: 'Tu tienda de equipamiento de básquet',
  version: '1.0.0',
  contact: {
    email: 'info@stadiumdeportes.com',
    phone: '+54 11 1234-5678',
    whatsapp: '+54 11 1234-5678'
  },
  social: {
    instagram: '@stadiumdeportes',
    facebook: 'stadiumdeportes',
    twitter: '@stadiumdeportes'
  }
} as const;

// Categorías principales de productos de básquet
export type BasketballCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
};

export const BASKETBALL_CATEGORIES: BasketballCategory[] = [
  {
    id: 'MLA1276',
    name: 'Soportes de Básquet',
    slug: 'soportes-basquet',
    description: 'Profesionales y para uso doméstico',
    image: '/stadium-deportes/soporte-basquet.png'
  },
  {
    id: 'MLA409431',
    name: 'Pelotas',
    slug: 'pelotas',
    description: 'pelotas',
    image: '/stadium-deportes/pelotas-spalding.jpg'
  },
  {
    id: 'MLA409430',
    name: 'Tableros y Aros',
    slug: 'tableros-y-aros',
    description: 'Tableros y aros de alta calidad para canchas profesionales',
    image: '/stadium-deportes/volcada_1.png'
  },
  {
    id: 'MLA409432',
    name: 'Redes y protectores',
    slug: 'redes-protectores',
    description: 'Redes y protectores profesionales y para entrenamiento',
    image: '/stadium-deportes/aro-soporte-2.png'
  },
  {
    id: 'MLA1071',
    name: 'Accesorios',
    slug: 'accesorios',
    description: 'Accesorios y equipamiento adicional',
    image: '/stadium-deportes/accesorio.png'
  },
] as const;

// Tipos de servicios para cotizaciones
export const QUOTE_SERVICES = [
  {
    id: 'floor_installation',
    name: 'Instalación de Pisos',
    description: 'Instalación profesional de pisos deportivos',
    icon: '🏗️'
  },
  {
    id: 'equipment_installation',
    name: 'Instalación de Equipamiento',
    description: 'Instalación de aros, tableros y estructuras',
    icon: '🔧'
  },
  {
    id: 'maintenance',
    name: 'Mantenimiento',
    description: 'Mantenimiento y reparación de instalaciones',
    icon: '🛠️'
  },
  {
    id: 'other',
    name: 'Otro Servicio',
    description: 'Otros servicios personalizados',
    icon: '💼'
  }
] as const;

// Opciones de ordenamiento para productos
export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Más relevantes' },
  { value: 'price_asc', label: 'Menor precio' },
  { value: 'price_desc', label: 'Mayor precio' },
  { value: 'newest', label: 'Más nuevos' }
] as const;

// Rangos de precio predefinidos
export const PRICE_RANGES = [
  { min: 0, max: 10000, label: 'Hasta $10.000' },
  { min: 10000, max: 25000, label: '$10.000 - $25.000' },
  { min: 25000, max: 50000, label: '$25.000 - $50.000' },
  { min: 50000, max: 100000, label: '$50.000 - $100.000' },
  { min: 100000, max: 999999, label: 'Más de $100.000' }
] as const;

// Tallas comunes para calzado deportivo
export const SHOE_SIZES = [
  '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48'
] as const;

// Tallas de ropa deportiva
export const CLOTHING_SIZES = [
  'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'
] as const;

// Colores principales
export const COLORS = [
  { name: 'Negro', value: 'black', hex: '#000000' },
  { name: 'Blanco', value: 'white', hex: '#FFFFFF' },
  { name: 'Azul', value: 'blue', hex: '#3B82F6' },
  { name: 'Rojo', value: 'red', hex: '#EF4444' },
  { name: 'Verde', value: 'green', hex: '#10B981' },
  { name: 'Amarillo', value: 'yellow', hex: '#F59E0B' },
  { name: 'Naranja', value: 'orange', hex: '#F97316' },
  { name: 'Gris', value: 'gray', hex: '#6B7280' }
] as const;

// Configuración del carrito
export const CART_CONFIG = {
  maxItems: 50,
  maxQuantityPerItem: 10,
  storageKey: 'stadium_deportes_cart',
  autoSaveDelay: 1000 // ms
} as const;

// Configuración de paginación
export const PAGINATION_CONFIG = {
  defaultLimit: 20,
  maxLimit: 50,
  showPages: 5
} as const;

// Configuración de imágenes
export const IMAGE_CONFIG = {
  thumbnailSize: { width: 300, height: 300 },
  cardSize: { width: 400, height: 400 },
  detailSize: { width: 800, height: 800 },
  heroSize: { width: 1200, height: 600 },
  fallbackImage: '/images/placeholder-product.jpg'
} as const;

// Breakpoints para responsive design (siguiendo Tailwind CSS)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
} as const;

// Duración de animaciones
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500
} as const;

// Configuración de notificaciones
export const NOTIFICATION_CONFIG = {
  defaultDuration: 5000,
  positions: ['top-right', 'top-left', 'bottom-right', 'bottom-left'] as const,
  maxNotifications: 5
} as const;

// Regex patterns útiles
export const PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^(\+?54\s?)?(\d{2,4})\s?\d{4}[\s-]?\d{4}$/,
  zipCode: /^\d{4}$/,
  onlyNumbers: /^\d+$/,
  slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/
} as const;