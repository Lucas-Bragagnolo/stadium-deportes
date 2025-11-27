import type { EquipamientoProfesional } from '../../data/professionalEquipment';
import { ChevronRight } from 'lucide-react';

interface ProfessionalEquipmentCardProps {
  equipment: EquipamientoProfesional;
  onQuoteRequest: (productId: string) => void;
  onClick?: () => void;
}

export const ProfessionalEquipmentCard = ({ 
  equipment, 
  onQuoteRequest,
  onClick 
}: ProfessionalEquipmentCardProps) => {
  
  const handleQuoteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuoteRequest(equipment.id);
  };

  return (
    <div 
      className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer"
      onClick={onClick}
    >
      {/* Layout Horizontal en Mobile, puede ser vertical en desktop si se prefiere */}
      <div className="flex flex-row">
        {/* Imagen - Compacta en mobile */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex-shrink-0">
          <img
            src={equipment.imagenes[0]}
            alt={equipment.nombre}
            className="w-full h-full object-cover"
          />
          
          {/* Badge de financiación - Solo icono en mobile */}
          {equipment.financiacion && (
            <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2">
              <span className="bg-green-500 text-white p-1 sm:px-2 sm:py-0.5 rounded-full text-[10px] sm:text-xs font-medium flex items-center gap-1">
                <span className="hidden sm:inline">Financiación</span>
                <span className="sm:hidden">💳</span>
              </span>
            </div>
          )}
        </div>

        {/* Contenido */}
        <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between min-w-0">
          {/* Header */}
          <div>
            {/* Título - Truncado en mobile */}
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-secondary-900 line-clamp-2 leading-tight mb-1">
              {equipment.nombre}
            </h3>
            
            {/* Descripción - Solo visible en pantallas grandes */}
            <p className="hidden lg:block text-sm text-gray-500 line-clamp-2 mb-2">
              {equipment.descripcion}
            </p>
            
            {/* Tags compactos */}
            <div className="flex flex-wrap gap-1 mb-2">
              {equipment.instalacion && (
                <span className="inline-flex items-center text-[10px] sm:text-xs text-green-700 bg-green-50 px-1.5 py-0.5 rounded">
                  ✓ Instalación
                </span>
              )}
              <span className="inline-flex items-center text-[10px] sm:text-xs text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                {equipment.garantia}
              </span>
              <span className="hidden sm:inline-flex items-center text-[10px] sm:text-xs text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                {equipment.tiempoEntrega}
              </span>
            </div>
          </div>

          {/* Footer con acciones */}
          <div className="flex items-center justify-between gap-2 mt-auto">
            <button
              onClick={handleQuoteClick}
              className="text-xs sm:text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors whitespace-nowrap"
            >
              Cotizar
            </button>
            
            <div className="flex items-center text-xs sm:text-sm text-gray-400 group-hover:text-primary-500 transition-colors">
              <span className="hidden sm:inline mr-1">Ver más</span>
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Versión de tarjeta más grande para desktop grid
export const ProfessionalEquipmentCardLarge = ({ 
  equipment, 
  onQuoteRequest,
  onClick 
}: ProfessionalEquipmentCardProps) => {
  
  const handleQuoteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuoteRequest(equipment.id);
  };

  return (
    <div 
      className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer"
      onClick={onClick}
    >
      {/* Imagen */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={equipment.imagenes[0]}
          alt={equipment.nombre}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {equipment.financiacion && (
            <span className="bg-green-500 text-white px-2.5 py-1 rounded-full text-xs font-medium shadow-sm">
              Financiación
            </span>
          )}
          {equipment.instalacion && (
            <span className="bg-blue-500 text-white px-2.5 py-1 rounded-full text-xs font-medium shadow-sm">
              Instalación incluida
            </span>
          )}
        </div>
      </div>

      {/* Contenido */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-secondary-900 line-clamp-1 mb-2">
          {equipment.nombre}
        </h3>
        
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">
          {equipment.descripcion}
        </p>
        
        {/* Info rápida */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <span>⏱</span> {equipment.tiempoEntrega}
          </span>
          <span className="flex items-center gap-1">
            <span>🛡</span> {equipment.garantia}
          </span>
        </div>

        {/* Acciones */}
        <div className="flex gap-2">
          <button
            onClick={handleQuoteClick}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors"
          >
            Solicitar Cotización
          </button>
          <button
            onClick={onClick}
            className="p-2.5 border border-gray-200 hover:border-primary-300 hover:bg-primary-50 rounded-lg transition-colors"
          >
            <ChevronRight size={18} className="text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  );
};