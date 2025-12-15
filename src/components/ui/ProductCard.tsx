import { useNavigate } from 'react-router-dom';
import type { Producto } from '../../types/producto';
import type { ProductoAplanado } from '../../utils/productVariants';
import { formatPrice } from '../../utils/helpers';
import { calcularPriceInfoAplanado, type PriceInfo } from '../../utils/pricing';

interface ProductCardProps {
  product: Producto | ProductoAplanado;
  className?: string;
  /** Layout del card: 'grid' para cards verticales (desktop), 'list' para cards horizontales (mobile) */
  layout?: 'grid' | 'list';
}

// Type guard para verificar si es un ProductoAplanado
function isProductoAplanado(product: Producto | ProductoAplanado): product is ProductoAplanado {
  return 'productoId' in product;
}

/**
 * Calcula la información de precios de forma robusta
 * Compara el precio de la variante con el precio base del producto padre
 */
function calcularInfoPrecio(product: Producto | ProductoAplanado): PriceInfo | null {
  if (!product.precio || product.precio <= 0) {
    return null;
  }

  // Si es un producto aplanado, usar la función específica
  if (isProductoAplanado(product)) {
    return calcularPriceInfoAplanado(product, product.precioBaseProductoPadre);
  }

  // Para productos normales, calcular manualmente
  const precioOriginal = product.precio;
  const precioFinal = product.precioDeDescuento && product.precioDeDescuento < precioOriginal
    ? product.precioDeDescuento
    : precioOriginal;
  
  const tieneDescuento = precioFinal < precioOriginal;
  const ahorro = tieneDescuento ? precioOriginal - precioFinal : 0;
  const porcentajeDescuento = tieneDescuento && precioOriginal > 0
    ? Math.round((ahorro / precioOriginal) * 100)
    : 0;

  return {
    precioOriginal,
    precioFinal,
    tieneDescuento,
    porcentajeDescuento,
    ahorro,
    moneda: 'ARS',
  };
}

export const ProductCard = ({ product, className = '', layout = 'grid' }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleProductClick = () => {
    if (isProductoAplanado(product)) {
      // Si es un producto aplanado, navegar al producto padre con la variante pre-seleccionada
      const url = product.varianteId 
        ? `/producto/${product.productoId}?variante=${product.varianteId}`
        : `/producto/${product.productoId}`;
      navigate(url);
    } else {
      // Si es un producto normal, navegar normalmente
      navigate(`/producto/${product.id}`);
    }
  };

  // Calcular información de precios usando la función robusta
  const priceInfo = calcularInfoPrecio(product);

  // Verificar si hay stock disponible
  const hasStock = product.variantes?.some(variante => 
    variante.stock > 0
  ) || product.stock > 0;

  // Layout horizontal estilo lista (para mobile)
  if (layout === 'list') {
    return (
      <div
        onClick={handleProductClick}
        className={`bg-white transition-all duration-200 overflow-hidden active:bg-gray-50 cursor-pointer group ${className}`}
      >
        <div className="flex p-3">
          {/* Imagen del producto - lado izquierdo */}
          <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">
            <img
              src={product.imagenes?.[0]?.url || '/placeholder-image.jpg'}
              alt={product.imagenes?.[0]?.textoAlternativo || product.nombre}
              className="w-full h-full object-contain"
            />
            
            {/* Badge de descuento */}
            {priceInfo?.tieneDescuento && priceInfo.porcentajeDescuento > 0 && (
              <div className="absolute top-1 left-1 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                {priceInfo.porcentajeDescuento}% OFF
              </div>
            )}

            {/* Badge de estado */}
            {product.estaActivo && !hasStock && (
              <div className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                Sin stock
              </div>
            )}
          </div>

          {/* Información del producto - lado derecho */}
          <div className="flex-1 pl-3 flex flex-col min-w-0">
            {/* Badge destacado */}
            {product.destacado && (
              <div className="mb-1">
                <span className="bg-orange-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  MÁS VENDIDO
                </span>
              </div>
            )}

            {/* Nombre del producto */}
            <h3 className="text-[13px] font-normal text-gray-700 line-clamp-2 leading-snug">
              {product.nombre}
            </h3>

            {/* Rating simulado */}
            {product.destacado && (
              <div className="flex items-center gap-1 mt-1 text-[11px] text-gray-500">
                <span className="text-blue-500">★ 4.{Math.floor(Math.random() * 3) + 7}</span>
                <span>|</span>
                <span>+{Math.floor(Math.random() * 900) + 100} vendidos</span>
              </div>
            )}

            {/* Precio */}
            <div className="mt-auto pt-2">
              {priceInfo ? (
                <div className="flex flex-col">
                  {priceInfo.tieneDescuento && (
                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(priceInfo.precioOriginal, priceInfo.moneda)}
                    </span>
                  )}
                  <span className="text-xl font-normal text-gray-900">
                    {formatPrice(priceInfo.precioFinal, priceInfo.moneda)}
                  </span>
                  {/* Cuotas */}
                  {priceInfo.precioFinal > 15000 && (
                    <span className="text-[11px] text-gray-500 mt-0.5">
                      en 12x {formatPrice(Math.round(priceInfo.precioFinal / 12), priceInfo.moneda)}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-xl font-normal text-gray-400">
                  Consultar
                </span>
              )}
            </div>

            {/* Envío gratis */}
            {priceInfo && priceInfo.precioFinal >= 25000 && (
              <span className="text-[11px] text-green-600 font-medium mt-1">
                Envío gratis
              </span>
            )}

            {/* Marca */}
            {product.marca?.nombre && (
              <span className="text-[10px] text-gray-400 mt-1">
                por {product.marca.nombre}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Layout vertical estilo grid (para desktop - comportamiento original)
  return (
    <div
      onClick={handleProductClick}
      className={`bg-transparent p-3 rounded-xl border border-transparent hover:border-gray-300 transition-all duration-200 ease-out cursor-pointer group h-full flex flex-col ${className}`}
    >
      {/* Imagen del producto */}
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-50">
        <img
          src={product.imagenes?.[0]?.url || '/placeholder-image.jpg'}
          alt={product.imagenes?.[0]?.textoAlternativo || product.nombre}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Múltiples imágenes indicator */}
        {product.imagenes && product.imagenes.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full">
            +{product.imagenes.length - 1}
          </div>
        )}
        
        {/* Badge de estado del producto */}
        {product.estaActivo && !hasStock && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
            Sin stock
          </div>
        )}
        
        {!product.estaActivo && (
          <div className="absolute top-3 right-3 bg-yellow-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg">
            Inactivo
          </div>
        )}
      </div>

      {/* Información del producto */}
      <div className="pt-4 flex flex-col flex-1">
        <h3 className="text-sm font-medium text-secondary-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors leading-relaxed">
          {product.nombre}
        </h3>

        {/* Descripción corta si existe */}
        {product.descripcion && (
          <p className="text-xs text-gray-500 mb-2 line-clamp-1">
            {product.descripcion.length > 50 ? product.descripcion.substring(0, 50) + '...' : product.descripcion}
          </p>
        )}

        {/* Precio */}
        <div className="mb-3">
          {priceInfo ? (
            <div className="flex flex-col gap-1">
              {priceInfo.tieneDescuento && (
                <p className="text-sm text-gray-500 line-through">
                  {formatPrice(priceInfo.precioOriginal, priceInfo.moneda)}
                </p>
              )}
              <p className="text-xl font-bold text-primary-600">
                {formatPrice(priceInfo.precioFinal, priceInfo.moneda)}
                {product.variantes && product.variantes.length > 1 && (
                  <span className="text-sm text-gray-500 font-normal ml-1">
                    desde
                  </span>
                )}
              </p>
              {priceInfo.tieneDescuento && priceInfo.porcentajeDescuento > 0 && (
                <p className="text-xs text-green-600 font-medium">
                  {priceInfo.porcentajeDescuento}% OFF
                </p>
              )}
            </div>
          ) : (
            <p className="text-xl font-bold text-gray-400">
              Consultar precio
            </p>
          )}
        </div>

        {/* Información adicional - empujada hacia abajo */}
        <div className="flex items-center justify-between text-xs text-gray-600 mt-auto">
          <div className="flex items-center gap-2">
            {/* Número de variantes */}
            {product.variantes && product.variantes.length > 1 && (
              <span>{product.variantes.length} opciones</span>
            )}
            
            {/* Stock total */}
            {hasStock ? (
              <span className="text-green-600">En stock</span>
            ) : (
              <span className="text-red-500">Sin stock</span>
            )}
          </div>

          {/* Categoría principal y marca */}
          <div className="flex flex-col items-end">
            {product.categorias?.[0]?.nombre && (
              <span className="text-primary-500 font-medium">
                {product.categorias[0].nombre}
              </span>
            )}
            {product.marca?.nombre && (
              <span className="text-gray-400 text-xs">
                {product.marca.nombre}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};