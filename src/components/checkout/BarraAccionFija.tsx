import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useCarrito } from '../../hooks/useCarrito';

interface BarraAccionFijaProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  showNext?: boolean;
  showPrev?: boolean;
  nextLabel?: string;
  envioSeleccionado?: {
    precio: number;
  };
}

export const BarraAccionFija: React.FC<BarraAccionFijaProps> = ({
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  showNext = true,
  showPrev = true,
  nextLabel = 'Continuar',
  envioSeleccionado
}) => {
  const { obtenerSubtotal } = useCarrito();

  const subtotal = obtenerSubtotal();
  const costoEnvio = envioSeleccionado?.precio || 0;
  const total = subtotal + costoEnvio;
  const progreso = (currentStep / totalSteps) * 100;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg">
      {/* Barra de progreso */}
      <div className="h-1 bg-gray-200">
        <div
          className="h-full bg-primary-600 transition-all duration-300 ease-out"
          style={{ width: `${progreso}%` }}
        />
      </div>

      {/* Contenido */}
      <div className="px-4 py-3">
        {/* Total y progreso */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-gray-500">
              Paso {currentStep} de {totalSteps}
            </div>
            <div className="text-lg font-bold text-gray-900">
              ${total.toLocaleString()}
            </div>
          </div>
          <div className="text-xs text-gray-500">
            {Math.round(progreso)}% completado
          </div>
        </div>

        {/* Botones de navegación */}
        <div className="flex items-center space-x-3">
          {showPrev && (
            <button
              onClick={onPrev}
              className="flex items-center justify-center px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors min-w-[100px] font-medium"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Volver
            </button>
          )}

          {showNext && (
            <button
              onClick={onNext}
              className="flex-1 flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold shadow-md"
            >
              {nextLabel}
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          )}
        </div>
      </div>

      {/* Padding extra para evitar que el contenido quede debajo */}
      <div className="h-safe-area-inset-bottom" />
    </div>
  );
};
