import { Star, Package2, MapPin, Award } from 'lucide-react';
import type { Producto } from '../../types/producto';

interface ProductDescriptionProps {
  product: Producto;
  rating?: number;
  reviewCount?: number;
  className?: string;
}

export const ProductDescription = ({ 
  product, 
  rating = 4.5, 
  reviewCount = 127, 
  className = '' 
}: ProductDescriptionProps) => {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <div key={i} className="relative">
            <Star size={16} className="text-gray-300" />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} size={16} className="text-gray-300" />
        );
      }
    }

    return stars;
  };

  return (
    <div className={`space-y-5 ${className}`}>
      {/* Rating y reseñas */}
      <div className="space-y-2.5">
        <h3 className="text-base font-semibold text-secondary-900">Valoraciones</h3>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            {renderStars(rating)}
          </div>
          <span className="text-sm text-secondary-600">
            {rating.toFixed(1)} ({reviewCount} reseñas)
          </span>
        </div>
      </div>

      {/* Marca */}
      {product.marca && (
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-secondary-900">Marca</h3>
          <button className="inline-flex items-center px-3 py-1.5 bg-primary-50 border border-primary-200 rounded-lg text-primary-700 hover:bg-primary-100 transition-colors duration-200 text-sm">
            <Package2 size={16} className="mr-2" />
            {product.marca.nombre}
          </button>
        </div>
      )}

      {/* SKU */}
      <div className="space-y-2">
        <h3 className="text-base font-semibold text-secondary-900">Código del producto</h3>
        <div className="inline-flex items-center px-3 py-1.5 bg-secondary-100 rounded-lg">
          <span className="text-sm font-mono text-secondary-700">
            SKU: {product.sku}
          </span>
        </div>
      </div>

      {/* Descripción */}
      <div className="space-y-2.5">
        <h3 className="text-base font-semibold text-secondary-900">Descripción</h3>
        <div className="prose prose-sm max-w-none">
          <p className="text-secondary-700 leading-relaxed text-sm">
            {product.descripcion || 'No hay descripción disponible para este producto.'}
          </p>
        </div>
      </div>

      {/* Deporte */}
      {product.deporte && (
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-secondary-900">Deporte</h3>
          <div className="inline-flex items-center px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg">
            <MapPin size={14} className="mr-2 text-blue-600" />
            <span className="text-blue-700 font-medium text-sm">{product.deporte}</span>
          </div>
        </div>
      )}

      {/* Categorías */}
      {product.categorias && product.categorias.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-secondary-900">Categorías</h3>
          <div className="flex flex-wrap gap-1.5">
            {product.categorias.map((categoria) => (
              <button
                key={categoria.id}
                className="inline-flex items-center px-2.5 py-1.5 rounded-full text-xs border border-secondary-300 text-secondary-700 hover:bg-secondary-100 hover:border-secondary-400 transition-colors duration-200"
              >
                {categoria.nombre}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Colecciones */}
      {product.colecciones && product.colecciones.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-base font-semibold text-secondary-900">Colecciones</h3>
          <div className="space-y-1.5">
            {product.colecciones.map((coleccion) => (
              <button
                key={coleccion.id}
                className="block w-full p-2.5 bg-primary-50 border border-primary-200 rounded-lg text-left hover:bg-primary-100 transition-colors duration-200"
              >
                <h4 className="font-medium text-primary-800 text-sm">{coleccion.nombre}</h4>
                {coleccion.descripcion && (
                  <p className="text-xs text-primary-600 mt-0.5">{coleccion.descripcion}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Garantía oficial */}
      <div className="space-y-2.5">
        <h3 className="text-base font-semibold text-secondary-900 flex items-center">
          <Award size={18} className="mr-2 text-green-600" />
          Garantía oficial
        </h3>
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
          <ul className="space-y-1.5 text-xs text-green-700">
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
              12 meses de garantía oficial del fabricante
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
              30 días para cambios y devoluciones sin costo
            </li>
            <li className="flex items-start">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
              Atención post-venta especializada en deportes
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};