import React from 'react';
import FormularioDatos from './FormularioDatos';
import { 
  CreditCard, 
  Check
} from 'lucide-react';
import type { FormularioDireccionProps } from '../../types/checkout';

import { formatearTelefono, formatearDNI } from '../../utils/validations';

export const FormularioDireccion: React.FC<Omit<FormularioDireccionProps, 'onChange'> & { onChange: (field: string, value: string | boolean) => void }> = ({
  datos,
  onChange,
  errores,
  onValidate
}) => {
  const handleInputChange = (field: string, value: string | boolean) => {
    onChange(field, value);
    setTimeout(() => {
      onValidate();
    }, 300);
  };

  const handleDNIChange = (value: string) => {
    const dniLimpio = value.replace(/[^\d\.]/g, '');
    const dniFormateado = formatearDNI(dniLimpio);
    handleInputChange('dni', dniFormateado);
  };

  const handleTelefonoChange = (field: string, value: string) => {
    const telefonoLimpio = value.replace(/[^\d\s\-\(\)\+]/g, '');
    handleInputChange(field, telefonoLimpio);
  };

  const handleTelefonoBlur = (field: string, value: string) => {
    if (value) {
      const telefonoFormateado = formatearTelefono(value);
      handleInputChange(field, telefonoFormateado);
    }
  };



  return (
    <div className="space-y-4 sm:space-y-8">
      {/* Formulario de datos de entrega */}
      <FormularioDatos
        prefix="datosEntrega"
        datos={datos.datosEntrega}
        titulo="Datos de Entrega"
        errores={errores.datosEntrega || {}}
        handleInputChange={handleInputChange}
        handleTelefonoChange={handleTelefonoChange}
        handleTelefonoBlur={handleTelefonoBlur}
      />

      {/* DNI */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          DNI *
        </label>
        <div className="relative max-w-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <CreditCard className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={datos.dni}
            onChange={(e) => handleDNIChange(e.target.value)}
            className={`
              block w-full pl-10 pr-3 py-3 border rounded-lg shadow-sm
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
              transition-colors duration-200
              ${errores.dni 
                ? 'border-red-300 bg-red-50 text-red-900' 
                : 'border-gray-300 bg-white'
              }
            `}
            placeholder="12.345.678"
            maxLength={10}
          />
        </div>
        {errores.dni && (
          <p className="mt-1 text-sm text-red-600">{errores.dni}</p>
        )}
      </div>

      {/* Checkbox de misma dirección para facturación */}
      <div className="border-t pt-6">
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="mismaDireccionFacturacion"
              type="checkbox"
              checked={datos.mismaDireccionFacturacion}
              onChange={(e) => handleInputChange('mismaDireccionFacturacion', e.target.checked)}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 focus:ring-2"
            />
          </div>
          <div className="ml-3">
            <label htmlFor="mismaDireccionFacturacion" className="text-sm font-medium text-gray-700 flex items-center">
              <Check className="h-4 w-4 mr-1 text-green-600" />
              La dirección de entrega y facturación son las mismas
            </label>
            <p className="text-xs text-gray-500 mt-1">
              Si necesitás una dirección de facturación diferente, descheckea esta opción
            </p>
          </div>
        </div>
      </div>

      {/* Formulario de datos de facturación (condicional) */}
      {!datos.mismaDireccionFacturacion && (
        <div className="border-t pt-6">
          <FormularioDatos
            prefix="datosFacturacion"
            datos={datos.datosFacturacion}
            titulo="Datos de Facturación"
            errores={errores.datosFacturacion || {}}
            handleInputChange={handleInputChange}
            handleTelefonoChange={handleTelefonoChange}
            handleTelefonoBlur={handleTelefonoBlur}
          />
        </div>
      )}
    </div>
  );
};