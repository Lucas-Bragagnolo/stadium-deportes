import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import type { Novedad } from '../../types/novedades';
import { NOVEDAD_TIPO_CONFIG } from '../../types/novedades';

interface NovedadCardProps {
  novedad: Novedad;
  variant?: 'default' | 'featured' | 'compact';
}

export const NovedadCard = ({ novedad, variant = 'default' }: NovedadCardProps) => {
  const config = NOVEDAD_TIPO_CONFIG[novedad.tipo];
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  // Card destacado grande
  if (variant === 'featured') {
    return (
      <Link 
        to={`/novedades/${novedad.slug}`}
        className="group relative block overflow-hidden rounded-2xl bg-secondary-900 aspect-[16/10] md:aspect-[21/9]"
      >
        {/* Imagen de fondo */}
        <div className="absolute inset-0">
          <img 
            src={novedad.imagen} 
            alt={novedad.titulo}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=80';
            }}
          />
          {/* Overlay gradiente */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        </div>
        
        {/* Contenido */}
        <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
          {/* Badge tipo */}
          <div className="flex items-center gap-3 mb-4">
            <span className={`${config.bgColor} ${config.color} px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1.5`}>
              <span>{config.icon}</span>
              {config.label}
            </span>
            {novedad.destacado && (
              <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                ⭐ Destacado
              </span>
            )}
          </div>
          
          {/* Título */}
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 group-hover:text-primary-300 transition-colors line-clamp-2">
            {novedad.titulo}
          </h2>
          
          {/* Subtítulo */}
          {novedad.subtitulo && (
            <p className="text-lg text-gray-300 mb-4 line-clamp-1">
              {novedad.subtitulo}
            </p>
          )}
          
          {/* Meta información */}
          <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar size={16} />
              {formatDate(novedad.fecha)}
            </span>
            {novedad.ubicacion && (
              <span className="flex items-center gap-1.5">
                <MapPin size={16} />
                {novedad.ubicacion}
              </span>
            )}
          </div>
          
          {/* Botón "Ver más" */}
          <div className="mt-6 flex items-center gap-2 text-primary-400 font-semibold group-hover:text-primary-300 transition-colors">
            <span>Ver más</span>
            <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </Link>
    );
  }

  // Card compacto horizontal
  if (variant === 'compact') {
    return (
      <Link 
        to={`/novedades/${novedad.slug}`}
        className="group flex gap-4 bg-white rounded-xl p-4 hover:shadow-lg transition-all duration-300 border border-gray-100"
      >
        {/* Imagen */}
        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <img 
            src={novedad.imagen} 
            alt={novedad.titulo}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80';
            }}
          />
        </div>
        
        {/* Contenido */}
        <div className="flex-1 min-w-0">
          <span className={`${config.bgColor} ${config.color} px-2 py-0.5 rounded-full text-xs font-semibold inline-flex items-center gap-1`}>
            <span>{config.icon}</span>
            {config.label}
          </span>
          <h3 className="font-semibold text-secondary-800 mt-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {novedad.titulo}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {formatDate(novedad.fecha)}
          </p>
        </div>
      </Link>
    );
  }

  // Card por defecto (grid)
  return (
    <Link 
      to={`/novedades/${novedad.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
    >
      {/* Imagen */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={novedad.imagen} 
          alt={novedad.titulo}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80';
          }}
        />
        {/* Overlay en hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Badge tipo */}
        <div className="absolute top-4 left-4">
          <span className={`${config.bgColor} ${config.color} px-3 py-1 rounded-full text-sm font-semibold inline-flex items-center gap-1.5 backdrop-blur-sm`}>
            <span>{config.icon}</span>
            {config.label}
          </span>
        </div>
        
        {/* Badge destacado */}
        {novedad.destacado && (
          <div className="absolute top-4 right-4">
            <span className="bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              ⭐
            </span>
          </div>
        )}
      </div>
      
      {/* Contenido */}
      <div className="p-5">
        {/* Fecha */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {formatDate(novedad.fecha)}
          </span>
          {novedad.ubicacion && (
            <span className="flex items-center gap-1 truncate">
              <MapPin size={14} />
              {novedad.ubicacion}
            </span>
          )}
        </div>
        
        {/* Título */}
        <h3 className="font-bold text-lg text-secondary-800 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {novedad.titulo}
        </h3>
        
        {/* Descripción */}
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
          {novedad.descripcion}
        </p>
        
        {/* Etiquetas */}
        <div className="flex flex-wrap gap-2">
          {novedad.etiquetas.slice(0, 3).map((etiqueta) => (
            <span 
              key={etiqueta}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
            >
              #{etiqueta}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};
