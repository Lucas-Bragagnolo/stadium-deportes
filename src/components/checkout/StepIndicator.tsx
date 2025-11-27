import React from 'react';
import { Check, User, MapPin, Truck, CreditCard } from 'lucide-react';
import type { StepIndicatorProps } from '../../types/checkout';

const iconos = {
  1: User,
  2: MapPin,
  3: Truck,
  4: CreditCard
};

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  steps,
  currentStep,
  onStepClick,
  variant = 'horizontal'
}) => {
  const handleStepClick = (stepIndex: number) => {
    if (onStepClick && stepIndex <= currentStep) {
      onStepClick(stepIndex);
    }
  };

  if (variant === 'compact') {
    return (
      <div className="w-full bg-white border-b border-gray-200">
        {/* Version desktop - más detallada */}
        <div className="hidden sm:block px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Paso</span>
              <span className="text-lg font-semibold text-gray-900">
                {currentStep} de {steps.length}
              </span>
            </div>
            <div className="text-sm font-medium text-gray-900">
              {steps[currentStep - 1]?.titulo}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Version mobile - ultra compacta */}
        <div className="sm:hidden px-4 py-2">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-gray-900">
              {steps[currentStep - 1]?.titulo}
            </div>
            <div className="text-xs text-gray-500">
              {currentStep}/{steps.length}
            </div>
          </div>
          {/* Barra de progreso con mini indicadores */}
          <div className="relative w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-primary-600 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
            {/* Puntos indicadores */}
            <div className="absolute inset-0 flex items-center justify-between px-1">
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isCompleted = stepNumber < currentStep;
                const isActive = stepNumber === currentStep;
                
                return (
                  <div
                    key={step.id}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                      isCompleted
                        ? 'bg-white scale-100'
                        : isActive
                        ? 'bg-white scale-125'
                        : 'bg-gray-300 scale-75'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'vertical') {
    return (
      <div className="w-full max-w-md">
        <div className="space-y-1">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === currentStep;
            const isCompleted = step.completado;
            const isClickable = onStepClick && stepNumber <= currentStep;
            const IconComponent = iconos[stepNumber as keyof typeof iconos];

            return (
              <div
                key={step.id}
                className={`
                  relative flex items-center p-3 rounded-lg transition-all duration-200
                  ${isActive ? 'bg-primary-50 border border-primary-200' : ''}
                  ${isCompleted ? 'bg-green-50' : ''}
                  ${isClickable ? 'cursor-pointer hover:bg-gray-50' : ''}
                `}
                onClick={() => isClickable && handleStepClick(stepNumber)}
              >
                {/* Línea conectora (excepto en el último) */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-12 w-0.5 h-8 bg-gray-200" />
                )}

                {/* Icono del paso */}
                <div
                  className={`
                    flex items-center justify-center w-8 h-8 rounded-full border-2 mr-3 flex-shrink-0
                    ${isCompleted 
                      ? 'bg-green-500 border-green-500 text-white' 
                      : isActive 
                      ? 'bg-primary-600 border-primary-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-400'
                    }
                  `}
                >
                  {isCompleted ? (
                    <Check size={16} />
                  ) : (
                    <IconComponent size={16} />
                  )}
                </div>

                {/* Contenido del paso */}
                <div className="flex-1 min-w-0">
                  <div
                    className={`
                      text-sm font-medium
                      ${isActive ? 'text-primary-900' : isCompleted ? 'text-green-900' : 'text-gray-500'}
                    `}
                  >
                    {step.titulo}
                  </div>
                  {step.descripcion && (
                    <div
                      className={`
                        text-xs mt-0.5
                        ${isActive ? 'text-primary-600' : isCompleted ? 'text-green-600' : 'text-gray-400'}
                      `}
                    >
                      {step.descripcion}
                    </div>
                  )}
                </div>

                {/* Estado de validación */}
                {isActive && !isCompleted && (
                  <div className="flex-shrink-0">
                    <div
                      className={`
                        w-2 h-2 rounded-full
                        ${step.valido ? 'bg-green-400' : 'bg-amber-400'}
                      `}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Variant horizontal (default)
  return (
    <div className="w-full">
      <nav aria-label="Progreso del checkout">
        <ol className="flex items-center justify-between">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === currentStep;
            const isCompleted = step.completado;
            const isClickable = onStepClick && stepNumber <= currentStep;
            const IconComponent = iconos[stepNumber as keyof typeof iconos];

            return (
              <li key={step.id} className="relative flex-1">
                {/* Línea conectora */}
                {index < steps.length - 1 && (
                  <div className="absolute top-5 left-1/2 w-full h-0.5 bg-gray-200 -translate-y-1/2">
                    <div
                      className={`
                        h-full transition-all duration-500
                        ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}
                      `}
                      style={{ 
                        width: isCompleted ? '100%' : '0%' 
                      }}
                    />
                  </div>
                )}

                {/* Contenedor del paso */}
                <div
                  className={`
                    relative flex flex-col items-center group
                    ${isClickable ? 'cursor-pointer' : ''}
                  `}
                  onClick={() => isClickable && handleStepClick(stepNumber)}
                >
                  {/* Círculo del paso */}
                  <div
                    className={`
                      flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200 z-10
                      ${isCompleted 
                        ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-500/25' 
                        : isActive 
                        ? 'bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/25' 
                        : 'bg-white border-gray-300 text-gray-400'
                      }
                      ${isClickable ? 'group-hover:scale-110' : ''}
                    `}
                  >
                    {isCompleted ? (
                      <Check size={20} strokeWidth={2.5} />
                    ) : (
                      <IconComponent size={20} />
                    )}
                  </div>

                  {/* Texto del paso */}
                  <div className="mt-3 text-center">
                    <div
                      className={`
                        text-sm font-medium
                        ${isActive ? 'text-primary-900' : isCompleted ? 'text-green-900' : 'text-gray-500'}
                      `}
                    >
                      {step.titulo}
                    </div>
                    {step.descripcion && (
                      <div
                        className={`
                          text-xs mt-1 hidden sm:block
                          ${isActive ? 'text-primary-600' : isCompleted ? 'text-green-600' : 'text-gray-400'}
                        `}
                      >
                        {step.descripcion}
                      </div>
                    )}
                  </div>

                  {/* Indicador de validación */}
                  {isActive && !isCompleted && (
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <div
                        className={`
                          w-2 h-2 rounded-full animate-pulse
                          ${step.valido ? 'bg-green-400' : 'bg-amber-400'}
                        `}
                      />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Información adicional para mobile */}
      <div className="mt-4 sm:hidden">
        <div className="text-center">
          <div className="text-sm text-gray-500">
            Paso {currentStep} de {steps.length}
          </div>
          <div className="text-lg font-semibold text-gray-900 mt-1">
            {steps[currentStep - 1]?.titulo}
          </div>
          {steps[currentStep - 1]?.descripcion && (
            <div className="text-sm text-gray-600 mt-1">
              {steps[currentStep - 1].descripcion}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};