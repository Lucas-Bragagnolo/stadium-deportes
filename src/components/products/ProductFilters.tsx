import { useState } from 'react';
import { BASKETBALL_CATEGORIES } from '../../utils/constants';

interface ProductFiltersProps {
  filters: {
    category: string;
    minPrice: string;
    maxPrice: string;
    condition: string;
    search: string;
  };
  onFilterChange: (filters: any) => void;
}

export const ProductFilters = ({ filters, onFilterChange }: ProductFiltersProps) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterUpdate = (key: string, value: string) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      category: '',
      minPrice: '',
      maxPrice: '',
      condition: '',
      search: ''
    };
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  return (
    <div className="space-y-6">
      {/* Búsqueda */}
      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-2">
          Buscar productos
        </label>
        <input
          type="text"
          value={localFilters.search}
          onChange={(e) => handleFilterUpdate('search', e.target.value)}
          placeholder="Buscar..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

      {/* Categorías */}
      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-2">
          Categoría
        </label>
        <select
          value={localFilters.category}
          onChange={(e) => handleFilterUpdate('category', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Todas las categorías</option>
          {BASKETBALL_CATEGORIES.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Rango de precios */}
      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-2">
          Rango de precios
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            value={localFilters.minPrice}
            onChange={(e) => handleFilterUpdate('minPrice', e.target.value)}
            placeholder="Mín"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <input
            type="number"
            value={localFilters.maxPrice}
            onChange={(e) => handleFilterUpdate('maxPrice', e.target.value)}
            placeholder="Máx"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>

      {/* Condición */}
      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-2">
          Condición
        </label>
        <select
          value={localFilters.condition}
          onChange={(e) => handleFilterUpdate('condition', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Todas</option>
          <option value="new">Nuevo</option>
          <option value="used">Usado</option>
        </select>
      </div>

      {/* Botón para limpiar filtros */}
      <button
        onClick={clearFilters}
        className="w-full px-4 py-2 text-sm text-secondary-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
      >
        Limpiar filtros
      </button>
    </div>
  );
};