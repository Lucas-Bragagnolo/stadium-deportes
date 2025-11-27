import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  X, 
  ArrowRight, 
  Package, 
  Trash2,
  Plus,
  Minus
} from 'lucide-react';

import { useCarrito } from '../../context/CarritoContext';
import { 
  formatearPrecio, 
  obtenerImagenPrincipal, 
  truncarTexto,
  formatearVariante 
} from '../../utils/formatters';

interface MiniCarritoProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement>;
}

export const MiniCarrito: React.FC<MiniCarritoProps> = ({ 
  isOpen, 
  onClose,
  triggerRef 
}) => {
  const { 
    items, 
    obtenerTotal, 
    obtenerCantidadItems,
    actualizarCantidad,
    eliminarDelCarrito
  } = useCarrito();

  const [isAnimating, setIsAnimating] = useState(false);
  const miniCarritoRef = useRef<HTMLDivElement>(null);

  // Cerrar al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        miniCarritoRef.current &&
        !miniCarritoRef.current.contains(event.target as Node) &&
        triggerRef?.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose, triggerRef]);

  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Control de animaciones
  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    } else {
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleActualizarCantidad = (productoId: string | number, varianteId: string | undefined, nuevaCantidad: number) => {
    actualizarCantidad(productoId, varianteId, nuevaCantidad);
  };

  const handleEliminarItem = (productoId: string | number, varianteId?: string) => {
    eliminarDelCarrito(productoId, varianteId);
  };

  const handleCheckout = () => {
    onClose();
    // Navegación se manejará con Link
  };

  if (!isAnimating && !isOpen) return null;

  const cantidadItems = obtenerCantidadItems();
  const total = obtenerTotal();

  // Mostrar solo los últimos 3 items agregados
  const itemsAMostrar = items.slice(-3).reverse();

  return (
    <>
      {/* Overlay */}
      <div
        className={`
          fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300
          ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
      />

      {/* Mini carrito */}
      <div
        ref={miniCarritoRef}
        className={`
          fixed top-16 right-4 w-96 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-2xl border border-gray-200 z-50
          transform transition-all duration-300 ease-out
          ${isOpen 
            ? 'translate-x-0 opacity-100 scale-100' 
            : 'translate-x-4 opacity-0 scale-95 pointer-events-none'
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">
              Carrito ({cantidadItems})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Cerrar carrito"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Contenido */}
        <div className="max-h-96 overflow-y-auto">
          {items.length === 0 ? (
            // Estado vacío
            <div className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 mb-4">Tu carrito está vacío</p>
              <Link
                to="/productos"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                Explorar productos
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            // Lista de productos
            <div className="p-4 space-y-4">
              {itemsAMostrar.map((item) => {
                const imagenPrincipal = obtenerImagenPrincipal(item.producto, item.variante);
                const nombreCompleto = truncarTexto(item.producto.nombre, 40);
                const precioActual = item.precioDeDescuento || item.precioUnitario;
                const subtotalItem = precioActual * item.cantidad;

                return (
                  <div key={`${item.productoId}-${item.varianteId || 'default'}`} className="flex gap-3">
                    {/* Imagen */}
                    <div className="flex-shrink-0">
                      <img
                        src={imagenPrincipal}
                        alt={item.producto.nombre}
                        className="w-16 h-16 object-cover rounded-lg bg-gray-100"
                      />
                    </div>

                    {/* Información */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">
                        {nombreCompleto}
                      </h4>
                      
                      {item.variante && (
                        <p className="text-xs text-gray-500 mb-1">
                          {formatearVariante(item.variante.opciones)}
                        </p>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {/* Controles de cantidad */}
                          <div className="flex items-center border border-gray-300 rounded">
                            <button
                              onClick={() => handleActualizarCantidad(item.productoId, item.varianteId, item.cantidad - 1)}
                              disabled={item.cantidad <= 1}
                              className="p-1 hover:bg-gray-50 disabled:opacity-50 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 py-1 text-sm font-medium min-w-[2rem] text-center">
                              {item.cantidad}
                            </span>
                            <button
                              onClick={() => handleActualizarCantidad(item.productoId, item.varianteId, item.cantidad + 1)}
                              className="p-1 hover:bg-gray-50 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Precio */}
                          <span className="text-sm font-semibold text-gray-900">
                            {formatearPrecio(subtotalItem)}
                          </span>
                        </div>

                        {/* Botón eliminar */}
                        <button
                          onClick={() => handleEliminarItem(item.productoId, item.varianteId)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                          aria-label="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Mostrar indicador si hay más items */}
              {items.length > 3 && (
                <div className="text-center py-2 border-t border-gray-100">
                  <p className="text-sm text-gray-500">
                    y {items.length - 3} producto{items.length - 3 !== 1 ? 's' : ''} más...
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer con total y acciones */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-200 space-y-3">
            {/* Total */}
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">Total:</span>
              <span className="text-xl font-bold text-primary-600">
                {formatearPrecio(total)}
              </span>
            </div>

            {/* Botones de acción */}
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/carrito"
                onClick={onClose}
                className="flex items-center justify-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Ver carrito
              </Link>
              <Link
                to="/checkout"
                onClick={handleCheckout}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Finalizar compra
              </Link>
            </div>

            {/* Información adicional */}
            <p className="text-xs text-gray-500 text-center">
              Envío gratis en compras superiores a $100.000
            </p>
          </div>
        )}
      </div>
    </>
  );
};

// Badge del carrito para usar en el header
interface BadgeCarritoProps {
  onClick: () => void;
  className?: string;
}

export const BadgeCarrito: React.FC<BadgeCarritoProps> = ({ onClick, className = '' }) => {
  const { obtenerCantidadItems } = useCarrito();
  const [isAnimating, setIsAnimating] = useState(false);
  const cantidadItems = obtenerCantidadItems();

  // Animación cuando cambia la cantidad
  useEffect(() => {
    if (cantidadItems > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cantidadItems]);

  return (
    <button
      onClick={onClick}
      className={`
        relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200
        ${className}
      `}
      aria-label={`Carrito con ${cantidadItems} productos`}
    >
      <ShoppingCart className="w-6 h-6" />
      
      {cantidadItems > 0 && (
        <span className={`
          absolute -top-1 -right-1 bg-primary-600 text-white text-xs font-bold 
          min-w-[1.25rem] h-5 flex items-center justify-center rounded-full
          transform transition-all duration-200
          ${isAnimating ? 'scale-125' : 'scale-100'}
        `}>
          {cantidadItems > 99 ? '99+' : cantidadItems}
        </span>
      )}
    </button>
  );
};