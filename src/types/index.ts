import type { MLUser } from './mercadolibre';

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