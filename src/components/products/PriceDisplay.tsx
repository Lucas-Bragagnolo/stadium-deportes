
import { formatPrice } from '../../utils/helpers';
import type { Producto, Variante } from '../../types/producto';

interface PriceDisplayProps {
  product: Producto;
  selectedVariant?: Variante;
  className?: string;
}

export const PriceDisplay = ({ 
  product, 
  selectedVariant, 
  className = '' 
}: PriceDisplayProps) => {
  // Determinar el precio según la variante seleccionada o el producto base
  const currentPrice = selectedVariant?.precio || product.precio;
  const currentDiscountPrice = selectedVariant?.precioDeDescuento || product.precioDeDescuento;
  
  const finalPrice = currentDiscountPrice || currentPrice;
  const hasDiscount = currentDiscountPrice && currentDiscountPrice < currentPrice;
  const discountPercentage = hasDiscount 
    ? Math.round(((currentPrice - currentDiscountPrice) / currentPrice) * 100)
    : 0;

  // Calcular cuotas sin interés (común en Argentina)
  const installments = {
    3: Math.round(finalPrice / 3),
    6: Math.round(finalPrice / 6),
    12: Math.round(finalPrice / 12)
  };



  return (
    <div className={`space-y-4 ${className}`}>
      {/* Precio principal */}
      <div className="space-y-1.5">
        {hasDiscount && (
          <div className="flex items-center space-x-2">
            <span className="text-base text-secondary-500 line-through">
              {formatPrice(currentPrice)}
            </span>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
              {discountPercentage}% OFF
            </span>
          </div>
        )}
        
        <div className="flex items-baseline space-x-2">
          <span className="text-2xl md:text-3xl font-bold text-primary-600">
            {formatPrice(finalPrice)}
          </span>
          
          {product.variantes && product.variantes.length > 1 && !selectedVariant && (
            <span className="text-xs text-secondary-500">desde</span>
          )}
        </div>
      </div>

      {/* Opciones de cuotas */}
      <div className="space-y-2.5">

        
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2 py-1 bg-green-50 border border-green-200 rounded-lg text-green-800 font-medium text-xs whitespace-nowrap">
            3 cuotas sin interés de {formatPrice(installments[3])}
          </span>
        </div>

      </div>




    </div>
  );
};