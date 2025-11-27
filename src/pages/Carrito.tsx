import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  ArrowLeft, 
  Trash2, 
  Package, 
  Heart,
  Star,
  TrendingUp
} from 'lucide-react';

import { useCarrito } from '../context/CarritoContext';
import { ItemCarritoComponent } from '../components/carrito/ItemCarrito';
import { ResumenPedido } from '../components/carrito/ResumenPedido';
import { ProductCard } from '../components/ui/ProductCard';
import { Loader } from '../components/ui/Loader';
import { productosMock } from '../data/productosMock';
import { 
  formatearPrecio, 
  obtenerProductosRelacionados 
} from '../utils/formatters';

export const Carrito: React.FC = () => {
  const navigate = useNavigate();
  const { 
    items, 
    isLoading, 
    vaciarCarrito, 
    obtenerCantidadItems,
    obtenerTotal 
  } = useCarrito();

  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  // Calcular productos relacionados basándose en los items del carrito
  const productosRelacionados = useMemo(() => {
    if (items.length === 0) return [];
    
    // Obtener productos relacionados basándose en el primer item del carrito
    const primerProducto = items[0].producto;
    return obtenerProductosRelacionados(primerProducto, productosMock, 4);
  }, [items]);

  // Productos destacados para mostrar cuando el carrito está vacío
  const productosDestacados = useMemo(() => {
    return productosMock
      .filter(p => p.destacado && p.estaActivo)
      .slice(0, 4);
  }, []);

  const handleVaciarCarrito = async () => {
    if (showConfirmClear) {
      setIsClearing(true);
      // Simular delay para UX
      setTimeout(() => {
        vaciarCarrito();
        setShowConfirmClear(false);
        setIsClearing(false);
      }, 500);
    } else {
      setShowConfirmClear(true);
      // Auto-cancelar confirmación después de 5 segundos
      setTimeout(() => setShowConfirmClear(false), 5000);
    }
  };

  const handleCheckout = () => {
    // Aquí iría la lógica de checkout real
    navigate('/checkout');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  // Estado: Carrito vacío
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <Link to="/" className="hover:text-primary-600 transition-colors">
              Inicio
            </Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">Carrito</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Tu carrito está vacío
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              ¡No te preocupes! Tenemos una gran variedad de productos deportivos esperándote.
            </p>
            <Link
              to="/productos"
              className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-700 transition-colors"
            >
              <Package className="w-5 h-5" />
              Explorar productos
            </Link>
          </div>

          {/* Productos destacados */}
          {productosDestacados.length > 0 && (
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
                  <Star className="w-6 h-6 text-yellow-500" />
                  Productos destacados
                </h2>
                <p className="text-gray-600">
                  Descubre nuestros productos más populares
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {productosDestacados.map(producto => (
                  <ProductCard 
                    key={producto.id} 
                    product={producto}
                    className="transform hover:scale-105 transition-transform duration-200"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Estado: Carrito con productos
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link to="/" className="hover:text-primary-600 transition-colors">
            Inicio
          </Link>
          <span>›</span>
          <span className="text-gray-900 font-medium">Carrito</span>
        </nav>

        {/* Header del carrito */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Carrito de compras
            </h1>
            <p className="text-gray-600">
              {obtenerCantidadItems()} {obtenerCantidadItems() === 1 ? 'producto' : 'productos'} • Total: {formatearPrecio(obtenerTotal())}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Seguir comprando
            </button>
            
            <button
              onClick={handleVaciarCarrito}
              disabled={isClearing}
              className={`
                flex items-center gap-2 px-4 py-2 font-medium rounded-lg transition-all duration-200
                ${showConfirmClear 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'text-red-600 border border-red-300 hover:bg-red-50'
                }
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              <Trash2 className="w-4 h-4" />
              {isClearing ? 'Vaciando...' : showConfirmClear ? 'Confirmar vaciado' : 'Vaciar carrito'}
            </button>
          </div>
        </div>

        {/* Layout principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <ItemCarritoComponent 
                key={`${item.productoId}-${item.varianteId || 'default'}`}
                item={item}
                className={`
                  transform transition-all duration-300 ease-in-out
                  ${index === 0 ? 'animate-fade-in' : ''}
                `}
              />
            ))}
          </div>

          {/* Resumen del pedido */}
          <div className="lg:col-span-1">
            <ResumenPedido onCheckout={handleCheckout} />
          </div>
        </div>

        {/* Productos relacionados */}
        {productosRelacionados.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary-600" />
                También te puede interesar
              </h2>
              <p className="text-gray-600">
                Productos relacionados con tu selección
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productosRelacionados.map(producto => (
                <ProductCard 
                  key={producto.id} 
                  product={producto}
                  className="transform hover:scale-105 transition-transform duration-200"
                />
              ))}
            </div>
          </div>
        )}

        {/* CTA adicional */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Package className="w-4 h-4" />
              <span>Envío gratis en compras superiores a $100.000</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span>Garantía en todos los productos</span>
            </div>
          </div>
        </div>

        {/* Mensaje de confirmación para vaciar carrito */}
        {showConfirmClear && (
          <div className="fixed bottom-4 right-4 bg-amber-100 border border-amber-200 rounded-lg p-4 shadow-lg z-50 max-w-sm">
            <div className="flex items-start gap-3">
              <Trash2 className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800">
                  ¿Vaciar carrito?
                </p>
                <p className="text-xs text-amber-700 mt-1">
                  Haz click nuevamente en "Vaciar carrito" para confirmar. Esta acción no se puede deshacer.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};