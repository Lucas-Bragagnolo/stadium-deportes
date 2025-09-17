import { useState } from 'react';
import type { CartItem } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../utils/helpers';

interface CartItemComponentProps {
  item: CartItem;
}

export const CartItemComponent = ({ item }: CartItemComponentProps) => {
  const { updateQuantity, removeItem } = useCartStore();
  const [quantity, setQuantity] = useState(item.quantity);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    if (newQuantity > item.availableQuantity) return;
    
    setQuantity(newQuantity);
    updateQuantity(item.id, newQuantity, item.variationId);
  };

  const handleRemove = () => {
    removeItem(item.id, item.variationId);
  };

  return (
    <div className="p-6 hover:bg-gray-50 transition-colors">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Imagen del producto */}
        <div className="flex-shrink-0">
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-24 h-24 object-cover rounded-lg border border-gray-200"
          />
        </div>

        {/* Información del producto */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-secondary-900 mb-1 line-clamp-2">
            {item.title}
          </h3>
          
          {/* Atributos (variaciones) */}
          {item.attributes && item.attributes.length > 0 && (
            <div className="mb-2">
              {item.attributes.map((attr, index) => (
                <span 
                  key={index}
                  className="inline-block text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded mr-2 mb-1"
                >
                  {attr.name}: {attr.value}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Precio */}
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary-600">
                {formatPrice(item.price)}
              </span>
              <span className="text-sm text-gray-500">
                c/u
              </span>
            </div>

            {/* Controles de cantidad */}
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                  className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const newQty = parseInt(e.target.value) || 1;
                    handleQuantityChange(newQty);
                  }}
                  min="1"
                  max={item.availableQuantity}
                  className="w-16 text-center border-0 focus:ring-0 py-2"
                />
                
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= item.availableQuantity}
                  className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>

              {/* Botón eliminar */}
              <button
                onClick={handleRemove}
                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                title="Eliminar del carrito"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Subtotal */}
          <div className="mt-3 text-right">
            <span className="text-lg font-semibold text-secondary-900">
              Subtotal: {formatPrice(item.price * item.quantity)}
            </span>
          </div>

          {/* Stock disponible */}
          {item.availableQuantity <= 5 && (
            <div className="mt-2">
              <span className="text-sm text-orange-600 bg-orange-50 px-2 py-1 rounded">
                ⚠️ Solo quedan {item.availableQuantity} unidades
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};