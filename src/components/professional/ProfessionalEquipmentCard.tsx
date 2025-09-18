import type { ProfessionalEquipment } from '../../data/professionalEquipment';
import { formatPrice } from '../../utils/helpers';
import { Button } from '../ui/Button';

interface ProfessionalEquipmentCardProps {
  equipment: ProfessionalEquipment;
  onQuoteRequest: (productId: string) => void;
  onClick?: () => void;
}

export const ProfessionalEquipmentCard = ({ 
  equipment, 
  onQuoteRequest,
  onClick 
}: ProfessionalEquipmentCardProps) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'jirafas': return 'bg-blue-100 text-blue-800';
      case 'tableros-marcadores': return 'bg-green-100 text-green-800';
      case 'pisos-deportivos': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'jirafas': return 'Jirafa Profesional';
      case 'tableros-marcadores': return 'Tablero Marcador';
      case 'pisos-deportivos': return 'Piso Deportivo';
      default: return 'Equipamiento';
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer"
      onClick={onClick}
    >
      {/* Imagen */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={equipment.images[0]}
          alt={`Imagen de equipamiento profesional ${equipment.name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badge de categoría */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(equipment.category)}`}>
            {getCategoryName(equipment.category)}
          </span>
        </div>

        {/* Badge de financiación */}
        {equipment.financing && (
          <div className="absolute top-4 right-4">
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Financiación
            </span>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="p-6">
        {/* Título y precio */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-secondary-900 mb-2">
            {equipment.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-600">
              {equipment.price.max 
                ? `${formatPrice(equipment.price.min)} - ${formatPrice(equipment.price.max)}`
                : `Desde ${formatPrice(equipment.price.min)}`
              }
            </span>
            
          </div>
        </div>

        {/* Descripción */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {equipment.description}
        </p>

        {/* Especificaciones destacadas */}
        <div className="mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Mostrar 2 especificaciones en móvil, 4 en pantallas más grandes */}
            {equipment.specifications.slice(0, 2).map((spec, index) => (
              <div key={index} className="text-sm">
                <span className="font-medium text-gray-700">{spec.label}:</span>
                <span className="text-gray-600 ml-1">{spec.value}</span>
              </div>
            ))}
            {/* Especificaciones adicionales solo en pantallas medianas y grandes */}
            <div className="hidden md:contents">
              {equipment.specifications.slice(2, 4).map((spec, index) => (
                <div key={index + 2} className="text-sm">
                  <span className="font-medium text-gray-700">{spec.label}:</span>
                  <span className="text-gray-600 ml-1">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features destacados */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {/* Mostrar 1 característica en móvil, 3 en pantallas más grandes */}
            {equipment.features.slice(0, 1).map((feature, index) => (
              <span 
                key={index}
                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
              >
                {feature}
              </span>
            ))}
            {/* Características adicionales solo en pantallas medianas y grandes */}
            <div className="hidden md:contents">
              {equipment.features.slice(1, 3).map((feature, index) => (
                <span 
                  key={index + 1}
                  className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{equipment.leadTime}</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Garantía {equipment.warranty}</span>
          </div>
          
          {equipment.installation && (
            <div className="flex items-center text-green-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span>Instalación incluida</span>
            </div>
          )}
          
          {equipment.financing && (
            <div className="flex items-center text-blue-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Financiación disponible</span>
            </div>
          )}
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={() => onQuoteRequest(equipment.id)}
            className="flex-1"
          >
            Solicitar Cotización
          </Button>
          <Button 
            variant="outline"
            className="flex-1"
            onClick={() => {
              // Scroll a especificaciones o abrir modal de detalles
              alert('Ver especificaciones completas (próximamente)');
            }}
          >
            Ver Detalles
          </Button>
        </div>
      </div>
    </div>
  );
};