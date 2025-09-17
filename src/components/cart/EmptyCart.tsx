import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export const EmptyCart = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          {/* Icono del carrito vacío */}
          <div className="w-24 h-24 mx-auto mb-8 bg-gray-100 rounded-full flex items-center justify-center">
            <svg 
              className="w-12 h-12 text-gray-400" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m-2.4 0L7 13m0 0l-1.6 8H19M7 13v6a2 2 0 002 2h6a2 2 0 002-2v-6m-8 0V9a2 2 0 012-2h4a2 2 0 012 2v4" 
              />
            </svg>
          </div>

          {/* Título */}
          <h1 className="text-3xl font-bold text-secondary-900 mb-4">
            Tu carrito está vacío
          </h1>
          
          {/* Descripción */}
          <p className="text-xl text-secondary-600 mb-8">
            ¡Parece que aún no has agregado productos a tu carrito! Descubre nuestra increíble selección de equipamiento de básquet.
          </p>

          {/* Botones de acción */}
          <div className="space-y-4">
            <Link to="/productos">
              <Button size="lg" className="w-full sm:w-auto">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Explorar productos
              </Button>
            </Link>
            
            <div className="text-center">
              <Link 
                to="/" 
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Volver al inicio
              </Link>
            </div>
          </div>

          {/* Beneficios */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="w-12 h-12 mx-auto mb-3 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">Envío gratis</h3>
              <p className="text-sm text-secondary-600">En compras mayores a $50.000</p>
            </div>

            <div className="p-4">
              <div className="w-12 h-12 mx-auto mb-3 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">Garantía</h3>
              <p className="text-sm text-secondary-600">30 días de devolución</p>
            </div>

            <div className="p-4">
              <div className="w-12 h-12 mx-auto mb-3 bg-primary-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">Soporte</h3>
              <p className="text-sm text-secondary-600">Asesoría especializada</p>
            </div>
          </div>

          {/* Categorías populares */}
          <div className="mt-12">
            <h3 className="text-lg font-semibold text-secondary-900 mb-6">
              Categorías más populares
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <Link 
                to="/productos?category=MLA1276" 
                className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200 hover:border-primary-200"
              >
                <div className="text-3xl mb-2">🏀</div>
                <h4 className="font-medium text-secondary-900">Tableros y Aros</h4>
                <p className="text-sm text-secondary-600">Profesional y entrenamiento</p>
              </Link>
              
              <Link 
                to="/productos?category=MLA409431" 
                className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200 hover:border-primary-200"
              >
                <div className="text-3xl mb-2">⚽</div>
                <h4 className="font-medium text-secondary-900">Pelotas</h4>
                <p className="text-sm text-secondary-600">Oficiales y entrenamiento</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};