import React from 'react';
import { ChevronDown, ChevronUp, Check, Lock } from 'lucide-react';

export interface AccordionStep {
  id: string;
  numero: number;
  titulo: string;
  completado: boolean;
  habilitado: boolean;
  resumen?: string;
}

interface CheckoutAccordionProps {
  step: AccordionStep;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  onContinue?: () => void;
  showContinueButton?: boolean;
  continueDisabled?: boolean;
  continueLabel?: string;
}

export const CheckoutAccordion: React.FC<CheckoutAccordionProps> = ({
  step,
  isOpen,
  onToggle,
  children,
  onContinue,
  showContinueButton = true,
  continueDisabled = false,
  continueLabel = 'Continuar'
}) => {
  const handleHeaderClick = () => {
    if (step.habilitado) {
      onToggle();
    }
  };

  return (
    <div 
      className={`
        bg-white rounded-xl shadow-sm border transition-all duration-300
        ${isOpen ? 'border-primary-300 ring-2 ring-primary-100' : 'border-gray-200'}
        ${!step.habilitado ? 'opacity-60' : ''}
      `}
    >
      {/* Header del acordeón */}
      <button
        type="button"
        onClick={handleHeaderClick}
        disabled={!step.habilitado}
        className={`
          w-full px-6 py-4 lg:py-5 flex items-center justify-between
          ${step.habilitado ? 'cursor-pointer hover:bg-gray-50' : 'cursor-not-allowed'}
          transition-colors duration-200 rounded-xl
        `}
      >
        <div className="flex items-center space-x-4">
          {/* Número/Estado del paso */}
          <div 
            className={`
              flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm
              transition-all duration-300
              ${step.completado 
                ? 'bg-green-500 text-white' 
                : step.habilitado 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-200 text-gray-500'
              }
            `}
          >
            {step.completado ? (
              <Check className="w-5 h-5" />
            ) : !step.habilitado ? (
              <Lock className="w-4 h-4" />
            ) : (
              step.numero
            )}
          </div>

          {/* Título y resumen */}
          <div className="text-left">
            <h2 className={`
              text-lg lg:text-xl font-bold
              ${step.completado ? 'text-green-700' : step.habilitado ? 'text-gray-900' : 'text-gray-400'}
            `}>
              {step.titulo}
            </h2>
            {step.completado && step.resumen && !isOpen && (
              <p className="text-sm text-gray-600 mt-0.5">
                {step.resumen}
              </p>
            )}
          </div>
        </div>

        {/* Icono de expandir/colapsar */}
        <div className="flex items-center space-x-2">
          {step.completado && !isOpen && (
            <span className="text-sm text-primary-600 font-medium hidden sm:block">
              Editar
            </span>
          )}
          {step.habilitado && (
            <div className={`
              p-1 rounded-full transition-colors duration-200
              ${isOpen ? 'bg-primary-100' : 'bg-gray-100'}
            `}>
              {isOpen ? (
                <ChevronUp className={`w-5 h-5 ${isOpen ? 'text-primary-600' : 'text-gray-500'}`} />
              ) : (
                <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-primary-600' : 'text-gray-500'}`} />
              )}
            </div>
          )}
        </div>
      </button>

      {/* Contenido del acordeón */}
      <div 
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <div className="px-6 pb-6 lg:px-8 lg:pb-8 pt-2">
          {children}

          {/* Botón continuar */}
          {showContinueButton && onContinue && (
            <div className="mt-6 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={onContinue}
                disabled={continueDisabled}
                className={`
                  w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-white
                  transition-all duration-200 flex items-center justify-center space-x-2
                  ${continueDisabled 
                    ? 'bg-gray-300 cursor-not-allowed' 
                    : 'bg-primary-600 hover:bg-primary-700 shadow-md hover:shadow-lg'
                  }
                `}
              >
                <span>{continueLabel}</span>
                <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
