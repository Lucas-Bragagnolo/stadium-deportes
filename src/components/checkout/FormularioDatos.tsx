import React from 'react';
import { User, MapPin, Building, Phone } from 'lucide-react';
import { PROVINCIAS_ARGENTINA, CIUDADES_POR_PROVINCIA } from '../../utils/constants';

interface FormularioDatosProps {
  prefix: string;
  datos: any;
  titulo: string;
  errores: any;
  handleInputChange: (field: string, value: string | boolean) => void;
  handleTelefonoChange: (field: string, value: string) => void;
  handleTelefonoBlur: (field: string, value: string) => void;
}

const FormularioDatos: React.FC<FormularioDatosProps> = ({
  prefix,
  datos: datosForm,
  titulo,
  errores: erroresForm,
  handleInputChange,
  handleTelefonoChange,
  handleTelefonoBlur
}) => (
  <div className="space-y-3 sm:space-y-4">
    <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center">
      <span className="inline-flex mr-2"><User className="h-4 w-4 sm:h-5 sm:w-5 text-primary-600" /></span>
      {titulo}
    </h3>
    {/* Nombre y Apellido */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Nombre *</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={datosForm?.nombre || ''}
            onChange={e => handleInputChange(`${prefix}.nombre`, e.target.value)}
            className={`block w-full pl-10 pr-3 py-2.5 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${erroresForm?.nombre ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
            placeholder="Juan"
          />
        </div>
        {erroresForm?.nombre && <p className="mt-1 text-sm text-red-600">{erroresForm.nombre}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Apellido *</label>
        <input
          type="text"
          value={datosForm?.apellido || ''}
          onChange={e => handleInputChange(`${prefix}.apellido`, e.target.value)}
          className={`block w-full px-3 py-2.5 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${erroresForm?.apellido ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
          placeholder="Pérez"
        />
        {erroresForm?.apellido && <p className="mt-1 text-sm text-red-600">{erroresForm.apellido}</p>}
      </div>
    </div>
    {/* Calle y Número */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Calle *</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MapPin className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={datosForm?.calle || ''}
            onChange={e => handleInputChange(`${prefix}.calle`, e.target.value)}
            className={`block w-full pl-10 pr-3 py-2.5 sm:py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${erroresForm?.calle ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
            placeholder="Av. Corrientes"
          />
        </div>
        {erroresForm?.calle && <p className="mt-1 text-sm text-red-600">{erroresForm.calle}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Número *</label>
        <input
          type="text"
          value={datosForm?.numero || ''}
          onChange={e => handleInputChange(`${prefix}.numero`, e.target.value)}
          className={`block w-full px-3 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${erroresForm?.numero ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
          placeholder="1234"
        />
        {erroresForm?.numero && <p className="mt-1 text-sm text-red-600">{erroresForm.numero}</p>}
      </div>
    </div>
    {/* Piso y Departamento */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Piso (opcional)</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Building className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={datosForm?.piso || ''}
            onChange={e => handleInputChange(`${prefix}.piso`, e.target.value)}
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="5"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Departamento (opcional)</label>
        <input
          type="text"
          value={datosForm?.departamento || ''}
          onChange={e => handleInputChange(`${prefix}.departamento`, e.target.value)}
          className="block w-full px-3 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          placeholder="A"
        />
      </div>
    </div>
    {/* Código Postal, Provincia y Ciudad */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Código Postal *</label>
        <input
          type="text"
          maxLength={4}
          value={datosForm?.codigoPostal || ''}
          onChange={e => {
            const value = e.target.value.replace(/\D/g, '');
            handleInputChange(`${prefix}.codigoPostal`, value);
          }}
          className={`block w-full px-3 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${erroresForm?.codigoPostal ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
          placeholder="1234"
        />
        {erroresForm?.codigoPostal && <p className="mt-1 text-sm text-red-600">{erroresForm.codigoPostal}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Provincia *</label>
        <select
          value={datosForm?.provincia || ''}
          onChange={e => handleInputChange(`${prefix}.provincia`, e.target.value)}
          className={`block w-full px-3 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${erroresForm?.provincia ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
        >
          <option value="">Seleccionar provincia</option>
          {PROVINCIAS_ARGENTINA.map((provincia) => (
            <option key={provincia.id} value={provincia.id}>{provincia.nombre}</option>
          ))}
        </select>
        {erroresForm?.provincia && <p className="mt-1 text-sm text-red-600">{erroresForm.provincia}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Ciudad *</label>
        <select
          value={datosForm?.ciudad || ''}
          onChange={e => handleInputChange(`${prefix}.ciudad`, e.target.value)}
          disabled={!datosForm?.provincia}
          className={`block w-full px-3 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed ${erroresForm?.ciudad ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
        >
          <option value="">{datosForm?.provincia ? 'Seleccionar ciudad' : 'Primero selecciona una provincia'}</option>
          {datosForm?.provincia && CIUDADES_POR_PROVINCIA[datosForm.provincia]?.map((ciudad: string) => (
            <option key={ciudad} value={ciudad}>{ciudad}</option>
          ))}
        </select>
        {erroresForm?.ciudad && <p className="mt-1 text-sm text-red-600">{erroresForm.ciudad}</p>}
      </div>
    </div>
    {/* Teléfono */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono *</label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Phone className="h-4 w-4 text-gray-400" />
        </div>
        <input
          type="tel"
          value={datosForm?.telefono || ''}
          onChange={e => handleTelefonoChange(`${prefix}.telefono`, e.target.value)}
          onBlur={e => handleTelefonoBlur(`${prefix}.telefono`, e.target.value)}
          className={`block w-full pl-10 pr-3 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${erroresForm?.telefono ? 'border-red-300 bg-red-50 text-red-900' : 'border-gray-300 bg-white'}`}
          placeholder="11 1234-5678"
        />
      </div>
      {erroresForm?.telefono && <p className="mt-1 text-sm text-red-600">{erroresForm.telefono}</p>}
      <p className="mt-1 text-xs text-gray-500">Formato: 11 1234-5678 o +54 11 1234-5678</p>
    </div>
  </div>
);

export default React.memo(FormularioDatos);
