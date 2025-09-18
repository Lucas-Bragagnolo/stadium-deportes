import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROFESSIONAL_EQUIPMENT, EQUIPMENT_CATEGORIES } from '../data/professionalEquipment';
import { ProfessionalEquipmentCard } from '../components/professional/ProfessionalEquipmentCard';
import { ProfessionalEquipmentFilters } from '../components/professional/ProfessionalEquipmentFilters';
import { MobileFilterSidebar } from '../components/professional/MobileFilterSidebar';
import { QuoteRequestModal } from '../components/professional/QuoteRequestModal';
import { Button } from '../components/ui/Button';

export const ProfessionalEquipmentPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: 5000000 });
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filtrar equipamiento
  const filteredEquipment = PROFESSIONAL_EQUIPMENT.filter(item => {
    const categoryMatch = !selectedCategory || item.category === selectedCategory;
    const priceMatch = item.price.min >= priceRange.min && item.price.min <= priceRange.max;
    return categoryMatch && priceMatch && item.isAvailable;
  });

  const handleQuoteRequest = (productId: string) => {
    setSelectedProduct(productId);
    setShowQuoteModal(true);
  };

  const handleCardClick = (productId: string) => {
    navigate(`/equipamiento-profesional/${productId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              Equipamiento Profesional
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Soluciones completas para canchas profesionales, clubes y complejos deportivos
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="font-semibold">✓ Certificación FIBA</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="font-semibold">✓ Instalación Profesional</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="font-semibold">✓ Financiación Disponible</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12  md:mx-auto">
        {/* Categorías */}
        <div className="mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-secondary-900 mb-8 text-center">
            Nuestras Especialidades
          </h2>
          
          {/* Desktop: Grid layout */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {EQUIPMENT_CATEGORIES.map((category) => (
              <div
                key={category.id}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? '' : category.id)}
                className={`cursor-pointer rounded-xl p-6 transition-all duration-300 border-2 ${
                  selectedCategory === category.id
                    ? 'border-primary-500 bg-primary-50 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-primary-300 hover:shadow-md'
                }`}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600">
                    {category.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Horizontal scroll */}
          <div className="md:hidden">
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {EQUIPMENT_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(selectedCategory === category.id ? '' : category.id)}
                  className={`cursor-pointer rounded-xl p-4 transition-all duration-300 border-2 flex-shrink-0 w-64 ${
                    selectedCategory === category.id
                      ? 'border-primary-500 bg-primary-50 shadow-lg'
                      : 'border-gray-200 bg-white hover:border-primary-300 hover:shadow-md'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-3">{category.icon}</div>
                    <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {category.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:px-8 lg:px-16 xl:px-24">
          {/* Filtros Desktop */}
          <div className="hidden lg:block lg:col-span-1 order-2 lg:order-1">
            <div className="lg:sticky lg:top-4">
              <ProfessionalEquipmentFilters
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
              />
            </div>
          </div>

          {/* Grid de productos */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Botón de filtros móvil y resultados */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <h3 className="text-xl sm:text-2xl font-semibold text-secondary-900">
                    {filteredEquipment.length} productos disponibles
                  </h3>
                  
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
                
                <Button
                  onClick={() => setShowQuoteModal(true)}
                  className="bg-green-600 hover:bg-green-700 w-full sm:w-auto"
                >
                  <span className="hidden sm:inline">Solicitar Cotización Personalizada</span>
                  <span className="sm:hidden">Cotización</span>
                </Button>
              </div>
            </div>

            {/* Grid */}
            {filteredEquipment.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredEquipment.map((equipment) => (
                  <ProfessionalEquipmentCard
                    key={equipment.id}
                    equipment={equipment}
                    onQuoteRequest={handleQuoteRequest}
                    onClick={() => handleCardClick(equipment.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-gray-600 mb-6">
                  Intenta ajustar los filtros o explora todas las categorías
                </p>
                <Button
                  onClick={() => {
                    setSelectedCategory('');
                    setPriceRange({ min: 0, max: 5000000 });
                  }}
                  variant="outline"
                >
                  Limpiar filtros
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Sección de servicios */}
        <div className="mt-20 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-secondary-900 mb-12">
            Servicios Incluidos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Asesoría Técnica</h3>
              <p className="text-gray-600">Consultoría especializada para tu proyecto</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Instalación</h3>
              <p className="text-gray-600">Instalación profesional incluida</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Financiación</h3>
              <p className="text-gray-600">Planes de pago flexibles</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Soporte</h3>
              <p className="text-gray-600">Mantenimiento y soporte técnico</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      <MobileFilterSidebar
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
      />

      {/* Modal de cotización */}
      {showQuoteModal && (
        <QuoteRequestModal
          productId={selectedProduct}
          onClose={() => {
            setShowQuoteModal(false);
            setSelectedProduct('');
          }}
        />
      )}
    </div>
  );
};