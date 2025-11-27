import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  X, 
  User
} from 'lucide-react';
import logo from '../../assets/logo.jpg';
import { BadgeCarrito, MiniCarrito } from '../carrito/MiniCarrito';
import { DEPORTES } from '../../utils/constants';

export const Header = () => {
  const [showCategoriesMenu, setShowCategoriesMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showMiniCarrito, setShowMiniCarrito] = useState(false);

  const handleCategoryClick = () => {
    // Solo cerrar menus, sin navegación
    setShowCategoriesMenu(false);
    setSidebarOpen(false);
  };

  return (
    <header className="bg-white shadow-lg border-b border-secondary-200 sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-secondary-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <span>📞 +54 11 1234-5678</span>
              <span>📧 info@stadiumdeportes.com</span>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span>🚚 Envío gratis en compras superiores a $50.000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-1">
        <div className="flex items-center justify-between">
          {/* Logo y toggle menu móvil */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-secondary-100 transition-colors"
              aria-label="Abrir menú"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity" >

              <div>
                <img src={logo} alt="Stadium deportes" className="h-16 w-auto" />
              </div>
            </Link>
          </div>

          {/* Barra de búsqueda decorativa */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="flex w-full">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Buscar productos de básquet..."
                  className="w-full px-4 py-3 pr-12 border border-secondary-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  disabled
                />
                <div className="absolute right-0 top-0 h-full px-4 text-secondary-500 flex items-center">
                  <Search size={20} />
                </div>
              </div>
              <div className="bg-primary-500 text-white px-6 py-3 rounded-r-lg font-semibold flex items-center">
                Buscar
              </div>
            </div>
          </div>

          {/* Acciones del usuario */}
          <div className="flex items-center space-x-2">
            {/* Botón de búsqueda móvil */}
            <div className="md:hidden p-2 text-secondary-700 transition-colors">
              <Search size={24} />
            </div>

            {/* Carrito funcional */}
            <div className="relative">
              <BadgeCarrito 
                onClick={() => setShowMiniCarrito(!showMiniCarrito)} 
                className="p-2 text-secondary-700 hover:text-primary-600 transition-colors cursor-pointer"
              />
              <MiniCarrito 
                isOpen={showMiniCarrito}
                onClose={() => setShowMiniCarrito(false)}
              />
            </div>

            {/* Usuario decorativo */}
            <div className="relative p-2 text-secondary-700 transition-colors flex items-center">
              <User size={24} />
              <span className="hidden md:block font-semibold ml-2"></span>
            </div>
          </div>
        </div>

        {/* Barra de búsqueda móvil decorativa - oculta por defecto */}
        <div className="md:hidden hidden">
          <div className="p-4 bg-secondary-50 border-t border-secondary-200">
            <div className="flex">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  className="w-full px-4 py-2 pr-10 border border-secondary-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  disabled
                />
                <div className="absolute right-0 top-0 h-full px-3 text-secondary-500 flex items-center">
                  <X size={18} />
                </div>
              </div>
              <div className="bg-primary-500 text-white px-4 py-2 rounded-r-lg flex items-center">
                Buscar
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <nav className="bg-secondary-800 text-white">
        <div className="container mx-auto px-4">
          <div className="hidden lg:flex items-center justify-center space-x-8 py-3">
            <Link
              to="/"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Inicio
            </Link>
            
            {/* Categorías dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowCategoriesMenu(!showCategoriesMenu)}
                className="hover:text-primary-400 transition-colors font-medium flex items-center space-x-1"
              >
                <span>Deportes</span>
                <svg 
                  className={`w-4 h-4 transition-transform ${showCategoriesMenu ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7" />
                </svg>
              </button>

              {showCategoriesMenu && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-secondary-200 py-2 z-50">
                  {DEPORTES.map((category) => (
                    <Link
                      key={category.id}
                      to={`/productos?deportes=${category.name}`}
                      onClick={handleCategoryClick}
                      className="w-full text-left px-4 py-2 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 transition-colors flex items-center space-x-3"
                    >
                      <span className="text-xl text-primary-500">{category.icon}</span>
                      <div className="font-medium">{category.name}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/equipamiento-profesional"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Equipamiento Profesional
            </Link>

            <Link
              to="/pisos-deportivos"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Pisos Deportivos
            </Link>

            <Link
              to="/servicios"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Servicios
            </Link>

            <Link
              to="/novedades"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Novedades
            </Link>
            
            <Link
              to="/nosotros"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Nosotros
            </Link>
            
            <Link
              to="/contacto"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Contacto
            </Link>
          </div>
        </div>
      </nav>

      {/* Sidebar móvil */}
      <div className={`lg:hidden fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header del sidebar */}
        <div className="flex items-center justify-between p-4 border-b border-secondary-200 bg-primary-50">
          <div className="flex items-center space-x-3">
            <img src={logo} alt="Stadium deportes" className="h-10 w-auto" />
            <span className="font-semibold text-secondary-900">Menú</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 hover:bg-primary-100 rounded-full transition-colors"
            aria-label="Cerrar menú"
          >
            <X size={24} className="text-secondary-600" />
          </button>
        </div>

        {/* Contenido del sidebar */}
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Navegación principal */}
          <div className="p-4">
            <nav className="space-y-4">
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Inicio
              </Link>

              {/* Categorías */}
              <div>
                <div className="py-2 px-3 text-secondary-900 font-semibold">
                  Categorías
                </div>
                <div className="ml-4 space-y-2">
                  {DEPORTES.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryClick()}
                      className="w-full text-left py-2 px-3 text-secondary-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors"
                    >
                      <div className="font-medium">{category.name}</div>
                      
                    </button>
                  ))}
                </div>
              </div>

              <Link
                to="/equipamiento-profesional"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Equipamiento Profesional
              </Link>

              <Link
                to="/pisos-deportivos"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Pisos Deportivos
              </Link>

              <Link
                to="/servicios"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Servicios
              </Link>

              <Link
                to="/novedades"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Novedades
              </Link>

              <Link
                to="/nosotros"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Nosotros
              </Link>

              <Link
                to="/contacto"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Contacto
              </Link>
            </nav>
          </div>

          {/* Búsqueda móvil en sidebar - decorativa */}
          <div className="p-4 border-t border-secondary-200">
            <h3 className="font-semibold text-secondary-900 mb-3">Buscar Productos</h3>
            <div className="flex">
              <input
                type="text"
                placeholder="Buscar productos..."
                className="flex-1 px-3 py-2 border border-secondary-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled
              />
              <div className="bg-primary-500 text-white px-4 py-2 rounded-r-lg flex items-center">
                <Search size={18} />
              </div>
            </div>
          </div>

          {/* Usuario decorativo en sidebar */}
          <div className="mt-auto p-4 border-t border-secondary-200 bg-secondary-50">
            <div className="flex items-center justify-center space-x-2 bg-primary-500 text-white py-3 px-4 rounded-lg font-semibold w-full">
              <User size={20} />
              <span>Usuario</span>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay para sidebar móvil */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Click away para cerrar menu de categorías */}
      {showCategoriesMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowCategoriesMenu(false);
          }}
        />
      )}

      {/* Click away para cerrar mini carrito */}
      {showMiniCarrito && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowMiniCarrito(false);
          }}
        />
      )}
    </header>
  );
};