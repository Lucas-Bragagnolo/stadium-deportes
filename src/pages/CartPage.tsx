import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { CartItemComponent } from '../components/cart/CartItemComponent';
import { CartSummary } from '../components/cart/CartSummary';
import { EmptyCart } from '../components/cart/EmptyCart';
import { Button } from '../components/ui/Button';

export const CartPage = () => {
  const { items, itemCount } = useCartStore();

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-2">
            Tu Carrito de Compras
          </h1>
          <p className="text-secondary-600">
            {itemCount} {itemCount === 1 ? 'producto' : 'productos'} en tu carrito
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-secondary-900">
                  Productos en tu carrito
                </h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {items.map((item) => (
                  <CartItemComponent 
                    key={`${item.id}-${item.variationId || 'default'}`}
                    item={item} 
                  />
                ))}
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <Link to="/productos" className="flex-1">
                <Button variant="outline" className="w-full">
                  Seguir comprando
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                onClick={() => useCartStore.getState().clearCart()}
                className="text-red-600 border-red-300 hover:bg-red-50"
              >
                Vaciar carrito
              </Button>
            </div>
          </div>

          {/* Resumen de compra */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <CartSummary />
            </div>
          </div>
        </div>

        {/* Productos recomendados */}
        <div className="mt-16">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-secondary-900 mb-4">
              También te podría interesar
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Aquí irían productos recomendados */}
              <div className="text-center text-gray-500 col-span-2 md:col-span-4 py-8">
                <p>Productos recomendados próximamente...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};