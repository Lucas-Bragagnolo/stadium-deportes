import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductFilters } from '../components/products/ProductFilters';
import { ProductSort } from '../components/products/ProductSort';
import { ProductGrid } from '../components/products/ProductGrid';
import { ProductPagination } from '../components/products/ProductPagination';
import { useProducts } from '../hooks/useProducts';
import { Loader } from '../components/ui/Loader';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Estados para filtros y paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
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
            Nuestros Productos
          </h1>
          <p className="text-xl text-secondary-600">
            Encuentra el mejor equipamiento de básquet para llevar tu juego al siguiente nivel
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar con filtros */}
          <aside className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h2 className="text-xl font-bold text-secondary-900 mb-6">Filtros</h2>
              <ProductFilters 
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            </div>
          </aside>

          {/* Contenido principal */}
          <main className="lg:w-3/4">
            {/* Barra de ordenamiento y resultados */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-secondary-600">
                  {productsData?.paging ? (
                    <span>
                      Mostrando {((currentPage - 1) * 50) + 1}-{Math.min(currentPage * 50, productsData.paging.total)} 
                      de {productsData.paging.total.toLocaleString()} productos
                      {/* Debug info */}
                      <span className="text-xs text-gray-400 ml-2">
                        (Resultados: {productsData.results?.length || 0})
                      </span>
                    </span>
                  ) : (
                    <span>Cargando productos...</span>
                  )}
                </div>
                <ProductSort 
                  sortBy={sortBy}
                  onSortChange={handleSortChange}
                />
              </div>
            </div>

            {/* Grid de productos */}
            {isLoading ? (
              <div className="flex justify-center py-16">
                <Loader size="lg" />
              </div>
            ) : (
              <>
                <ProductGrid products={productsData?.results || []} />
                
                {/* Paginación */}
                {productsData?.paging && (
                  <div className="mt-8">
                    <ProductPagination
                      currentPage={currentPage}
                      totalPages={Math.ceil(productsData.paging.total / 50)}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};