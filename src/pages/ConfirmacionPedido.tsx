import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  CheckCircle, 
  Mail, 
  Package, 
  Truck, 
  Store,
  ArrowRight,
  Download,
  Share2,
  Star,
  MessageCircle,
  ShoppingBag,
  Home,
  Clock,
  MapPin
} from 'lucide-react';
import { ToastContainer } from '../components/ui/Toast';

interface DatosCompra {
  numeroPedido: string;
  fecha: Date;
  total: number;
  metodoPago: string;
  direccionEnvio?: string;
  sucursalRetiro?: {
    id: string;
    nombre: string;
    direccion: string;
    ciudad: string;
    horario: string;
    telefono?: string;
  };
  tiempoEstimado: string;
  email: string;
  items: Array<{
    id: string | number;
    nombre: string;
    cantidad: number;
    precio: number;
    total: number;
    variante?: string;
  }>;
  cuponAplicado?: {
    codigo: string;
    descuento: number;
  };
  datosContacto: {
    email: string;
    telefono: string;
    recibirOfertas: boolean;
    recibirWhatsApp: boolean;
  };
  datosDireccion: any;
}

export const ConfirmacionPedido: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [animacionCompleta, setAnimacionCompleta] = useState(false);
  const [mostrarDetalles, setMostrarDetalles] = useState(false);

  // Obtener datos del pedido desde el state de navegación
  const datosCompra = location.state?.datosCompra as DatosCompra;

  // Si no hay datos, redirigir al home
  useEffect(() => {
    if (!datosCompra) {
      navigate('/', { replace: true });
      return;
    }

    // Animación de confetti (simulada)
    const timer = setTimeout(() => {
      // En una app real podrías usar canvas-confetti o similar
      console.log('🎉 Confetti animation!');
      setAnimacionCompleta(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [datosCompra, navigate]);

  const compartirPedido = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Mi compra en Stadium Deportes',
          text: `¡Acabo de realizar una compra! Pedido #${datosCompra.numeroPedido}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error al compartir:', error);
      }
    } else {
      // Fallback: copiar al portapapeles
      navigator.clipboard.writeText(
        `¡Acabo de realizar una compra en Stadium Deportes! Pedido #${datosCompra.numeroPedido}`
      );
    }
  };

  const descargarComprobante = () => {
    // Mock download - en una app real sería un PDF
    const elemento = document.createElement('a');
    elemento.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(
      `COMPROBANTE DE COMPRA\n\nPedido: ${datosCompra.numeroPedido}\nFecha: ${new Date(datosCompra.fecha).toLocaleDateString()}\nTotal: $${datosCompra.total.toLocaleString()}`
    );
    elemento.download = `comprobante-${datosCompra.numeroPedido}.txt`;
    document.body.appendChild(elemento);
    elemento.click();
    document.body.removeChild(elemento);
  };

  if (!datosCompra) {
    return null; // O un loading spinner
  }

  const esRetiroSucursal = !!datosCompra.sucursalRetiro;
  const metodoPagoTexto = {
    'tarjeta': 'Tarjeta de crédito/débito',
    'transferencia': 'Transferencia bancaria',
    'mercadopago': 'MercadoPago',
    'efectivo': 'Efectivo (contra entrega)'
  }[datosCompra.metodoPago] || datosCompra.metodoPago;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header simple */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-gray-900">
              Stadium Deportes
            </h1>
            <button
              onClick={() => navigate('/')}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Ir al inicio
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header de confirmación */}
        <div className="text-center mb-12">
          <div className={`inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 transition-all duration-1000 ${animacionCompleta ? 'scale-100' : 'scale-0'}`}>
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ¡Pedido confirmado!
          </h1>
          
          <p className="text-xl text-gray-600 mb-2">
            Gracias por tu compra
          </p>
          
          <div className="bg-white rounded-lg border border-gray-200 inline-block px-6 py-4 shadow-sm">
            <div className="text-sm text-gray-500 mb-1">Número de pedido</div>
            <div className="text-2xl font-bold text-primary-600">
              #{datosCompra.numeroPedido}
            </div>
          </div>
        </div>

        {/* Información principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Confirmación de email */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <Mail className="h-6 w-6 text-blue-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">
                Email de confirmación
              </h3>
            </div>
            <p className="text-gray-600 mb-4">
              Te enviamos todos los detalles de tu pedido a:
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="font-medium text-blue-900">
                {datosCompra.email}
              </div>
            </div>
          </div>

          {/* Información de entrega */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              {esRetiroSucursal ? (
                <Store className="h-6 w-6 text-green-600 mr-3" />
              ) : (
                <Truck className="h-6 w-6 text-green-600 mr-3" />
              )}
              <h3 className="text-lg font-semibold text-gray-900">
                {esRetiroSucursal ? 'Retiro en sucursal' : 'Envío a domicilio'}
              </h3>
            </div>
            
            {esRetiroSucursal ? (
              <div>
                <p className="text-gray-600 mb-3">
                  Podrás retirar tu pedido en:
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="font-medium text-green-900 mb-1">
                    {datosCompra.sucursalRetiro?.nombre}
                  </div>
                  <div className="text-sm text-green-800 mb-2">
                    {datosCompra.sucursalRetiro?.direccion}, {datosCompra.sucursalRetiro?.ciudad}
                  </div>
                  <div className="flex items-center text-xs text-green-700">
                    <Clock className="h-4 w-4 mr-1" />
                    {datosCompra.sucursalRetiro?.horario}
                  </div>
                  {datosCompra.sucursalRetiro?.telefono && (
                    <div className="flex items-center text-xs text-green-700 mt-1">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      {datosCompra.sucursalRetiro.telefono}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <p className="text-gray-600 mb-3">
                  Tu pedido será enviado a:
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <MapPin className="h-4 w-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                    <div className="text-sm text-green-800">
                      {datosCompra.direccionEnvio}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="mt-4 flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-2" />
              <span>Tiempo estimado: {datosCompra.tiempoEstimado}</span>
            </div>
          </div>
        </div>

        {/* ¿Qué sigue? */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Package className="h-6 w-6 text-primary-600 mr-3" />
            ¿Qué sigue?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">1. Confirmación</h4>
              <p className="text-sm text-gray-600">
                Recibirás un email con todos los detalles de tu pedido
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <Package className="h-6 w-6 text-yellow-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">2. Preparación</h4>
              <p className="text-sm text-gray-600">
                Prepararemos tu pedido con el máximo cuidado
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                {esRetiroSucursal ? (
                  <Store className="h-6 w-6 text-green-600" />
                ) : (
                  <Truck className="h-6 w-6 text-green-600" />
                )}
              </div>
              <h4 className="font-medium text-gray-900 mb-2">
                3. {esRetiroSucursal ? 'Retiro' : 'Envío'}
              </h4>
              <p className="text-sm text-gray-600">
                {esRetiroSucursal 
                  ? 'Te avisaremos cuando esté listo para retirar'
                  : 'Te notificaremos cuando esté en camino'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Resumen del pedido */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <ShoppingBag className="h-6 w-6 text-primary-600 mr-3" />
              Resumen del pedido
            </h3>
            <button
              onClick={() => setMostrarDetalles(!mostrarDetalles)}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              {mostrarDetalles ? 'Ocultar detalles' : 'Ver detalles'}
            </button>
          </div>

          {/* Información básica siempre visible */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <div className="text-sm text-gray-500">Total pagado</div>
              <div className="text-xl font-bold text-gray-900">
                ${datosCompra.total.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Método de pago</div>
              <div className="text-sm font-medium text-gray-900">
                {metodoPagoTexto}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Productos</div>
              <div className="text-sm font-medium text-gray-900">
                {datosCompra.items.length} artículo{datosCompra.items.length !== 1 ? 's' : ''}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Fecha</div>
              <div className="text-sm font-medium text-gray-900">
                {new Date(datosCompra.fecha).toLocaleDateString('es-AR')}
              </div>
            </div>
          </div>

          {/* Detalles expandibles */}
          {mostrarDetalles && (
            <div className="border-t border-gray-200 pt-6">
              <h4 className="font-medium text-gray-900 mb-4">Productos comprados</h4>
              <div className="space-y-3">
                {datosCompra.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.nombre}</div>
                      {item.variante && (
                        <div className="text-sm text-gray-500">{item.variante}</div>
                      )}
                      <div className="text-sm text-gray-600">
                        Cantidad: {item.cantidad} × ${item.precio.toLocaleString()}
                      </div>
                    </div>
                    <div className="font-medium text-gray-900">
                      ${item.total.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              {datosCompra.cuponAplicado && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-green-800">
                      Cupón aplicado: {datosCompra.cuponAplicado.codigo}
                    </span>
                    <span className="text-sm font-medium text-green-800">
                      -{datosCompra.cuponAplicado.descuento}%
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Acciones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <button
            onClick={descargarComprobante}
            className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            <Download className="h-5 w-5 mr-2" />
            Descargar comprobante
          </button>
          
          <button
            onClick={compartirPedido}
            className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            <Share2 className="h-5 w-5 mr-2" />
            Compartir compra
          </button>
          
          <button
            onClick={() => navigate('/productos')}
            className="flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            <ShoppingBag className="h-5 w-5 mr-2" />
            Seguir comprando
          </button>
        </div>

        {/* Productos relacionados */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Te puede interesar
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Mock de productos relacionados */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="bg-gray-200 rounded-lg h-48 mb-3 group-hover:bg-gray-300 transition-colors duration-200"></div>
                <h4 className="font-medium text-gray-900 mb-1">Producto relacionado {i}</h4>
                <p className="text-primary-600 font-semibold">$12.999</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-6">
            <button
              onClick={() => navigate('/productos')}
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              Ver más productos
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>

        {/* CTA final */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              ¡Gracias por elegir Stadium Deportes!
            </h3>
            <p className="text-primary-100 mb-6">
              Esperamos que disfrutes tu compra. Si tenés alguna consulta, no dudes en contactarnos.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center px-6 py-3 bg-white text-primary-600 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <Home className="h-5 w-5 mr-2" />
                Volver al inicio
              </button>
              
              <button className="flex items-center px-6 py-3 border border-primary-300 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200">
                <Star className="h-5 w-5 mr-2" />
                Calificar experiencia
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Sistema de notificaciones */}
      <ToastContainer />
    </div>
  );
};