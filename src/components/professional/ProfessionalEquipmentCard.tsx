import type { EquipamientoProfesional } from '../../data/professionalEquipment';
import { Phone } from 'lucide-react';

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
    onQuoteRequest(String(equipment.id));
  };

  return (
    <div 
      className="bg-white transition-all duration-200 overflow-hidden active:bg-gray-50 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex p-3">
        {/* Imagen del producto - lado izquierdo (cuadrada) */}
        <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
          <img
            src={equipment.imagenes[0]}
            alt={equipment.nombre}
            className="w-full h-full object-cover"
          />
          
          {/* Badge de financiación */}
          {equipment.financiacion && (
            <div className="absolute top-1 left-1 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
              Financiación
            </div>
          )}

          {/* Múltiples imágenes indicator */}
          {equipment.imagenes.length > 1 && (
            <div className="absolute bottom-1 right-1 bg-black bg-opacity-60 text-white text-[10px] px-1.5 py-0.5 rounded-full">
              +{equipment.imagenes.length - 1}
            </div>
          )}
        </div>

        {/* Información del producto - lado derecho */}
        <div className="flex-1 pl-3 flex flex-col min-w-0">
          {/* Badge de instalación */}
          {equipment.instalacion && (
            <div className="mb-1">
              <span className="bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                INSTALACIÓN INCLUIDA
              </span>
            </div>
          )}

          {/* Nombre del producto */}
          <h3 className="text-[13px] font-medium text-gray-800 line-clamp-2 leading-snug">
            {equipment.nombre}
          </h3>

          {/* Info rápida */}
          <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-500">
            <span>🛡 {equipment.garantia}</span>
            <span>|</span>
            <span>⏱ {equipment.tiempoEntrega}</span>
          </div>

          {/* Categoría */}
          <div className="mt-auto pt-2">
            <span className="text-[11px] text-primary-600 font-medium">
              {equipment.categoria}
            </span>
          </div>

          {/* Botón cotizar */}
          <button
            onClick={handleQuoteClick}
            className="mt-2 flex items-center justify-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-xs font-medium py-2 px-3 rounded-lg transition-colors w-full"
          >
            <Phone size={12} />
            Solicitar Cotización
          </button>
        </div>
      </div>
    </div>
  );
};

// Versión de tarjeta más grande para desktop grid (estilo similar a ProductCard)
export const ProfessionalEquipmentCardLarge = ({ 
  equipment, 
  onQuoteRequest,
  onClick 
}: ProfessionalEquipmentCardProps) => {
  
  const handleQuoteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuoteRequest(String(equipment.id));
  };

  return (
    <div 
      className="bg-white transition-all duration-300 overflow-hidden hover:border-primary-200 hover:shadow-xl cursor-pointer group hover-lift rounded-lg border border-gray-200"
      onClick={onClick}
    >
      {/* Imagen - Aspect square para mantener proporción cuadrada */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={equipment.imagenes[0]}
          alt={equipment.nombre}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges superiores */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {equipment.financiacion && (
            <span className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              Financiación
            </span>
          )}
          {equipment.instalacion && (
            <span className="bg-blue-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              Instalación incluida
            </span>
          )}
        </div>

        {/* Múltiples imágenes indicator */}
        {equipment.imagenes.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full">
            +{equipment.imagenes.length - 1}
          </div>
        )}
      </div>

      {/* Información del producto */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-secondary-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors leading-relaxed">
          {equipment.nombre}
        </h3>
        
        {/* Descripción corta */}
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {equipment.descripcion}
        </p>
        
        {/* Info rápida */}
        <div className="flex items-center justify-between text-xs text-gray-600 mb-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span>⏱</span> {equipment.tiempoEntrega}
            </span>
            <span className="flex items-center gap-1">
              <span>🛡</span> {equipment.garantia}
            </span>
          </div>
        </div>

        {/* Categoría y marca */}
        <div className="flex items-center justify-between text-xs mb-4">
          <span className="text-primary-500 font-medium">
            {equipment.categoria}
          </span>
        </div>

        {/* Botón de cotización */}
        <button
          onClick={handleQuoteClick}
          className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors"
        >
          <Phone size={16} />
          Solicitar Cotización
        </button>
      </div>
    </div>
  );
};