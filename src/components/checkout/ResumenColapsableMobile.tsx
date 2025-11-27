import React, { useState } from 'react';
import { ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { useCarrito } from '../../hooks/useCarrito';

interface ResumenColapsableMobileProps {
  envioSeleccionado?: {
    precio: number;
  };
}

export const ResumenColapsableMobile: React.FC<ResumenColapsableMobileProps> = ({
  envioSeleccionado
}) => {
  const [expandido, setExpandido] = useState(false);
  const { items, obtenerSubtotal } = useCarrito();

  const subtotal = obtenerSubtotal();
  const costoEnvio = envioSeleccionado?.precio || 0;
  const total = subtotal + costoEnvio;

  return (
    <>
      {/* Header colapsable - Siempre visible */}
      <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <button
          onClick={() => setExpandido(!expandido)}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center space-x-3">
            <div className="bg-primary-100 p-2 rounded-lg">
              <ShoppingBag className="h-5 w-5 text-primary-600" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-gray-900">
                {items.length} {items.length === 1 ? 'producto' : 'productos'}
              </div>
              <div className="text-xs text-gray-500">
                Subtotal: ${subtotal.toLocaleString()}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <div className="text-xs text-gray-500">Total</div>
              <div className="text-lg font-bold text-primary-600">
                ${total.toLocaleString()}
              </div>
            </div>
            {expandido ? (
              <ChevronUp className="h-5 w-5 text-gray-400" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-400" />
            )}
          </div>
        </button>

        {/* Detalle expandido */}
        {expandido && (
          <div className="border-t border-gray-200 bg-gray-50 max-h-96 overflow-y-auto">
            {/* Items del carrito */}
            <div className="p-4 space-y-3">
              {items.map((item) => (
                <div
                  key={`${item.productoId}-${item.varianteId || 'default'}`}
                  className="flex items-start space-x-3 bg-white rounded-lg p-3 shadow-sm"
                >
                  {/* Imagen */}
                  <div className="flex-shrink-0">
                    {(item.variante?.imagenes?.[0]?.url || item.producto.imagenes?.[0]?.url) ? (
                      <img
                        src={item.variante?.imagenes?.[0]?.url || item.producto.imagenes[0].url}
                        alt={item.producto.nombre}
                        className="w-14 h-14 object-cover rounded-md border border-gray-200"
                      />
                    ) : (
                      <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-md flex items-center justify-center">
                        <span className="text-xl">🏀</span>
                      </div>
                    )}
                  </div>

                  {/* Info del producto */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 line-clamp-1">
                      {item.producto.nombre}
                    </h4>
                    {item.variante && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.variante.opciones.map(op => op.valor).join(', ')}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-gray-500">
                        Cant: {item.cantidad}
                      </span>
                      <span className="text-sm font-semibold text-gray-900">
                        ${((item.variante?.precioDeDescuento ?? item.variante?.precio ?? item.precioUnitario) * item.cantidad).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Totales */}
            <div className="border-t border-gray-200 bg-white p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Envío</span>
                <span className="font-medium">
                  {costoEnvio === 0 ? 'GRATIS' : `$${costoEnvio.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="text-base font-semibold text-gray-900">Total</span>
                <span className="text-xl font-bold text-primary-600">
                  ${total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
