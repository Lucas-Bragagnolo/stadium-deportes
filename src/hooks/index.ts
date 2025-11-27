/**
 * Exportación central de todos los hooks
 */

// Hooks de productos
export { 
  useProducts,
  useInfiniteProducts,
  useFeaturedProducts,
  useProductsByCategory,
  useProductsByBrand,
  useProductsByDeporte,
  useProductsByCollection,
} from './useProducts';

export {
  useProductDetail,
  useProductBySlug,
  useRelatedProducts,
  useProductWithRelated,
} from './useProductDetail';

export {
  useProductSearch,
  useSearchSuggestions,
  useSearchBar,
} from './useProductSearch';

// Hooks de categorías
export {
  useCategories,
  useCategoryDetail,
  useCategoriesWithProducts,
} from './useCategories';

// Hooks de marcas
export {
  useBrands,
  useBrandDetail,
  useBrandsWithProducts,
} from './useBrands';

// Hooks de colecciones
export {
  useCollections,
  useCollectionDetail,
  useActiveCollections,
} from './useCollections';

// Hooks de deportes
export {
  useDeportes,
  useDeportesWithCount,
} from './useDeportes';

// Hooks de equipamiento profesional
export {
  useProfessionalEquipment,
  useProfessionalEquipmentDetail,
  useEquipmentCategories,
  useRelatedEquipment,
  equipmentKeys,
} from './useProfessionalEquipment';

export {
  useProfessionalEquipmentFilters,
} from './useProfessionalEquipmentFilters';

// Hooks existentes
export { useProductVariants, useProductQuantity } from './useProduct';
export { useCarrito } from './useCarrito';
export { useCheckout } from './useCheckout';
