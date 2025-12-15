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

// Hooks de proyectos
export {
  useProjects,
  useProjectsTransformed,
  useProject,
  useProjectDetail as useProjectDetailHook,
  useFeaturedProjects,
  useProjectSummaries,
  projectKeys,
} from './useProjects';

// Hooks existentes
export { useProductVariants, useProductQuantity } from './useProduct';
export { useCarrito } from './useCarrito';
export { useCheckout } from './useCheckout';

// Hooks de tableros y marcadores
export {
  useTablerosMarcadores,
  useSlidesHero,
  useGaleriaTableros,
} from './useTablerosMarcadores';

// Hooks de pisos deportivos
export {
  usePisosDeportivos,
  useHeroPisos,
  useTiposPisos,
  useGaleriaPisos,
} from './usePisosDeportivos';

// Hooks de marcas principales
export { useMarcasPrincipales } from './useMarcasPrincipales';

// Hooks de novedades
export {
  useNovedades,
  useNovedadDetalle,
  useNovedadesDestacadas,
  useNovedadesRelacionadas,
  useNovedadesEstadisticas,
  novedadesKeys,
} from './useNovedades';
