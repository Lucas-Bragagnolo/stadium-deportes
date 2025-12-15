import { useNavigate } from 'react-router-dom';
import type { EquipamientoProfesional } from '../../data/professionalEquipment';

interface EquipmentCardProps {
  equipment: EquipamientoProfesional;
  className?: string;
  /** Layout del card: 'grid' para cards verticales (desktop), 'list' para cards horizontales (mobile) */
  layout?: 'grid' | 'list';
}

export const EquipmentCard = ({ 
  equipment, 
  className = '', 
  layout = 'grid'
}: EquipmentCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/equipamiento-profesional/${equipment.id}`);
  };

  // Layout horizontal estilo lista (para mobile)
  if (layout === 'list') {
    return (
      <div
        onClick={handleClick}
        className={`bg-white transition-all duration-200 overflow-hidden active:bg-gray-50 cursor-pointer group ${className}`}
      >
        <div className="flex p-3">
          {/* Imagen del producto - lado izquierdo */}
          <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
            <img
              src={equipment.imagenes?.[0] || '/placeholder-image.jpg'}
              alt={equipment.nombre}
              className="w-full h-full object-contain"
            />

            {/* Badge de financiación */}
            {equipment.financiacion && (
              <div className="absolute top-1 left-1 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                Financiación
              </div>
            )}
          </div>

          {/* Información del producto - lado derecho */}
          <div className="flex-1 pl-3 flex flex-col min-w-0">
            {/* Badge instalación */}
            {equipment.instalacion && (
              <div className="mb-1">
                <span className="bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  INSTALACIÓN INCLUIDA
                </span>
              </div>
            )}

            {/* Nombre del producto */}
            <h3 className="text-[13px] font-normal text-gray-700 line-clamp-2 leading-snug">
              {equipment.nombre}
            </h3>

            {/* Info rápida */}
            <div className="flex items-center gap-1 mt-1 text-[11px] text-gray-500">
              <span>🛡 {equipment.garantia}</span>
              <span>|</span>
              <span>⏱ {equipment.tiempoEntrega}</span>
            </div>

            {/* Precio - Consultar */}
            <div className="mt-auto pt-2">
              <div className="flex flex-col">
                <span className="text-xl font-normal text-gray-400">
                  Consultar
                </span>
              </div>
            </div>

            {/* Categoría */}
            <span className="text-[10px] text-gray-400 mt-1">
              {equipment.categoria}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Layout vertical estilo grid (para desktop)
  return (
    <div
      onClick={handleClick}
      className={`bg-transparent p-3 rounded-xl border border-transparent hover:border-gray-300 transition-all duration-200 ease-out cursor-pointer group h-full flex flex-col ${className}`}
    >
      {/* Imagen del producto */}
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-50">
        <img
          src={equipment.imagenes?.[0] || '/placeholder-image.jpg'}
          alt={equipment.nombre}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Múltiples imágenes indicator */}
        {equipment.imagenes && equipment.imagenes.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full">
            +{equipment.imagenes.length - 1}
          </div>
        )}

        {/* Badge de financiación */}
        {equipment.financiacion && (
          <div className="absolute top-3 left-3 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
            Financiación
          </div>
        )}
      </div>

      {/* Información del producto */}
      <div className="pt-4 flex flex-col flex-1">
        <h3 className="text-sm font-medium text-secondary-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors leading-relaxed">
          {equipment.nombre}
        </h3>

        {/* Descripción corta */}
        {equipment.descripcion && (
          <p className="text-xs text-gray-500 mb-2 line-clamp-1">
            {equipment.descripcion.length > 50 ? equipment.descripcion.substring(0, 50) + '...' : equipment.descripcion}
          </p>
        )}

        {/* Precio - Consultar */}
        <div className="mb-3">
          <p className="text-xl font-bold text-gray-400">
            Consultar precio
          </p>
        </div>

        {/* Información adicional */}
        <div className="flex items-center justify-between text-xs text-gray-600 mt-auto">
          <div className="flex items-center gap-2">
            {/* Garantía */}
            <span className="flex items-center gap-1">
              <span>🛡</span> {equipment.garantia}
            </span>
          </div>

          {/* Categoría y tiempo de entrega */}
          <div className="flex flex-col items-end">
            <span className="text-primary-500 font-medium">
              {equipment.categoria}
            </span>
            <span className="text-gray-400 text-xs">
              ⏱ {equipment.tiempoEntrega || 'Consultar'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
