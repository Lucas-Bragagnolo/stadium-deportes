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

// Default export del servicio principal
export { productService as default } from './productService';
