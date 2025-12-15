/**
 * Exportación central de todos los servicios
 */

// Cliente API
export { apiClient, ApiRequestError, setAuthToken, getAuthToken } from './apiClient';
export type { ApiConfig, ApiError, ApiResponse } from './apiClient';

// Mock Adapter
export { mockAdapter, shouldUseMock } from './mockAdapter';

// Servicios
export { productService } from './productService';
export { categoryService } from './categoryService';
export { brandService } from './brandService';
export { collectionService } from './collectionService';
export { deporteService } from './deporteService';
export { professionalEquipmentService } from './professionalEquipmentService';
export { default as projectService, getProjects, getProjectBySlug, getFeaturedProjects } from './projectService';
export { tablerosService, obtenerDatosTablerosMarcadores, obtenerSlidesHero, obtenerTiposTableros, obtenerGaleria } from './tablerosService';
export { pisosDeportivosService, obtenerDatosPisosDeportivos, obtenerHero, obtenerTiposPisos, obtenerGaleria as obtenerGaleriaPisos } from './pisosDeportivosService';
export { marcasPrincipalesService } from './marcasPrincipalesService';
export type { MarcaPrincipal, MarcasPrincipalesResponse } from './marcasPrincipalesService';
export { novedadesService } from './novedadesService';
export type { NovedadesListResponse, NovedadDetailResponse, NovedadesDestacadasResponse, NovedadesParams } from './novedadesService';

// Default export del servicio principal
export { productService as default } from './productService';
