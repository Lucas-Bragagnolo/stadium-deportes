import React, { useState } from 'react';
import { Tag, MapPin, Truck, Clock, Gift, X } from 'lucide-react';
import { useCarrito } from '../../context/CarritoContext';
import { 
  formatearPrecio, 
  validarCodigoPostal, 
  calcularEnvio 
} from '../../utils/formatters';

interface ResumenPedidoProps {
  className?: string;
  onCheckout?: () => void;
}

export const ResumenPedido: React.FC<ResumenPedidoProps> = ({ 
  className = '', 
  onCheckout 
}) => {
  const { 
    obtenerSubtotal, 
    obtenerDescuentoTotal, 
    obtenerDescuentoCupon, 
    obtenerTotal,
    cuponAplicado,
    aplicarCupon,
    removerCupon
  } = useCarrito();

  const [codigoCupon, setCodigoCupon] = useState('');
  const [isApplyingCupon, setIsApplyingCupon] = useState(false);
  const [codigoPostal, setCodigoPostal] = useState('');
  const [opcionesEnvio, setOpcionesEnvio] = useState<any[]>([]);
  const [envioSeleccionado, setEnvioSeleccionado] = useState<any>(null);
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);

  const subtotal = obtenerSubtotal();
  const descuentoProductos = obtenerDescuentoTotal();
  const descuentoCupon = obtenerDescuentoCupon();
  const costoEnvio = envioSeleccionado?.precio || 0;
  const total = obtenerTotal() + costoEnvio;

  const handleAplicarCupon = async () => {
    if (!codigoCupon.trim()) return;
    
    setIsApplyingCupon(true);
    
    // Simular delay de validación
    setTimeout(() => {
      const exito = aplicarCupon(codigoCupon.trim());
      if (exito) {
        setCodigoCupon('');
      }
      setIsApplyingCupon(false);
    }, 500);
  };

  const handleCalcularEnvio = async () => {
    if (!validarCodigoPostal(codigoPostal)) {
      return;
    }

    setIsCalculatingShipping(true);
    
    // Simular llamada a API
    setTimeout(() => {
      const opciones = calcularEnvio(codigoPostal, subtotal);
      if (opciones) {
        setOpcionesEnvio(opciones);
        setEnvioSeleccionado(opciones[0]); // Seleccionar la primera opción por defecto
      }
      setIsCalculatingShipping(false);
    }, 1000);
  };

  const handleCheckout = () => {
    if (onCheckout) {
      onCheckout();
    } else {
      // Navegación por defecto al checkout
      window.location.href = '/checkout';
    }
  };

  if (subtotal === 0) {
    return null;
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-6 sticky top-4 ${className}`}>
      <h3 className="text-xl font-bold text-gray-900 mb-6">
        Resumen del pedido
      </h3>

      {/* Subtotales */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal productos</span>
          <span>{formatearPrecio(subtotal)}</span>
        </div>

        {descuentoProductos > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Descuentos en productos</span>
            <span>-{formatearPrecio(descuentoProductos)}</span>
          </div>
        )}

        {descuentoCupon > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Descuento por cupón</span>
            <span>-{formatearPrecio(descuentoCupon)}</span>
          </div>
        )}

        {costoEnvio > 0 && (
          <div className="flex justify-between text-gray-600">
            <span>Envío</span>
            <span>{formatearPrecio(costoEnvio)}</span>
          </div>
        )}

        {envioSeleccionado && costoEnvio === 0 && (
          <div className="flex justify-between text-green-600">
            <span>Envío</span>
            <span>Gratis</span>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="border-t border-gray-200 pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-gray-900">Total</span>
          <span className="text-2xl font-bold text-primary-600">
            {formatearPrecio(total)}
          </span>
        </div>
      </div>

      {/* Código de descuento */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
          <Gift className="w-4 h-4" />
          Código de descuento
        </h4>
        
        {cuponAplicado ? (
          <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">
                {cuponAplicado.codigo}
              </span>
              <span className="text-xs text-green-600">
                - {cuponAplicado.descripcion}
              </span>
            </div>
            <button
              onClick={removerCupon}
              className="p-1 hover:bg-green-100 rounded transition-colors"
              aria-label="Remover cupón"
            >
              <X className="w-4 h-4 text-green-600" />
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={codigoCupon}
              onChange={(e) => setCodigoCupon(e.target.value.toUpperCase())}
              placeholder="Ingresa tu código"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              disabled={isApplyingCupon}
            />
            <button
              onClick={handleAplicarCupon}
              disabled={!codigoCupon.trim() || isApplyingCupon}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isApplyingCupon ? 'Aplicando...' : 'Aplicar'}
            </button>
          </div>
        )}
        
        {/* Cupones disponibles */}
        <div className="mt-3 space-y-1">
          <p className="text-xs text-gray-500">Cupones disponibles:</p>
          <div className="flex flex-wrap gap-1">
            {['PRIMERACOMPRA', 'DEPORTES20', 'ENVIOGRATIS'].map(codigo => (
              <button
                key={codigo}
                onClick={() => setCodigoCupon(codigo)}
                className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
                disabled={cuponAplicado?.codigo === codigo}
              >
                {codigo}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calculadora de envío */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Calcular envío
        </h4>
        
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={codigoPostal}
              onChange={(e) => setCodigoPostal(e.target.value.toUpperCase())}
              placeholder="Código postal"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              disabled={isCalculatingShipping}
            />
            <button
              onClick={handleCalcularEnvio}
              disabled={!codigoPostal.trim() || isCalculatingShipping}
              className="px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isCalculatingShipping ? 'Calculando...' : 'Calcular'}
            </button>
          </div>

          {/* Opciones de envío */}
          {opcionesEnvio.length > 0 && (
            <div className="space-y-2">
              {opcionesEnvio.map((opcion, index) => (
                <label key={index} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="envio"
                    checked={envioSeleccionado?.tipo === opcion.tipo}
                    onChange={() => setEnvioSeleccionado(opcion)}
                    className="mr-3 text-primary-600 focus:ring-primary-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{opcion.nombre}</span>
                      <span className="font-semibold text-gray-900">
                        {opcion.precio === 0 ? 'Gratis' : formatearPrecio(opcion.precio)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <Clock className="w-3 h-3" />
                      <span>{opcion.tiempoEntrega}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{opcion.descripcion}</p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Botón de checkout */}
      <button
        onClick={handleCheckout}
        className="w-full bg-primary-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 transition-all duration-200 flex items-center justify-center gap-2"
      >
        <Truck className="w-5 h-5" />
        Iniciar Compra
      </button>

      {/* Información adicional */}
      <div className="mt-4 space-y-2 text-xs text-gray-500">
        <p className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          Reserva por 30 minutos
        </p>
        <p>✓ Compra segura y protegida</p>
        <p>✓ Envío con tracking incluido</p>
        <p>✓ Garantía en todos los productos</p>
      </div>
    </div>
  );
};