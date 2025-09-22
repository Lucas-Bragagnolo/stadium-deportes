// Tipos principales para productos de Mercado Libre
export interface MLProduct {
  id: string;
  title: string;
  price: number;
  currency_id: string;
  available_quantity: number;
  sold_quantity: number;
  condition: 'new' | 'used';
  permalink: string;
  thumbnail: string;
  pictures: MLPicture[];
  description?: string;
  category_id: string;
  attributes: MLAttribute[];
  variations?: MLVariation[];
  seller: MLSeller;
  shipping: MLShipping;
  tags: string[];
  original_price?: number;
  reviews?: {
    rating_average: number;
    total: number;
  };
  // Campos para productos destacados
  featured?: boolean;
  featured_order?: number;
}

export interface MLPicture {
  id: string;
  url: string;
  secure_url: string;
  size: string;
  max_size: string;
}

export interface MLAttribute {
  id: string;
  name: string;
  value_id?: string;
  value_name: string;
  value_struct?: any;
  values: MLAttributeValue[];
}

export interface MLAttributeValue {
  id: string;
  name: string;
  struct?: any;
}

export interface MLVariation {
  id: number;
  price: number;
  attribute_combinations: MLAttributeCombination[];
  available_quantity: number;
  sold_quantity: number;
  picture_ids: string[];
}

export interface MLAttributeCombination {
  id: string;
  name: string;
  value_id: string;
  value_name: string;
}

export interface MLSeller {
  id: number;
  nickname: string;
  car_dealer: boolean;
  real_estate_agency: boolean;
  tags: string[];
}

export interface MLShipping {
  mode: string;
  free_shipping: boolean;
  tags: string[];
  dimensions?: string;
  local_pick_up: boolean;
}

// Tipos para categorías
export interface MLCategory {
  id: string;
  name: string;
  picture?: string;
  permalink?: string;
  total_items_in_this_category?: number;
  path_from_root?: MLCategoryPath[];
  children_categories?: MLCategory[];
  attribute_types?: string;
  settings?: any;
  meta_categ_id?: string;
  attributable?: boolean;
}

export interface MLCategoryPath {
  id: string;
  name: string;
}

// Tipos para búsqueda
export interface MLSearchParams {
  q?: string;
  category?: string;
  seller_id?: number;
  condition?: 'new' | 'used';
  shipping?: 'free';
  sort?: 'relevance' | 'price_asc' | 'price_desc';
  limit?: number;
  offset?: number;
}

export interface MLSearchResponse {
  site_id: string;
  country_default_time_zone: string;
  query?: string;
  paging: MLPaging;
  results: MLProduct[];
  sort: MLSort;
  available_sorts: MLSort[];
  filters: MLFilter[];
  available_filters: MLFilter[];
}

export interface MLPaging {
  total: number;
  primary_results: number;
  offset: number;
  limit: number;
}

export interface MLSort {
  id: string;
  name: string;
}

export interface MLFilter {
  id: string;
  name: string;
  type: string;
  values: MLFilterValue[];
}

export interface MLFilterValue {
  id: string;
  name: string;
  path_from_root?: MLCategoryPath[];
  results?: number;
}

// Tipos para autenticación OAuth
export interface MLAuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  scope: string;
  user_id: number;
}

export interface MLUser {
  id: number;
  nickname: string;
  registration_date: string;
  first_name: string;
  last_name: string;
  country_id: string;
  email: string;
  identification: {
    type: string;
    number: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    zip_code: string;
  };
  phone: {
    area_code: string;
    number: string;
    extension: string;
    verified: boolean;
  };
}