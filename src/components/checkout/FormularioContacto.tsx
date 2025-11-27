import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import type { FormularioContactoProps } from '../../types/checkout';

export const FormularioContacto: React.FC<FormularioContactoProps> = ({
  datos,
  onChange,
  errores,
  onValidate
}) => {
  const handleInputChange = (field: keyof typeof datos, value: string | boolean) => {
    const nuevosEatos = { ...datos, [field]: value };
    onChange(nuevosEatos);
    
    // Validar en tiempo real después de un pequeño delay
    setTimeout(() => {
      onValidate();
    }, 300);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Formulario */}
      <div className="space-y-4 sm:space-y-5">
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
            Email *
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="email"
              id="email"
              value={datos.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`
                block w-full pl-10 pr-3 py-2.5 sm:py-3 border rounded-lg shadow-sm
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                transition-colors duration-200
                ${errores.email 
                  ? 'border-red-300 bg-red-50 text-red-900 placeholder-red-400' 
                  : 'border-gray-300 bg-white'
                }
              `}
              placeholder="tu@email.com"
              autoComplete="email"
              autoFocus
            />
          </div>
          {errores.email && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <span className="w-1 h-1 bg-red-600 rounded-full mr-2" />
              {errores.email}
            </p>
          )}
          {!errores.email && datos.email && (
            <p className="mt-2 text-sm text-green-600 flex items-center">
              <span className="w-1 h-1 bg-green-600 rounded-full mr-2" />
              Email válido
            </p>
          )}
        </div>

        {/* Preferencias de comunicación */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center">
            <MessageCircle className="h-5 w-5 mr-2 text-primary-600" />
            Preferencias de comunicación
          </h3>

          {/* Checkbox ofertas por email */}
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="recibirOfertas"
                type="checkbox"
                checked={datos.recibirOfertas}
                onChange={(e) => handleInputChange('recibirOfertas', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
              />
            </div>
            <div className="ml-3">
              <label htmlFor="recibirOfertas" className="text-sm font-medium text-gray-700">
                Recibir ofertas y novedades por email
              </label>
              <p className="text-xs text-gray-500 mt-1">
                Te enviaremos promociones exclusivas y lanzamientos de productos
              </p>
            </div>
          </div>

          {/* Checkbox WhatsApp */}
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="recibirWhatsApp"
                type="checkbox"
                checked={datos.recibirWhatsApp}
                onChange={(e) => handleInputChange('recibirWhatsApp', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
              />
            </div>
            <div className="ml-3">
              <label htmlFor="recibirWhatsApp" className="text-sm font-medium text-gray-700">
                Recibir notificaciones por WhatsApp
              </label>
              <p className="text-xs text-gray-500 mt-1">
                Actualizaciones sobre el estado de tu pedido y promociones
              </p>
            </div>
          </div>
        </div>


      </div>

      {/* Información de ayuda */}
      <div className="text-center pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          ¿Necesitás ayuda? 
          <span className="text-primary-600 hover:text-primary-700 cursor-pointer ml-1">
            Contactanos por WhatsApp
          </span>
        </p>
      </div>
    </div>
  );
};