import { Fragment } from 'react';
import { ProductFilters } from './ProductFilters';

interface MobileFilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    category: string;
    minPrice: string;
    maxPrice: string;
    condition: string;
    search: string;
  };
  onFilterChange: (filters: {
    category: string;
    minPrice: string;
    maxPrice: string;
    condition: string;
    search: string;
  }) => void;
}

export const MobileFilterSidebar = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
}: MobileFilterSidebarProps) => {
  return (
    <Fragment>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header del sidebar */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-primary-50">
          <h2 className="text-lg font-semibold text-secondary-900">
            Filtrar Productos
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Contenido del sidebar */}
        <div className="p-4 h-full overflow-y-auto pb-20">
          <ProductFilters 
            filters={filters}
            onFilterChange={onFilterChange}
          />
        </div>

        {/* Footer con botones */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t border-gray-200">
          <div className="flex gap-3">
            <button
              onClick={() => {
                onFilterChange({
                  category: '',
                  minPrice: '',
                  maxPrice: '',
                  condition: '',
                  search: filters.search, // Mantener la búsqueda
                });
              }}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Limpiar Filtros
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Aplicar Filtros
            </button>
          </div>
        </div>
      </div>
    </Fragment>
  );
};