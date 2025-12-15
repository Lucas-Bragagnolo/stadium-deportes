import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Phone, Filter, ChevronDown, Check } from 'lucide-react';
import { useProfessionalEquipmentFilters } from '../hooks/useProfessionalEquipmentFilters';
import { ProfessionalEquipmentCard, ProfessionalEquipmentCardLarge } from '../components/professional/ProfessionalEquipmentCard';
import { QuoteRequestModal } from '../components/professional/QuoteRequestModal';

export const ProfessionalEquipmentPage = () => {
  const navigate = useNavigate();
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState<Set<string>>(new Set(['categoria', 'instalacion', 'financiacion']));

  // Usar el hook de filtros dinámicos
  const {
    filtros,
    opcionesFiltro,
    equipamientoFiltrado,
    filtrosActivos,
    hayFiltrosActivos,
    setCategoria,
    toggleInstalacion,
    toggleFinanciacion,
    toggleGarantia,
    toggleTiempoEntrega,
    limpiarFiltros,
  } = useProfessionalEquipmentFilters();

  const handleQuoteRequest = (productId: string) => {
    setSelectedProduct(productId);
    setShowQuoteModal(true);
  };

  const handleCardClick = (productId: string) => {
    navigate(`/equipamiento-profesional/${productId}`);
  };

  const toggleFilterSection = (id: string) => {
    setExpandedFilters(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Componente de sección de filtro colapsable
  const FilterSection = ({ 
    title, 
    id, 
    children,
  }: { 
    title: string; 
    id: string; 
    children: React.ReactNode;
  }) => {
    const isExpanded = expandedFilters.has(id);
    return (
      <div className="border-b border-gray-100 last:border-b-0">
        <button
          onClick={() => toggleFilterSection(id)}
          className="w-full flex items-center justify-between py-3 text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
        >
          <span className="text-sm font-medium text-secondary-900">{title}</span>
          <ChevronDown 
            size={16} 
            className={`text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
          />
        </button>
        <div className={`overflow-hidden transition-all duration-200 ${isExpanded ? 'max-h-96 pb-3' : 'max-h-0'}`}>
          <div className="space-y-1">
            {children}
          </div>
        </div>
      </div>
    );
  };

  // Componente de opción de filtro (checkbox)
  const FilterOption = ({
    label,
    count,
    checked,
    onChange
  }: {
    label: string;
    count: number;
    checked: boolean;
    onChange: () => void;
  }) => (
    <label 
      className="flex items-center gap-3 py-1.5 px-1 -mx-1 cursor-pointer hover:bg-gray-50 rounded transition-colors"
      onClick={(e) => { e.preventDefault(); onChange(); }}
    >
      <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors flex-shrink-0 ${
        checked ? 'bg-primary-600 border-primary-600' : 'border-gray-300'
      }`}>
        {checked && <Check size={12} className="text-white" />}
      </div>
      <span className="text-sm text-gray-700 flex-1">{label}</span>
      <span className="text-xs text-gray-400">({count})</span>
    </label>
  );

  // Componente de chip de filtro activo
  const FilterChip = ({ 
    label, 
    onRemove 
  }: { 
    label: string; 
    onRemove: () => void 
  }) => (
    <span className="inline-flex items-center gap-1 bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full">
      {label}
      <button onClick={onRemove} className="hover:bg-primary-200 rounded-full p-0.5">
        <X size={12} />
      </button>
    </span>
  );

  // Contenido de los filtros (reutilizado en mobile y desktop)
  const FiltersContent = () => (
    <>
      {/* Categorías */}
      <FilterSection title="Categoría" id="categoria">
        <FilterOption
          label="Todos"
          count={opcionesFiltro.categorias.reduce((acc, c) => acc + c.count, 0)}
          checked={filtros.categoria === ''}
          onChange={() => setCategoria('')}
        />
        {opcionesFiltro.categorias.map((category) => (
          <FilterOption
            key={category.id}
            label={`${category.icono} ${category.nombre}`}
            count={category.count}
            checked={filtros.categoria === category.id}
            onChange={() => setCategoria(category.id)}
          />
        ))}
      </FilterSection>

      {/* Instalación */}
      <FilterSection title="Instalación" id="instalacion">
        <FilterOption
          label="Con instalación incluida"
          count={opcionesFiltro.conInstalacion.si}
          checked={filtros.conInstalacion === true}
          onChange={() => toggleInstalacion(true)}
        />
        <FilterOption
          label="Sin instalación"
          count={opcionesFiltro.conInstalacion.no}
          checked={filtros.conInstalacion === false}
          onChange={() => toggleInstalacion(false)}
        />
      </FilterSection>

      {/* Financiación */}
      <FilterSection title="Financiación" id="financiacion">
        <FilterOption
          label="Con financiación"
          count={opcionesFiltro.conFinanciacion.si}
          checked={filtros.conFinanciacion === true}
          onChange={() => toggleFinanciacion(true)}
        />
        <FilterOption
          label="Sin financiación"
          count={opcionesFiltro.conFinanciacion.no}
          checked={filtros.conFinanciacion === false}
          onChange={() => toggleFinanciacion(false)}
        />
      </FilterSection>

      {/* Garantía */}
      {opcionesFiltro.garantias.length > 1 && (
        <FilterSection title="Garantía" id="garantia">
          {opcionesFiltro.garantias.map(({ valor, count }) => (
            <FilterOption
              key={valor}
              label={valor}
              count={count}
              checked={filtros.garantia.includes(valor)}
              onChange={() => toggleGarantia(valor)}
            />
          ))}
        </FilterSection>
      )}

      {/* Tiempo de entrega */}
      {opcionesFiltro.tiemposEntrega.length > 1 && (
        <FilterSection title="Tiempo de entrega" id="tiempo">
          {opcionesFiltro.tiemposEntrega.map(({ valor, count }) => (
            <FilterOption
              key={valor}
              label={valor}
              count={count}
              checked={filtros.tiempoEntrega.includes(valor)}
              onChange={() => toggleTiempoEntrega(valor)}
            />
          ))}
        </FilterSection>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Compacto */}
      <div className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 py-6 sm:py-10 lg:py-14">
          <div className="max-w-3xl">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display mb-2 sm:mb-3">
              Equipamiento Profesional
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-primary-100 mb-3 sm:mb-4">
              Soluciones para canchas, clubes y complejos deportivos
            </p>
            
            {/* Badges */}
            <div className="flex gap-2 flex-wrap">
              <span className="bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 text-xs sm:text-sm font-medium">
                ✓ Certificación FIBA
              </span>
              <span className="bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 text-xs sm:text-sm font-medium">
                ✓ Instalación profesional
              </span>
              <span className="bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 text-xs sm:text-sm font-medium">
                ✓ Financiación disponible
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main content con sidebar */}
      <div className="container mx-auto px-4 py-6 lg:py-8">
        <div className="lg:flex lg:gap-8">
          
          {/* Sidebar de filtros - Desktop (fijo a la izquierda) */}
          <aside className="hidden lg:block lg:w-64 xl:w-72 flex-shrink-0">
            <div className="sticky top-4 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Header del sidebar */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                <div className="flex items-center gap-2">
                  <Filter size={18} className="text-primary-600" />
                  <span className="font-semibold text-secondary-900">Filtros</span>
                </div>
                {hayFiltrosActivos && (
                  <button
                    onClick={limpiarFiltros}
                    className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Limpiar todo
                  </button>
                )}
              </div>
              
              {/* Contenido de filtros */}
              <div className="p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
                <FiltersContent />
              </div>
            </div>
          </aside>

          {/* Contenido principal */}
          <main className="flex-1 min-w-0">
            {/* Barra superior mobile */}
            <div className="flex items-center justify-between gap-3 mb-4">
              {/* Botón filtros - Solo mobile */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className={`lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  hayFiltrosActivos
                    ? 'bg-primary-100 text-primary-700 border border-primary-200'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                }`}
              >
                <Filter size={16} />
                <span>Filtros</span>
                {filtrosActivos > 0 && (
                  <span className="bg-primary-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                    {filtrosActivos}
                  </span>
                )}
              </button>

              {/* Contador de resultados */}
              <span className="text-sm text-gray-500">
                {equipamientoFiltrado.length} {equipamientoFiltrado.length === 1 ? 'producto' : 'productos'}
              </span>

              {/* Botón cotización */}
              <button
                onClick={() => setShowQuoteModal(true)}
                className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-3 py-2 rounded-lg transition-colors ml-auto"
              >
                <Phone size={16} />
                <span className="hidden sm:inline">Solicitar cotización</span>
                <span className="sm:hidden">Cotizar</span>
              </button>
            </div>

            {/* Filtros activos (chips) - Solo mobile cuando hay filtros */}
            {hayFiltrosActivos && (
              <div className="lg:hidden flex flex-wrap gap-2 mb-4">
                {filtros.categoria && (
                  <FilterChip 
                    label={opcionesFiltro.categorias.find(c => c.id === filtros.categoria)?.nombre || filtros.categoria}
                    onRemove={() => setCategoria('')}
                  />
                )}
                {filtros.conInstalacion !== null && (
                  <FilterChip 
                    label={filtros.conInstalacion ? 'Con instalación' : 'Sin instalación'}
                    onRemove={() => toggleInstalacion(filtros.conInstalacion)}
                  />
                )}
                {filtros.conFinanciacion !== null && (
                  <FilterChip 
                    label={filtros.conFinanciacion ? 'Con financiación' : 'Sin financiación'}
                    onRemove={() => toggleFinanciacion(filtros.conFinanciacion)}
                  />
                )}
                {filtros.garantia.map(g => (
                  <FilterChip key={g} label={`Garantía ${g}`} onRemove={() => toggleGarantia(g)} />
                ))}
                {filtros.tiempoEntrega.map(t => (
                  <FilterChip key={t} label={t} onRemove={() => toggleTiempoEntrega(t)} />
                ))}
                <button
                  onClick={limpiarFiltros}
                  className="text-xs text-gray-500 hover:text-gray-700 underline"
                >
                  Limpiar
                </button>
              </div>
            )}

            {/* Grid de productos */}
            {equipamientoFiltrado.length > 0 ? (
              <>
                {/* Mobile/Tablet: Lista compacta */}
                <div className="lg:hidden space-y-3">
                  {equipamientoFiltrado.map((equipment) => (
                    <ProfessionalEquipmentCard
                      key={equipment.id}
                      equipment={equipment}
                      onQuoteRequest={handleQuoteRequest}
                      onClick={() => handleCardClick(String(equipment.id))}
                    />
                  ))}
                </div>

                {/* Desktop: Grid de tarjetas */}
                <div className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {equipamientoFiltrado.map((equipment) => (
                    <ProfessionalEquipmentCardLarge
                      key={equipment.id}
                      equipment={equipment}
                      onQuoteRequest={handleQuoteRequest}
                      onClick={() => handleCardClick(String(equipment.id))}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 sm:py-16 bg-white rounded-xl border border-gray-100">
                <div className="text-4xl sm:text-5xl mb-3">🔍</div>
                <h3 className="text-base sm:text-lg font-semibold text-secondary-900 mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Intenta ajustar los filtros
                </p>
                <button
                  onClick={limpiarFiltros}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  Limpiar filtros
                </button>
              </div>
            )}

            {/* Sección de servicios */}
            <div className="mt-10 sm:mt-12">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-center text-secondary-900 mb-6">
                  Servicios Incluidos
                </h2>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { icon: '📋', title: 'Asesoría Técnica', desc: 'Consultoría especializada' },
                    { icon: '🔧', title: 'Instalación', desc: 'Profesional incluida' },
                    { icon: '💳', title: 'Financiación', desc: 'Planes flexibles' },
                    { icon: '🛡️', title: 'Soporte', desc: 'Mantenimiento técnico' },
                  ].map((service, idx) => (
                    <div key={idx} className="text-center p-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-lg sm:text-xl">{service.icon}</span>
                      </div>
                      <h3 className="font-semibold text-secondary-900 mb-0.5 text-xs sm:text-sm">{service.title}</h3>
                      <p className="text-[10px] sm:text-xs text-gray-500">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* CTA flotante en mobile */}
      <div className="fixed bottom-4 left-4 right-4 sm:hidden z-40">
        <button
          onClick={() => setShowQuoteModal(true)}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
        >
          <Phone size={18} />
          Solicitar Cotización
        </button>
      </div>

      {/* Sidebar de filtros - Mobile (desde la izquierda) */}
      {showMobileFilters && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => setShowMobileFilters(false)}
          />
          
          {/* Sidebar */}
          <div className="fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 lg:hidden flex flex-col animate-slide-from-left shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-primary-600" />
                <span className="font-semibold text-secondary-900">Filtros</span>
                {filtrosActivos > 0 && (
                  <span className="bg-primary-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {filtrosActivos}
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Contenido de filtros */}
            <div className="flex-1 overflow-y-auto p-4">
              <FiltersContent />
            </div>
            
            {/* Footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-2">
              {hayFiltrosActivos && (
                <button
                  onClick={limpiarFiltros}
                  className="w-full text-sm text-gray-600 hover:text-gray-800 py-2"
                >
                  Limpiar filtros
                </button>
              )}
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 rounded-xl transition-colors"
              >
                Ver {equipamientoFiltrado.length} {equipamientoFiltrado.length === 1 ? 'producto' : 'productos'}
              </button>
            </div>
          </div>
        </>
      )}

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
