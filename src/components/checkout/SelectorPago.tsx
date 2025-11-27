import React from 'react';
import type { SelectorPagoProps } from '../../types/checkout';
import { ArrowRight } from 'lucide-react';
import logo from '../../assets/mercado-pago-nuevo.png';
export const SelectorPago: React.FC<SelectorPagoProps> = () => {
  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="text-center sm:text-left">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Método de pago
        </h2>
        <p className="text-gray-600">
          Completá tu compra de forma segura
        </p>
      </div>

      {/* Placeholder de MercadoPago */}
      <div className="bg-white border-2 border-gray-200 rounded-xl p-8">
        <div className="text-center space-y-6">
          {/* Logo MercadoPago placeholder */}
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-lg flex items-center justify-center">
              <img src={logo} alt="MercadoPago" className="h-12 w-auto" />
            </div>
          </div>

          {/* Título */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Pagar con MercadoPago
            </h3>
            <p className="text-gray-600">
              Próximamente podrás pagar de forma rápida y segura con MercadoPago
            </p>
          </div>

          {/* Métodos de pago disponibles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">💳</div>
              <p className="text-xs text-gray-600">Tarjetas de crédito</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">💰</div>
              <p className="text-xs text-gray-600">Tarjetas de débito</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">🏦</div>
              <p className="text-xs text-gray-600">Transferencias</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">💵</div>
              <p className="text-xs text-gray-600">Efectivo</p>
            </div>
          </div>





          {/* Información adicional */}
          <div className="text-xs text-gray-500 space-y-1">
            <p>Al continuar, serás redirigido a MercadoPago para completar el pago</p>
            <p>Podés pagar con cualquier tarjeta de crédito o débito</p>
          </div>
        </div>
      </div>

              {/* Botón placeholder */}
          <button
            type="button"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
            onClick={() => {
              // Por ahora solo mostramos una alerta
              alert('La integración con MercadoPago estará disponible próximamente');
            }}
          >
            <span>Continuar con MercadoPago</span>
            <ArrowRight className="h-5 w-5 ml-2" />
          </button>
      {/* Información sobre cuotas 
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h4 className="text-sm font-medium text-blue-800">
              Cuotas sin interés disponibles
            </h4>
            <p className="text-sm text-blue-700 mt-1">
              Podrás pagar hasta en 12 cuotas sin interés con tarjetas de crédito participantes.
            </p>
          </div>
        </div>
      </div>
{/* 
      {/* Footer con garantías 
      <div className="border-t pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="text-sm font-medium text-gray-900">Compra protegida</h4>
            <p className="text-xs text-gray-600">Tus datos están seguros</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="text-sm font-medium text-gray-900">Múltiples opciones</h4>
            <p className="text-xs text-gray-600">Elegí como pagar</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
              <ArrowRight className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="text-sm font-medium text-gray-900">Proceso simple</h4>
            <p className="text-xs text-gray-600">Pago en segundos</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};