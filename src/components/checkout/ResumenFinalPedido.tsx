import React from 'react';
import { 
  CheckCircle, 
  MapPin, 
  Mail, 
  Phone, 
  FileText, 
  Truck,
  Package
} from 'lucide-react';
import type { DatosContacto, DatosDireccion } from '../../types/checkout';

interface ResumenFinalPedidoProps {
  datosContacto: DatosContacto;
  datosDireccion: DatosDireccion;
  metodoEnvio: string;
  costoEnvio: number;
}

export const ResumenFinalPedido: React.FC<ResumenFinalPedidoProps> = ({
  datosContacto,
  datosDireccion,
  metodoEnvio,
  costoEnvio
}) => {
  const { datosEntrega, dni, mismaDireccionFacturacion, datosFacturacion } = datosDireccion;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Encabezado */}
      <div className="text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start mb-2">
          <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-600 mr-2 sm:mr-3" />
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Revisá tu pedido
          </h2>
        </div>
        <p className="text-sm sm:text-base text-gray-600">
          Verificá que toda la información sea correcta antes de continuar al pago
        </p>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {/* Información de contacto */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6">
          <div className="flex items-center mb-4">
            <Mail className="h-5 w-5 text-primary-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              Datos de contacto
            </h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-start">
              <span className="text-sm font-medium text-gray-600 w-32">Email:</span>
              <span className="text-sm text-gray-900">{datosContacto.email}</span>
            </div>
            <div className="flex items-start">
              <span className="text-sm font-medium text-gray-600 w-32">Teléfono:</span>
              <span className="text-sm text-gray-900">{datosEntrega.telefono}</span>
            </div>
          </div>
        </div>

        {/* Dirección de entrega */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
          <div className="flex items-center mb-4">
            {metodoEnvio === 'retiro' ? (
              <Package className="h-5 w-5 text-primary-600 mr-2" />
            ) : (
              <Truck className="h-5 w-5 text-primary-600 mr-2" />
            )}
            <h3 className="text-lg font-semibold text-gray-900">
              {metodoEnvio === 'retiro' ? 'Retiro en local' : 'Dirección de entrega'}
            </h3>
          </div>

          {metodoEnvio === 'retiro' ? (
            <div className="space-y-2">
              <div className="flex items-start">
                <span className="text-sm font-medium text-gray-600 w-32">Titular:</span>
                <span className="text-sm text-gray-900">
                  {datosEntrega.nombre} {datosEntrega.apellido}
                </span>
              </div>
              <div className="flex items-start">
                <span className="text-sm font-medium text-gray-600 w-32">DNI:</span>
                <span className="text-sm text-gray-900">{dni}</span>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-3">
                <p className="text-sm text-blue-800 font-medium mb-1">
                  📍 Stadium Deportes - Local Principal
                </p>
                <p className="text-sm text-blue-700">
                  Av. Ejemplo 1234, CABA, Buenos Aires
                </p>
                <p className="text-sm text-blue-700 mt-2">
                  <strong>Horarios:</strong> Lun a Vie 9:00 - 18:00hs | Sáb 9:00 - 13:00hs
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-start">
                <span className="text-sm font-medium text-gray-600 w-32">Destinatario:</span>
                <span className="text-sm text-gray-900">
                  {datosEntrega.nombre} {datosEntrega.apellido}
                </span>
              </div>
              <div className="flex items-start">
                <span className="text-sm font-medium text-gray-600 w-32">DNI:</span>
                <span className="text-sm text-gray-900">{dni}</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-900">
                  {datosEntrega.calle} {datosEntrega.numero}
                  {datosEntrega.piso && `, Piso ${datosEntrega.piso}`}
                  {datosEntrega.departamento && `, Dpto ${datosEntrega.departamento}`}
                  <br />
                  {datosEntrega.ciudad}, {datosEntrega.provincia}
                  <br />
                  CP: {datosEntrega.codigoPostal}
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="h-4 w-4 text-gray-400 mr-2 mt-0.5" />
                <span className="text-sm text-gray-900">{datosEntrega.telefono}</span>
              </div>
              
              {/* Información de envío */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-green-800">
                    Envío a domicilio
                  </span>
                  <span className="text-sm font-semibold text-green-900">
                    {costoEnvio === 0 ? 'GRATIS' : `$${costoEnvio.toLocaleString()}`}
                  </span>
                </div>
                <p className="text-sm text-green-700 mt-1">
                  Tiempo estimado: 3-5 días hábiles
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Dirección de facturación (si es diferente) */}
        {!mismaDireccionFacturacion && datosFacturacion && (
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="flex items-center mb-4">
              <FileText className="h-5 w-5 text-primary-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">
                Dirección de facturación
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-start">
                <span className="text-sm font-medium text-gray-600 w-32">Titular:</span>
                <span className="text-sm text-gray-900">
                  {datosFacturacion.nombre} {datosFacturacion.apellido}
                </span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-900">
                  {datosFacturacion.calle} {datosFacturacion.numero}
                  {datosFacturacion.piso && `, Piso ${datosFacturacion.piso}`}
                  {datosFacturacion.departamento && `, Dpto ${datosFacturacion.departamento}`}
                  <br />
                  {datosFacturacion.ciudad}, {datosFacturacion.provincia}
                  <br />
                  CP: {datosFacturacion.codigoPostal}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nota informativa */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h4 className="text-sm font-medium text-blue-800">
                ¿Todo está correcto?
              </h4>
              <p className="text-sm text-blue-700 mt-1">
                Si necesitás modificar algún dato, podés volver a los pasos anteriores. 
                Al continuar, serás redirigido a MercadoPago para completar el pago de forma segura.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
