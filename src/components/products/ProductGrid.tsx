import { Link } from 'react-router-dom';
import type { MLProduct } from '../../types';
import { formatPrice } from '../../utils/helpers';
import { Button } from '../ui/Button';

interface ProductGridProps {
  products: MLProduct[];
}

export const ProductGrid = ({ products }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🏀</div>
        <h3 className="text-xl font-semibold text-secondary-900 mb-2">
          No se encontraron productos
        </h3>
        <p className="text-secondary-600">
          Intenta ajustar los filtros o buscar con otros términos
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-primary-200 group"
        >
          {/* Imagen del producto */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {product.condition === 'new' && (
              <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Nuevo
              </span>
            )}
            {product.original_price && product.original_price > product.price && (
              <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {Math.round((1 - product.price / product.original_price) * 100)}% OFF
              </span>
            )}
          </div>

          {/* Información del producto */}
          <div className="p-4">
            <Link to={`/producto/${product.id}`}>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
                {product.title}
              </h3>
            </Link>

            {/* Precio */}
            <div className="mb-3">
              {product.original_price && product.original_price > product.price && (
                <p className="text-sm text-gray-500 line-through">
                  {formatPrice(product.original_price, product.currency_id)}
                </p>
              )}
              <p className="text-2xl font-bold text-primary-600">
                {formatPrice(product.price, product.currency_id)}
              </p>
            </div>

            {/* Información adicional */}
            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <span>{product.sold_quantity} vendidos</span>
              {product.shipping?.free_shipping && (
                <span className="text-green-600 font-medium">Envío gratis</span>
              )}
            </div>

            {/* Botón de acción */}
            <Link to={`/producto/${product.id}`}>
              <Button className="w-full" size="sm">
                Ver detalles
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};