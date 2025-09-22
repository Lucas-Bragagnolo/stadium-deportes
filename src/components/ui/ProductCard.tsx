import { useNavigate } from 'react-router-dom';
import type { MLProduct } from '../../types';
import { formatPrice } from '../../utils/helpers';

interface ProductCardProps {
  product: MLProduct;
  className?: string;
}

export const ProductCard = ({ product, className = '' }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleProductClick = (productId: string) => {
    navigate(`/producto/${productId}`);
  };

  const hasDiscount = product.original_price && product.original_price > product.price;
  const discountPercentage = hasDiscount 
    ? Math.round((1 - product.price / product.original_price!) * 100)
    : 0;

  return (
    <div
      onClick={() => handleProductClick(product.id)}
      className={`bg-white transition-all duration-300 overflow-hidden hover:border-primary-200 hover:shadow-xl cursor-pointer group ${className}`}
    >
      {/* Imagen del producto */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {hasDiscount && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
            -{discountPercentage}%
          </div>
        )}
        {product.shipping?.free_shipping && (
          <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg">
            Envío gratis
          </div>
        )}
      </div>

      {/* Información del producto */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-secondary-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors leading-relaxed">
          {product.title}
        </h3>

        {/* Precio con descuento */}
        <div className="mb-3">
          {hasDiscount && (
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm text-gray-500 line-through">
                {formatPrice(product.original_price!, product.currency_id)}
              </p>
              <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded">
                -{discountPercentage}% OFF
              </span>
            </div>
          )}
          <p className="text-xl font-bold text-primary-600">
            {formatPrice(product.price, product.currency_id)}
          </p>
        </div>

        {/* Información adicional */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span>{product.sold_quantity} vendidos</span>
          {product.reviews && (
            <div className="flex items-center gap-1">
              <span className="text-yellow-400">★</span>
              <span>{product.reviews.rating_average}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};