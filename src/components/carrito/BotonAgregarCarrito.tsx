import React, { useState } from 'react';
import { ShoppingCart, Plus, Check, AlertCircle } from 'lucide-react';
import { useCarrito } from '../../context/CarritoContext';
import type { Producto, Variante } from '../../types/producto';
import { formatearVariante, obtenerStockDisponible } from '../../utils/formatters';

interface BotonAgregarCarritoProps {
  producto: Producto;
  variante?: Variante;
  cantidad?: number;
  mostrarTexto?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  onProductAdded?: () => void;
}

interface ModalSeleccionVarianteProps {
  producto: Producto;
  isOpen: boolean;
  onClose: () => void;
  onSelectVariante: (variante: Variante) => void;
}

// Modal para seleccionar variante cuando el producto tiene múltiples opciones
const ModalSeleccionVariante: React.FC<ModalSeleccionVarianteProps> = ({
  producto,
  isOpen,
  onClose,
  onSelectVariante
}) => {
  const [varianteSeleccionada, setVarianteSeleccionada] = useState<Variante | null>(null);

  if (!isOpen) return null;

  const handleSeleccionar = () => {
    if (varianteSeleccionada) {
      onSelectVariante(varianteSeleccionada);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Selecciona una variante
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Plus className="w-5 h-5 rotate-45" />
            </button>
          </div>

          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-2">{producto.nombre}</h4>
            {producto.imagenes.length > 0 && (
              <img
                src={producto.imagenes[0].url}
                alt={producto.nombre}
                className="w-20 h-20 object-cover rounded-lg"
              />
            )}
          </div>

          <div className="space-y-3">
            <p className="text-sm text-gray-600 mb-3">
              Este producto tiene diferentes variantes. Selecciona la que prefieras:
            </p>
            
            {producto.variantes?.map((variante) => (
              <label
                key={variante.id}
                className={`
                  flex items-start p-3 border rounded-lg cursor-pointer transition-all
                  ${varianteSeleccionada?.id === variante.id 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                  }
                  ${variante.stock <= 0 ? 'opacity-50 cursor-not-allowed' : ''}
                `}
              >
                <input
                  type="radio"
                  name="variante"
                  value={variante.id}
                  checked={varianteSeleccionada?.id === variante.id}
                  onChange={() => setVarianteSeleccionada(variante)}
                  disabled={variante.stock <= 0}
                  className="mt-1 text-primary-600 focus:ring-primary-500"
                />
                
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">
                      {formatearVariante(variante.opciones)}
                    </span>
                    {variante.precio && (
                      <span className="font-semibold text-gray-900">
                        ${variante.precio.toLocaleString()}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 mt-1 text-sm">
                    <span className="text-gray-600">
                      SKU: {variante.sku}
                    </span>
                    <span className={`
                      ${variante.stock > 0 ? 'text-green-600' : 'text-red-600'}
                    `}>
                      {variante.stock > 0 ? `Stock: ${variante.stock}` : 'Sin stock'}
                    </span>
                  </div>

                  {variante.imagenes && variante.imagenes.length > 0 && (
                    <div className="flex gap-2 mt-2">
                      {variante.imagenes.slice(0, 3).map((imagen, index) => (
                        <img
                          key={index}
                          src={imagen.url}
                          alt={imagen.textoAlternativo}
                          className="w-12 h-12 object-cover rounded border"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </label>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSeleccionar}
              disabled={!varianteSeleccionada || varianteSeleccionada.stock <= 0}
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const BotonAgregarCarrito: React.FC<BotonAgregarCarritoProps> = ({
  producto,
  variante,
  cantidad = 1,
  mostrarTexto = true,
  className = '',
  size = 'md',
  variant = 'primary',
  disabled = false,
  onProductAdded
}) => {
  const { agregarAlCarrito, existeEnCarrito, obtenerItemCarrito } = useCarrito();
  const [isAdding, setIsAdding] = useState(false);
  const [showVariantModal, setShowVariantModal] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Determinar si el producto necesita selección de variante
  const necesitaSeleccionVariante = !variante && producto.variantes && producto.variantes.length > 1;
  
  // Verificar stock disponible
  const stockDisponible = obtenerStockDisponible(producto, variante);
  const sinStock = stockDisponible <= 0;
  
  // Verificar si ya está en el carrito
  const yaEstaEnCarrito = existeEnCarrito(producto.id, variante?.id);
  const itemEnCarrito = obtenerItemCarrito(producto.id, variante?.id);

  // Obtener estilos según el tamaño
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2 text-sm';
      case 'lg':
        return 'px-6 py-4 text-lg';
      default:
        return 'px-4 py-3 text-base';
    }
  };

  // Obtener estilos según la variante
  const getVariantClasses = () => {
    if (disabled || sinStock) {
      return 'bg-gray-300 text-gray-500 cursor-not-allowed';
    }

    if (justAdded) {
      return 'bg-green-600 text-white hover:bg-green-700';
    }

    switch (variant) {
      case 'secondary':
        return 'bg-secondary-600 text-white hover:bg-secondary-700 focus:ring-secondary-200';
      case 'outline':
        return 'bg-transparent text-primary-600 border border-primary-600 hover:bg-primary-50 focus:ring-primary-200';
      default:
        return 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-200';
    }
  };

  const handleClick = async () => {
    if (disabled || sinStock || isAdding) return;

    // Si necesita selección de variante, abrir modal
    if (necesitaSeleccionVariante) {
      setShowVariantModal(true);
      return;
    }

    await agregarProducto(variante);
  };

  const agregarProducto = async (varianteSeleccionada?: Variante) => {
    setIsAdding(true);

    try {
      // Simular delay para UX
      await new Promise(resolve => setTimeout(resolve, 300));
      
      agregarAlCarrito(producto, varianteSeleccionada, cantidad);
      
      // Mostrar estado de éxito
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);

      // Callback opcional
      if (onProductAdded) {
        onProductAdded();
      }

    } catch (error) {
      console.error('Error al agregar producto:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const getTextoBoton = () => {
    if (sinStock) return 'Sin stock';
    if (isAdding) return 'Agregando...';
    if (justAdded) return 'Agregado';
    if (yaEstaEnCarrito && itemEnCarrito) {
      return `En carrito (${itemEnCarrito.cantidad})`;
    }
    return necesitaSeleccionVariante ? 'Seleccionar' : 'Agregar';
  };

  const getIcono = () => {
    if (sinStock) return <AlertCircle className="w-5 h-5" />;
    if (isAdding) return <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />;
    if (justAdded) return <Check className="w-5 h-5" />;
    return <ShoppingCart className="w-5 h-5" />;
  };

  return (
    <>
      <button
        onClick={handleClick}
        disabled={disabled || sinStock || isAdding}
        className={`
          inline-flex items-center justify-center gap-2 font-medium rounded-lg
          transition-all duration-200 focus:outline-none focus:ring-4
          ${getSizeClasses()}
          ${getVariantClasses()}
          ${className}
        `}
        aria-label={`${getTextoBoton()} ${producto.nombre}`}
      >
        {getIcono()}
        {mostrarTexto && (
          <span className="whitespace-nowrap">
            {getTextoBoton()}
          </span>
        )}
      </button>

      {/* Modal de selección de variante */}
      <ModalSeleccionVariante
        producto={producto}
        isOpen={showVariantModal}
        onClose={() => setShowVariantModal(false)}
        onSelectVariante={agregarProducto}
      />
    </>
  );
};