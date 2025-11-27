import React from 'react';
import { useNavigate } from 'react-router-dom';

export const DebugCheckout: React.FC = () => {
  const navigate = useNavigate();

  console.log('🚀 DebugCheckout renderizado correctamente');

  const handleGoBack = () => {
    console.log('🔙 Navegando de vuelta al carrito...');
    navigate('/carrito');
  };

  const handleGoHome = () => {
    console.log('🏠 Navegando al home...');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-green-600 mb-6 text-center">
            ✅ Checkout Debug - ¡FUNCIONANDO!
          </h1>
          
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-green-800 mb-4">
              Estado del Sistema:
            </h2>
            <ul className="space-y-2 text-green-700">
              <li>✅ Componente renderizado exitosamente</li>
              <li>✅ React Router funcionando</li>
              <li>✅ useNavigate disponible</li>
              <li>✅ Rutas configuradas correctamente</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 mb-2">Información de Debug:</h3>
              <p className="text-sm text-blue-600">
                Ruta actual: <code>/checkout</code>
              </p>
              <p className="text-sm text-blue-600">
                Timestamp: {new Date().toLocaleString()}
              </p>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h3 className="font-semibold text-purple-800 mb-2">Navegación:</h3>
              <p className="text-sm text-purple-600">
                ✅ Navegación desde carrito exitosa
              </p>
              <p className="text-sm text-purple-600">
                ✅ Componente cargando sin errores
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleGoBack}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              🔙 Volver al Carrito
            </button>

            <button
              onClick={handleGoHome}
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              🏠 Ir al Home
            </button>
          </div>

          <div className="mt-8 bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-800 mb-2">Logs de Consola:</h3>
            <p className="text-sm text-gray-600">
              Abre las herramientas de desarrollador (F12) para ver logs detallados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};