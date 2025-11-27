import React, { useState } from 'react';
import { Minus, Plus, Trash2, AlertTriangle } from 'lucide-react';
import { useCarrito } from '../../context/CarritoContext';
import type { ItemCarrito } from '../../context/CarritoContext';
import { 
  formatearPrecio, 
  formatearVariante, 
  obtenerImagenPrincipal, 
  generarSKUCompleto,
  esUltimasUnidades,
  truncarTexto 
} from '../../utils/formatters';

interface ItemCarritoProps {
  item: ItemCarrito;
  className?: string;
}

export const ItemCarritoComponent: React.FC<ItemCarritoProps> = ({ item, className = '' }) => {
  const { actualizarCantidad, eliminarDelCarrito } = useCarrito();
  const [isUpdating, setIsUpdating] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const stockDisponible = item.variante?.stock || item.producto.stock;
  const sinStock = stockDisponible <= 0;
  const ultimasUnidades = esUltimasUnidades(stockDisponible);
  const imagenPrincipal = obtenerImagenPrincipal(item.producto, item.variante);
  const skuCompleto = generarSKUCompleto(item.producto, item.variante);
  const nombreCompleto = truncarTexto(item.producto.nombre, 60);
  
  // Calcular precios
  const precioActual = item.precioDeDescuento || item.precioUnitario;
  const hayDescuento = item.precioDeDescuento && item.precioUnitario > item.precioDeDescuento;
  const subtotalItem = precioActual * item.cantidad;

  const handleCantidadChange = async (nuevaCantidad: number) => {
    if (nuevaCantidad < 0 || nuevaCantidad > 99) return;
    
    setIsUpdating(true);
    
    // Simular delay para UX
    setTimeout(() => {
      actualizarCantidad(item.productoId, item.varianteId, nuevaCantidad);
      setIsUpdating(false);
    }, 300);
  };

  const handleEliminar = () => {
    if (showConfirmDelete) {
      eliminarDelCarrito(item.productoId, item.varianteId);
      setShowConfirmDelete(false);
    } else {
      setShowConfirmDelete(true);
      // Auto-cancelar confirmación después de 3 segundos
      setTimeout(() => setShowConfirmDelete(false), 3000);
    }
  };

  return (
    <div className={`
      bg-white border border-gray-200 rounded-lg p-4 md:p-6 transition-all duration-200
      ${sinStock ? 'opacity-60 bg-gray-50' : ''}
      ${isUpdating ? 'opacity-75' : ''}
      ${className}
    `}>
      <div className="flex flex-col md:flex-row gap-4">
        {/* Imagen del producto */}
        <div className="flex-shrink-0">
          <div className="relative w-24 h-24 md:w-32 md:h-32 bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={imagenPrincipal}
              alt={item.producto.nombre}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {ultimasUnidades && !sinStock && (
              <div className="absolute top-2 left-2">
                <span className="inline-flex items-center px-2 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Últimas {stockDisponible}
                </span>
              </div>
            )}
            {sinStock && (
              <div className="absolute inset-0 bg-red-600 bg-opacity-75 flex items-center justify-center">
                <span className="text-white text-xs font-semibold text-center px-2">
                  Sin Stock
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Información del producto */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:justify-between gap-4">
            <div className="flex-1">
              {/* Nombre y SKU */}
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {nombreCompleto}
              </h3>
              <p className="text-sm text-gray-500 mb-2">
                SKU: {skuCompleto}
              </p>

              {/* Variante (si aplica) */}
              {item.variante && (
                <p className="text-sm text-gray-600 mb-2">
                  {formatearVariante(item.variante.opciones)}
                </p>
              )}

              {/* Marca */}
              {item.producto.marca && (
                <p className="text-sm text-gray-500 mb-3">
                  Marca: {item.producto.marca.nombre}
                </p>
              )}

              {/* Controles de cantidad */}
              <div className="flex items-center gap-3 mb-3 md:mb-0">
                <span className="text-sm text-gray-600">Cantidad:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleCantidadChange(item.cantidad - 1)}
                    disabled={isUpdating || sinStock || item.cantidad <= 1}
                    className="p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  
                  <input
                    type="number"
                    value={item.cantidad}
                    onChange={(e) => {
                      const valor = parseInt(e.target.value);
                      if (!isNaN(valor)) {
                        handleCantidadChange(valor);
                      }
                    }}
                    disabled={isUpdating || sinStock}
                    min="1"
                    max={stockDisponible}
                    className="w-16 px-2 py-2 text-center border-0 focus:ring-0 focus:outline-none disabled:opacity-50"
                  />
                  
                  <button
                    onClick={() => handleCantidadChange(item.cantidad + 1)}
                    disabled={isUpdating || sinStock || item.cantidad >= stockDisponible}
                    className="p-2 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                {stockDisponible > 0 && (
                  <span className="text-xs text-gray-500">
                    (Máx: {stockDisponible})
                  </span>
                )}
              </div>
            </div>

            {/* Precios y acciones */}
            <div className="flex flex-col items-end justify-between">
              {/* Precios */}
              <div className="text-right mb-4">
                <div className="flex flex-col items-end gap-1">
                  {/* Precio unitario */}
                  <div className="flex items-center gap-2">
                    {hayDescuento && (
                      <span className="text-sm text-gray-400 line-through">
                        {formatearPrecio(item.precioUnitario)}
                      </span>
                    )}
                    <span className="text-lg font-semibold text-gray-900">
                      {formatearPrecio(precioActual)}
                    </span>
                  </div>
                  
                  {/* Subtotal */}
                  <div className="text-sm text-gray-600">
                    Subtotal: <span className="font-semibold">{formatearPrecio(subtotalItem)}</span>
                  </div>
                </div>
              </div>

              {/* Botón eliminar */}
              <button
                onClick={handleEliminar}
                disabled={isUpdating}
                className={`
                  flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200
                  ${showConfirmDelete 
                    ? 'bg-red-600 text-white hover:bg-red-700' 
                    : 'text-red-600 bg-red-50 hover:bg-red-100'
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
                aria-label={showConfirmDelete ? 'Confirmar eliminación' : 'Eliminar producto'}
              >
                <Trash2 className="w-4 h-4" />
                <span>
                  {showConfirmDelete ? 'Confirmar' : 'Eliminar'}
                </span>
              </button>
              
              {showConfirmDelete && (
                <p className="text-xs text-gray-500 mt-1 text-right">
                  Click nuevamente para confirmar
                </p>
              )}
            </div>
          </div>

          {/* Mensaje de sin stock */}
          {sinStock && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-800 font-medium">
                  Producto sin stock disponible
                </span>
              </div>
              <p className="text-xs text-red-600 mt-1">
                Te recomendamos eliminarlo del carrito o buscar una alternativa similar.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};