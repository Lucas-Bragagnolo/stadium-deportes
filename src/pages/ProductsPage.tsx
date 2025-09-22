import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import { ProductFilters } from '../components/products/ProductFilters';
import { ProductSort } from '../components/products/ProductSort';
import { ProductGrid } from '../components/products/ProductGrid';
import { ProductPagination } from '../components/products/ProductPagination';
import { MobileFilterSidebar } from '../components/products/MobileFilterSidebar';
import { useProducts } from '../hooks/useProducts';
import { Loader } from '../components/ui/Loader';
import { Button } from '../components/ui/Button';
import { BASKETBALL_CATEGORIES } from '../utils/constants';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { category: categorySlug } = useParams<{ category: string }>();
  
  // Encontrar la categoría por slug
  const selectedCategory = categorySlug 
    ? BASKETBALL_CATEGORIES.find(cat => cat.slug === categorySlug)
    : null;
  
  // Estados para filtros y paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: selectedCategory?.id || searchParams.get('category') || '',
    minPrice: searchParams.get('min_price') || '',
    maxPrice: searchParams.get('max_price') || '',
    condition: searchParams.get('condition') || '',
    search: searchParams.get('q') || ''
  });

  // Hook para obtener productos
  const { 
    data: productsData, 
    isLoading, 
    error 
  } = useProducts({
    page: currentPage,
    sort: sortBy,
    ...filters
  });

  // Actualizar filtros cuando cambie la categoría de la URL
  useEffect(() => {
    if (selectedCategory && selectedCategory.id !== filters.category) {
      setFilters(prev => ({
        ...prev,
        category: selectedCategory.id
      }));
      setCurrentPage(1);
    }
  }, [selectedCategory, filters.category]);

  // Actualizar URL cuando cambien los filtros
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (filters.category) params.set('category', filters.category);
    if (filters.minPrice) params.set('min_price', filters.minPrice);
    if (filters.maxPrice) params.set('max_price', filters.maxPrice);
    if (filters.condition) params.set('condition', filters.condition);
    if (filters.search) params.set('q', filters.search);
    if (sortBy !== 'relevance') params.set('sort', sortBy);
    if (currentPage > 1) params.set('page', currentPage.toString());

    setSearchParams(params);
  }, [filters, sortBy, currentPage, setSearchParams]);

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset a la primera página cuando cambian filtros
  };

  const handleSortChange = (newSort: string) => {
    setSortBy(newSort);
    setCurrentPage(1); // Reset a la primera página cuando cambia ordenamiento
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll hacia arriba cuando cambia de página
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error al cargar productos</h2>
          <p className="text-gray-600">Hubo un problema al obtener los productos. Por favor, intenta más tarde.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header de la página */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-4">
            {selectedCategory ? selectedCategory.name : 'Nuestros Productos'}
          </h1>
          <p className="text-xl text-secondary-600">
            {selectedCategory 
              ? selectedCategory.description 
              : 'Encuentra el mejor equipamiento de básquet para llevar tu juego al siguiente nivel'
            }
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:px-8 lg:px-16 xl:px-24">
          {/* Filtros Desktop */}
          <div className="hidden lg:block lg:col-span-1 order-2 lg:order-1">
            <div className="lg:sticky lg:top-4">
              <div className="bg-white  p-6">
                <h2 className="text-xl font-bold text-secondary-900 mb-6">Filtros</h2>
                <ProductFilters 
                  filters={filters}
                  onFilterChange={handleFilterChange}
                />
              </div>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Barra de ordenamiento y resultados */}
            <div className="bg-white p-6 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="text-secondary-600">
                    {productsData?.paging ? (
                      <span className="text-lg sm:text-xl font-semibold text-secondary-900">
                        {productsData.paging.total.toLocaleString()} productos
                      </span>
                    ) : (
                      <span>Cargando productos...</span>
                    )}
                  </div>
                  
                  {/* Botón de filtros móvil */}
                  <Button
                    onClick={() => setShowMobileFilters(true)}
                    className="lg:hidden flex items-center gap-2 bg-secondary-100 text-secondary-700 hover:bg-secondary-200 border border-secondary-300"
                    variant="outline"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                      />
                    </svg>
                    Filtros
                  </Button>
                </div>

                <div className="w-full sm:w-auto">
                  <ProductSort 
                    sortBy={sortBy}
                    onSortChange={handleSortChange}
                  />
                </div>
              </div>

              {/* Información de resultados */}
              {productsData?.paging && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-600">
                    Mostrando {((currentPage - 1) * 50) + 1}-{Math.min(currentPage * 50, productsData.paging.total)} 
                    de {productsData.paging.total.toLocaleString()} productos
                    <span className="text-xs text-gray-400 ml-2">
                      (Resultados: {productsData.results?.length || 0})
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Grid de productos */}
            {isLoading ? (
              <div className="flex justify-center py-16">
                <Loader size="lg" />
              </div>
            ) : productsData?.results && productsData.results.length > 0 ? (
              <>
                <ProductGrid products={productsData.results} />
                
                {/* Paginación */}
                {productsData.paging && (
                  <div className="mt-8">
                    <ProductPagination
                      currentPage={currentPage}
                      totalPages={Math.ceil(productsData.paging.total / 50)}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-gray-600 mb-6">
                  Intenta ajustar los filtros o explora todas las categorías
                </p>
                <Button
                  onClick={() => {
                    setFilters({
                      category: '',
                      minPrice: '',
                      maxPrice: '',
                      condition: '',
                      search: ''
                    });
                    setCurrentPage(1);
                  }}
                  variant="outline"
                >
                  Limpiar todos los filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar móvil para filtros */}
      <MobileFilterSidebar
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        filters={filters}
        onFilterChange={(newFilters) => {
          handleFilterChange(newFilters);
          setShowMobileFilters(false);
        }}
      />
    </div>
  );
};