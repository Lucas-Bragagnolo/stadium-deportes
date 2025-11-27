import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface QuantitySelectorProps {
  maxQuantity: number;
  initialQuantity?: number;
  onQuantityChange: (quantity: number) => void;
  disabled?: boolean;
  className?: string;
}

export const QuantitySelector = ({
  maxQuantity,
  initialQuantity = 1,
  onQuantityChange,
  disabled = false,
  className = ''
}: QuantitySelectorProps) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  useEffect(() => {
    setQuantity(Math.min(initialQuantity, maxQuantity));
  }, [initialQuantity, maxQuantity]);

  const handleQuantityChange = (newQuantity: number) => {
    const validQuantity = Math.max(1, Math.min(newQuantity, maxQuantity));
    setQuantity(validQuantity);
    onQuantityChange(validQuantity);
  };

  const increment = () => {
    if (quantity < maxQuantity && !disabled) {
      handleQuantityChange(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1 && !disabled) {
      handleQuantityChange(quantity - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      handleQuantityChange(value);
    }
  };

  const canDecrement = quantity > 1 && !disabled;
  const canIncrement = quantity < maxQuantity && !disabled;

  if (maxQuantity === 0) {
    return (
      <div className={`${className}`}>
        <div className="text-center p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-medium text-sm">Sin stock disponible</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Label */}
      <div className="flex items-center justify-between">
        <label htmlFor="quantity" className="text-base font-medium text-secondary-900">
          Cantidad
        </label>
        <span className="text-xs text-secondary-600">
          Máximo: {maxQuantity} unidades
        </span>
      </div>

      {/* Selector de cantidad */}
      <div className="flex items-center border border-secondary-300 rounded-lg bg-white w-fit">
        <input
          id="quantity"
          type="number"
          min="1"
          max={maxQuantity}
          value={quantity}
          onChange={handleInputChange}
          disabled={disabled}
          className={`
            w-12 h-9 text-center text-base font-medium border-0 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 appearance-none
            ${disabled ? 'bg-secondary-50 text-secondary-500 cursor-not-allowed' : 'bg-white text-secondary-900'}
          `}
          style={{ MozAppearance: 'textfield' }}
        />
        <div className="flex flex-col divide-y divide-secondary-200 border-l border-secondary-200">
          <button
            type="button"
            onClick={increment}
            disabled={!canIncrement}
            className={`flex items-center justify-center w-8 h-4 transition-colors duration-200
              ${canIncrement ? 'text-secondary-700 hover:bg-secondary-100 active:bg-secondary-200' : 'text-secondary-400 cursor-not-allowed bg-secondary-50'}`}
            aria-label="Aumentar cantidad"
            tabIndex={-1}
          >
            <ChevronUp size={14} />
          </button>
          <button
            type="button"
            onClick={decrement}
            disabled={!canDecrement}
            className={`flex items-center justify-center w-8 h-4 transition-colors duration-200
              ${canDecrement ? 'text-secondary-700 hover:bg-secondary-100 active:bg-secondary-200' : 'text-secondary-400 cursor-not-allowed bg-secondary-50'}`}
            aria-label="Disminuir cantidad"
            tabIndex={-1}
          >
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Información adicional */}
      <div className="space-y-1.5 text-xs">
        {quantity === maxQuantity && maxQuantity > 1 && (
          <p className="text-orange-600 font-medium">
            Has alcanzado el máximo disponible
          </p>
        )}
        
        {maxQuantity <= 5 && maxQuantity > 0 && (
          <p className="text-orange-600">
            ¡Solo quedan {maxQuantity} unidades disponibles!
          </p>
        )}

        {quantity > 1 && (
          <div className="flex items-center justify-between text-secondary-600">
            <span>Subtotal:</span>
            <span className="font-medium">{quantity} unidades</span>
          </div>
        )}
      </div>

      {/* Controles rápidos para cantidades mayores */}
      {maxQuantity >= 5 && (
        <div className="flex items-center space-x-1.5">
          <span className="text-xs text-secondary-600">Cantidad rápida:</span>
          {[5, 10, maxQuantity].filter((num, index, arr) => 
            num <= maxQuantity && arr.indexOf(num) === index && num !== quantity
          ).map((num) => (
            <button
              key={num}
              onClick={() => handleQuantityChange(num)}
              disabled={disabled}
              className="px-1.5 py-0.5 text-xs border border-secondary-300 rounded hover:bg-secondary-100 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {num}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};