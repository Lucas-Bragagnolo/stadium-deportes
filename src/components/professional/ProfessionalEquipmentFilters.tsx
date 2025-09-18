import { EQUIPMENT_CATEGORIES } from '../../data/professionalEquipment';

interface ProfessionalEquipmentFiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: { min: number; max: number };
  onPriceRangeChange: (range: { min: number; max: number }) => void;
}

export const ProfessionalEquipmentFilters = ({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange
}: ProfessionalEquipmentFiltersProps) => {
  const priceRanges = [
    { label: 'Todos los precios', min: 0, max: 5000000 },
    { label: 'Hasta $500,000', min: 0, max: 500000 },
    { label: '$500,000 - $1,000,000', min: 500000, max: 1000000 },
    { label: '$1,000,000 - $2,000,000', min: 1000000, max: 2000000 },
    { label: 'Más de $2,000,000', min: 2000000, max: 5000000 }
  ];

  const clearFilters = () => {
    onCategoryChange('');
    onPriceRangeChange({ min: 0, max: 5000000 });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-secondary-900">Filtros</h2>
        <button
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Limpiar todo
        </button>
      </div>

      {/* Filtro por categoría */}
      <div className="mb-8">
        <h3 className="font-medium text-secondary-900 mb-4">Categorías</h3>
        <div className="space-y-3">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="category"
              value=""
              checked={selectedCategory === ''}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="sr-only"
            />
            <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
              selectedCategory === '' ? 'border-primary-500' : 'border-gray-300'
            }`}>
              {selectedCategory === '' && (
                <div className="w-2 h-2 rounded-full bg-primary-500"></div>
              )}
            </div>
            <span className="text-gray-700">Todas las categorías</span>
          </label>
          
          {EQUIPMENT_CATEGORIES.map((category) => (
            <label key={category.id} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={selectedCategory === category.id}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                selectedCategory === category.id ? 'border-primary-500' : 'border-gray-300'
              }`}>
                {selectedCategory === category.id && (
                  <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                )}
              </div>
              <span className="text-2xl mr-2">{category.icon}</span>
              <span className="text-gray-700">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Filtro por rango de precio */}
      <div className="mb-8">
        <h3 className="font-medium text-secondary-900 mb-4">Rango de Precios</h3>
        <div className="space-y-3">
          {priceRanges.map((range, index) => (
            <label key={index} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="priceRange"
                checked={priceRange.min === range.min && priceRange.max === range.max}
                onChange={() => onPriceRangeChange({ min: range.min, max: range.max })}
                className="sr-only"
              />
              <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                priceRange.min === range.min && priceRange.max === range.max ? 'border-primary-500' : 'border-gray-300'
              }`}>
                {priceRange.min === range.min && priceRange.max === range.max && (
                  <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                )}
              </div>
              <span className="text-gray-700">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Características */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="font-medium text-secondary-900 mb-4">Características</h3>
        <div className="space-y-3">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-gray-600">Instalación profesional</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-gray-600">Garantía extendida</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-gray-600">Financiación disponible</span>
          </div>
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-gray-600">Certificación FIBA</span>
          </div>
        </div>
      </div>

      {/* Contacto directo */}
      <div className="border-t border-gray-200 pt-6">
        <div className="bg-primary-50 rounded-lg p-4">
          <h4 className="font-semibold text-primary-900 mb-2">¿Necesitas asesoría?</h4>
          <p className="text-sm text-primary-700 mb-3">
            Contacta con nuestros especialistas para una cotización personalizada
          </p>
          <a
            href="tel:+5411123456789"
            className="text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            📞 +54 11 1234-5678
          </a>
        </div>
      </div>
    </div>
  );
};