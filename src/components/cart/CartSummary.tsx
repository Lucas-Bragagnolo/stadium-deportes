import { useState } from 'react';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../utils/helpers';
import { Button } from '../ui/Button';

export const CartSummary = () => {
  const { total, itemCount } = useCartStore();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  
  // Calcular envío (gratis si es mayor a $50,000)
  const freeShippingThreshold = 50000;
  const shippingCost = total >= freeShippingThreshold ? 0 : 5000;
  
  // Total final
  const finalTotal = total + shippingCost - discount;

  const handleApplyPromo = () => {
    // Simulación de códigos promocionales
    const promoCodes: Record<string, number> = {
      'STADIUM10': total * 0.1,
      'BASQUET15': total * 0.15,
      'PRIMERA20': total * 0.2,
    };
    
    if (promoCodes[promoCode.toUpperCase()]) {
      setDiscount(promoCodes[promoCode.toUpperCase()]);
    } else {
      alert('Código promocional no válido');
    }
  };

  const handleCheckout = () => {
    // Aquí se implementaría la lógica de checkout
    alert('Redirigiendo al checkout...');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-secondary-900 mb-6">
        Resumen de compra
      </h2>

      {/* Resumen de productos */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Productos ({itemCount})</span>
          <span>{formatPrice(total)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Envío</span>
          <span className={shippingCost === 0 ? 'text-green-600 font-medium' : ''}>
            {shippingCost === 0 ? 'GRATIS' : formatPrice(shippingCost)}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Descuento aplicado</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}
        
        <hr className="border-gray-200" />
        
        <div className="flex justify-between text-lg font-semibold text-secondary-900">
          <span>Total</span>
          <span>{formatPrice(finalTotal)}</span>
        </div>
      </div>

      {/* Código promocional */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Código promocional
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="Ingresa tu código"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <Button
            variant="outline"
            onClick={handleApplyPromo}
            disabled={!promoCode.trim()}
          >
            Aplicar
          </Button>
        </div>
        
        {/* Códigos de ejemplo */}
        <div className="mt-2 text-xs text-gray-500">
          <p>Códigos disponibles: STADIUM10, BASQUET15, PRIMERA20</p>
        </div>
      </div>

      {/* Envío gratis */}
      {total < freeShippingThreshold && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center text-blue-800 mb-2">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">¡Envío gratis disponible!</span>
          </div>
          <p className="text-sm text-blue-700">
            Agrega {formatPrice(freeShippingThreshold - total)} más para obtener envío gratuito
          </p>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(total / freeShippingThreshold) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Botón de checkout */}
      <Button 
        onClick={handleCheckout}
        className="w-full mb-4"
        size="lg"
      >
        Proceder al pago
      </Button>

      {/* Información de seguridad */}
      <div className="text-center text-sm text-gray-500">
        <div className="flex items-center justify-center mb-2">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0h-2m9-5a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Compra 100% segura</span>
        </div>
        <p>Aceptamos todas las tarjetas y Mercado Pago</p>
      </div>

      {/* Garantías */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Garantía de devolución</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Productos originales</span>
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Soporte especializado</span>
          </div>
        </div>
      </div>
    </div>
  );
};