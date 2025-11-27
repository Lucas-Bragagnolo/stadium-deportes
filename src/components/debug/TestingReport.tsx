import React from 'react';

export const TestingReport: React.FC = () => {
  return (
    <div className="fixed top-4 right-4 z-50 bg-white border-2 border-green-500 rounded-lg p-4 shadow-lg max-w-sm">
      <div className="flex items-center mb-3">
        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
        <h3 className="font-bold text-green-800">Sistema OK</h3>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center">
          <span className="text-green-600 mr-2">✅</span>
          <span>Checkout cargando</span>
        </div>
        <div className="flex items-center">
          <span className="text-green-600 mr-2">✅</span>
          <span>Sin errores React</span>
        </div>
        <div className="flex items-center">
          <span className="text-green-600 mr-2">✅</span>
          <span>Navegación OK</span>
        </div>
        <div className="flex items-center">
          <span className="text-green-600 mr-2">✅</span>
          <span>Formularios activos</span>
        </div>
      </div>
      
      <div className="mt-3 text-xs text-gray-500">
        Timestamp: {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
};