import React from 'react';
import { Store, Truck, Check } from 'lucide-react';
import type { SelectorEnvioProps } from '../../types/checkout';

export const SelectorEnvio: React.FC<Omit<SelectorEnvioProps, 'opciones'>> = ({
  seleccionado,
  onSelect,
  disabled = false
}) => {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Opciones de envío simplificadas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {/* Retiro por el local */}
        <label 
          className={`
            relative flex flex-col p-4 sm:p-6 border-2 rounded-xl cursor-pointer transition-all duration-200
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            ${seleccionado === 'retiro'
              ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200' 
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }
          `}
        >
          <input
            type="radio"
            name="envio"
            value="retiro"
            checked={seleccionado === 'retiro'}
            onChange={() => !disabled && onSelect('retiro')}
            disabled={disabled}
            className="sr-only"
          />
          
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <div className="flex items-center">
              <Store className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600 mr-2 sm:mr-3" />
              <span className="text-base sm:text-lg font-medium text-gray-900">
                Retiro por el local
              </span>
            </div>
            {seleccionado === 'retiro' && (
              <div className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 bg-primary-600 rounded-full">
                <Check className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
            )}
          </div>
          
          <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
            Retirá tu pedido en nuestra sucursal principal
          </p>
          
          <div className="space-y-1 text-sm text-gray-600">
            <p><strong>Dirección:</strong> Av. Corrientes 1234, CABA</p>
            <p><strong>Horario:</strong> Lun-Sab 10-20hs</p>
          </div>
          
          <div className="mt-auto pt-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              ¡Gratis!
            </span>
          </div>
        </label>

        {/* Envío a domicilio */}
        <label 
          className={`
            relative flex flex-col p-6 border-2 rounded-xl cursor-pointer transition-all duration-200
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            ${seleccionado === 'domicilio'
              ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200' 
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }
          `}
        >
          <input
            type="radio"
            name="envio"
            value="domicilio"
            checked={seleccionado === 'domicilio'}
            onChange={() => !disabled && onSelect('domicilio')}
            disabled={disabled}
            className="sr-only"
          />
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <Truck className="h-6 w-6 text-primary-600 mr-3" />
              <span className="text-lg font-medium text-gray-900">
                Envío a domicilio
              </span>
            </div>
            {seleccionado === 'domicilio' && (
              <div className="flex items-center justify-center w-6 h-6 bg-primary-600 rounded-full">
                <Check className="h-4 w-4 text-white" />
              </div>
            )}
          </div>
          
          <p className="text-sm text-gray-600 mb-3">
            Recibí tu pedido en la comodidad de tu casa
          </p>
          
          <div className="space-y-1 text-sm text-gray-600">
            <p><strong>Tiempo de entrega:</strong> 3-5 días hábiles</p>
            <p><strong>Cobertura:</strong> CABA y GBA</p>
          </div>
          
          <div className="mt-auto pt-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              Desde $2.500
            </span>
          </div>
        </label>
      </div>

      {/* Información adicional */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h4 className="text-sm font-medium text-yellow-800">
              Información importante
            </h4>
            <p className="text-sm text-yellow-700 mt-1">
              El costo de envío a domicilio se calcula según la zona de entrega. 
              Te confirmaremos el monto exacto antes de procesar el pago.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};