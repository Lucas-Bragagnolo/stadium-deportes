import React, { useState } from 'react';
import { Wallet } from '@mercadopago/sdk-react';
import {
  ShoppingBag,
  Edit3,
  Truck,
  Tag,
  X,
  Plus,
  Minus,
  ArrowRight,
  Shield,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { useCarrito } from '../../hooks/useCarrito';
import { useMercadoPago } from '../../hooks/useMercadoPago';
import type { ResumenCheckoutProps } from '../../types/checkout';

export const ResumenCheckout: React.FC<ResumenCheckoutProps> = ({
  envioSeleccionado,
  cuponAplicado,
  onAplicarCupon,
  onEditarCarrito,
  formularioCompleto = false,
  datosContacto,
  datosDireccion
}) => {
  const {
    items,
    obtenerSubtotal,
    obtenerDescuentoTotal,
    actualizarCantidad,
    eliminarDelCarrito
  } = useCarrito();

  const {
    preferenceId,
    crearPreferencia,
    isLoading: isLoadingMP,
    error: errorMP
  } = useMercadoPago();

  const [mostrarCupon, setMostrarCupon] = useState(false);
  const [codigoCupon, setCodigoCupon] = useState('');
  const [errorCupon, setErrorCupon] = useState('');
  const [expandirItems, setExpandirItems] = useState(false);

  const subtotal = obtenerSubtotal();
  const descuentoCarrito = obtenerDescuentoTotal();
  // El subtotal ya tiene aplicado el descuento de producto/variante
  const descuentoCupon = cuponAplicado ? (subtotal * cuponAplicado.descuento / 100) : 0;
  const costoEnvio = envioSeleccionado?.precio || 0;
  const total = subtotal - descuentoCupon + costoEnvio;
  const descuentoTotal = descuentoCarrito + descuentoCupon;

  const handleAplicarCupon = () => {
    if (!codigoCupon.trim()) {
      setErrorCupon('Ingresá un código de cupón');
      return;
    }

    if (onAplicarCupon) {
      const aplicado = onAplicarCupon(codigoCupon.trim().toUpperCase());
      if (aplicado) {
        setCodigoCupon('');
        setMostrarCupon(false);
        setErrorCupon('');
      } else {
        setErrorCupon('Código de cupón inválido');
      }
    }
  };

  const handleCantidadChange = (productoId: string | number, varianteId: string | undefined, nuevaCantidad: number) => {
    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(productoId, varianteId);
    } else {
      actualizarCantidad(productoId, varianteId, nuevaCantidad);
    }
  };

  return (
    <div className="lg:sticky lg:top-6">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <ShoppingBag className="h-5 w-5 text-primary-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">
                Resumen del pedido
              </h3>
            </div>
            <button
              onClick={onEditarCarrito}
              className="flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              <Edit3 className="h-4 w-4 mr-1" />
              Editar
            </button>
          </div>
        </div>

        {/* Items del carrito */}
        <div className="px-6 py-4">
          <div className="space-y-4">
            {items.slice(0, expandirItems ? items.length : 3).map((item) => (
              <div key={`${item.productoId}-${item.varianteId || 'default'}`} className="flex items-start space-x-3">
                {/* Imagen de la variante o del producto */}
                <div className="flex-shrink-0">
                  {(
                    item.variante?.imagenes?.[0]?.url || item.producto.imagenes?.[0]?.url
                  ) ? (
                    <img
                      src={item.variante?.imagenes?.[0]?.url || item.producto.imagenes[0].url}
                      alt={item.producto.nombre}
                      className="w-16 h-16 object-cover rounded-lg border border-gray-200 shadow-sm"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg border border-gray-200 flex items-center justify-center">
                      <span className="text-2xl">🏀</span>
                    </div>
                  )}
                </div>

                {/* Información del producto */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                    {item.producto.nombre}
                  </h4>

                  {/* Variante */}
                  {item.variante && (
                    <p className="text-xs text-gray-500 mt-1">
                      {item.variante.opciones.map(op => `${op.nombre}: ${op.valor}`).join(', ')}
                    </p>
                  )}

                  {/* Precio y cantidad */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleCantidadChange(item.productoId, item.varianteId, item.cantidad - 1)}
                        className="w-6 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-200"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-medium w-8 text-center">
                        {item.cantidad}
                      </span>
                      <button
                        onClick={() => handleCantidadChange(item.productoId, item.varianteId, item.cantidad + 1)}
                        className="w-6 h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-200"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900">
                        ${(
                          (item.variante?.precioDeDescuento ?? item.variante?.precio ?? item.precioUnitario) * item.cantidad
                        ).toLocaleString()}
                      </div>
                      {item.variante?.precioDeDescuento && item.variante?.precio && item.variante.precioDeDescuento < item.variante.precio && (
                        <div className="text-xs text-gray-500 line-through">
                          ${(
                            item.variante.precio * item.cantidad
                          ).toLocaleString()}
                        </div>
                      )}
                      {!item.variante?.precioDeDescuento && item.precioDeDescuento && item.producto.precio && item.precioDeDescuento < item.producto.precio && (
                        <div className="text-xs text-gray-500 line-through">
                          ${(
                            item.producto.precio * item.cantidad
                          ).toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Botón eliminar */}
                <button
                  onClick={() => eliminarDelCarrito(item.productoId, item.varianteId)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                >
                  <X size={16} />
                </button>
              </div>
            ))}

            {/* Mostrar más items */}
            {items.length > 3 && (
              <button
                onClick={() => setExpandirItems(!expandirItems)}
                className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium py-2"
              >
                {expandirItems
                  ? `Mostrar menos`
                  : `Ver ${items.length - 3} productos más`
                }
              </button>
            )}
          </div>
        </div>

        {/* Cupón de descuento */}
        <div className="px-6 py-4 border-t border-gray-100">
          {!cuponAplicado ? (
            <div>
              {!mostrarCupon ? (
                <button
                  onClick={() => setMostrarCupon(true)}
                  className="flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  <Tag className="h-4 w-4 mr-2" />
                  ¿Tenés un cupón de descuento?
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Cupón de descuento</span>
                    <button
                      onClick={() => {
                        setMostrarCupon(false);
                        setCodigoCupon('');
                        setErrorCupon('');
                      }}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={codigoCupon}
                      onChange={(e) => {
                        setCodigoCupon(e.target.value.toUpperCase());
                        setErrorCupon('');
                      }}
                      placeholder="Código de cupón"
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                    <button
                      onClick={handleAplicarCupon}
                      className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200"
                    >
                      Aplicar
                    </button>
                  </div>

                  {errorCupon && (
                    <p className="text-xs text-red-600">{errorCupon}</p>
                  )}

                  <div className="text-xs text-gray-500">
                    Cupones disponibles: DESCUENTO10, PRIMERACOMPRA, VERANO2024
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <Tag className="h-4 w-4 text-green-600 mr-2" />
                <span className="text-sm font-medium text-green-900">
                  {cuponAplicado.codigo}
                </span>
                <span className="text-xs text-green-700 ml-2">
                  (-{cuponAplicado.descuento}%)
                </span>
              </div>
              <span className="text-sm font-semibold text-green-900">
                -${descuentoCupon.toLocaleString()}
              </span>
            </div>
          )}
        </div>

        {/* Totales */}
        <div className="px-6 py-4 border-t border-gray-100 space-y-3">

          {/* Subtotal (ya con descuentos de producto/variante) */}
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Subtotal ({items.length} producto{items.length !== 1 ? 's' : ''})</span>
            <span className="text-sm font-medium">${subtotal.toLocaleString()}</span>
          </div>

          {/* Descuento del cupón */}
          {descuentoCupon > 0 && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-green-600">Cupón {cuponAplicado?.codigo}</span>
              <span className="text-sm font-medium text-green-600">
                -${descuentoCupon.toLocaleString()}
              </span>
            </div>
          )}

          {/* Envío */}
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Truck className="h-4 w-4 text-gray-500 mr-1" />
              <span className="text-sm text-gray-600">
                {envioSeleccionado?.nombre || 'Envío'}
              </span>
            </div>
            <span className="text-sm font-medium">
              {costoEnvio === 0 ? 'GRATIS' : `$${costoEnvio.toLocaleString()}`}
            </span>
          </div>

          {/* Total */}
          <div className="border-t border-gray-200 pt-3">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-gray-900">
                ${total.toLocaleString()}
              </span>
            </div>

            {descuentoTotal > 0 && (
              <div className="text-right">
                <span className="text-sm text-green-600 font-medium">
                  ¡Ahorraste ${descuentoTotal.toLocaleString()}!
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Información adicional */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <div className="space-y-2 text-xs text-gray-600">
            <div className="flex items-center">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-2" />
              <span>Envío gratis en compras mayores a $50.000</span>
            </div>
            <div className="flex items-center">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-2" />
              <span>Garantía de devolución por 30 días</span>
            </div>
            <div className="flex items-center">
              <div className="w-1 h-1 bg-gray-400 rounded-full mr-2" />
              <span>Precios finales incluyen IVA</span>
            </div>
          </div>
        </div>



        {/* Botón de pagar con MercadoPago - Siempre visible */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="space-y-4">

            {/* Error message */}
            {errorMP && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-800 text-sm font-medium">Error al preparar el pago</p>
                  <p className="text-red-600 text-xs">{errorMP}</p>
                </div>
              </div>
            )}

            {/* Wallet de MercadoPago o botón para crear preferencia */}
            {preferenceId ? (
              <div className="mp-wallet-container">
                <Wallet initialization={{ preferenceId }} />
              </div>
            ) : (
              <button
                type="button"
                disabled={!formularioCompleto || isLoadingMP}
                className={`
                  w-full font-bold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center shadow-lg transform gap-2
                  ${formularioCompleto && !isLoadingMP
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white hover:shadow-xl hover:-translate-y-0.5 cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }
                `}
                onClick={async () => {
                  if (formularioCompleto && datosContacto && datosDireccion && envioSeleccionado) {
                    await crearPreferencia(datosContacto, datosDireccion, envioSeleccionado);
                  } else if (!formularioCompleto) {
                    alert('Por favor, completá todos los campos requeridos antes de continuar.');
                  }
                }}
              >
                {isLoadingMP ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="text-lg">Preparando pago...</span>
                  </>
                ) : (
                  <>
                    <span className="text-lg">
                      {formularioCompleto ? 'Pagar con MercadoPago' : 'Completá los datos para continuar'}
                    </span>
                    {formularioCompleto && <ArrowRight className="h-5 w-5" />}
                  </>
                )}
              </button>
            )}

            {/* Métodos de pago disponibles */}
            <div className="grid grid-cols-4 gap-2 px-2">
              <div className="text-center">
                <div className="text-2xl">💳</div>
                <p className="text-xs text-gray-600 mt-1">Crédito</p>
              </div>
              <div className="text-center">
                <div className="text-2xl">💰</div>
                <p className="text-xs text-gray-600 mt-1">Débito</p>
              </div>
              <div className="text-center">
                <div className="text-2xl">🏦</div>
                <p className="text-xs text-gray-600 mt-1">Transferencia</p>
              </div>
              <div className="text-center">
                <div className="text-2xl">💵</div>
                <p className="text-xs text-gray-600 mt-1">Efectivo</p>
              </div>
            </div>

            {/* Seguridad */}
            <div className="flex items-center justify-center text-xs text-gray-500 space-x-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span>Compra 100% protegida y segura</span>
            </div>

            {/* Información adicional */}
            <div className="text-xs text-gray-500 text-center space-y-1">
              <p>Hasta 12 cuotas sin interés con tarjetas seleccionadas</p>
              <p className="text-gray-400">Al continuar, serás redirigido a MercadoPago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};