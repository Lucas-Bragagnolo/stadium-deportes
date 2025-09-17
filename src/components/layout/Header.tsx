import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  User,
  LogOut,
  Zap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCartStore } from '../../store/cartStore';
import { useGlobalStore } from '../../store/globalStore';
import { BASKETBALL_CATEGORIES } from '../../utils/constants';

export const Header = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCartStore();
  const { searchQuery, setSearchQuery, sidebarOpen, setSidebarOpen } = useGlobalStore();
  
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCategoriesMenu, setShowCategoriesMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/productos?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleCategoryClick = (categorySlug: string) => {
    navigate(`/productos/${categorySlug}`);
    setShowCategoriesMenu(false);
  };

  return (
    <header className="bg-white shadow-lg border-b border-secondary-200 sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-secondary-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <span>📞 +54 11 1234-5678</span>
              <span>📧 info@stadiumclaudia.com</span>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span>🚚 Envío gratis en compras superiores a $50.000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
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
            
            <Link 
              to="/" 
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <div className="bg-primary-500 text-white p-2 rounded-lg">
                <Zap size={32} />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-secondary-900">
                  Stadium Claudia
                </h1>
                <p className="text-sm text-secondary-600">
                  Equipamiento de Básquet
                </p>
              </div>
            </Link>
          </div>

          {/* Barra de búsqueda */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="flex w-full">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar productos de básquet..."
                  className="w-full px-4 py-3 pr-12 border border-secondary-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 h-full px-4 text-secondary-500 hover:text-primary-500 transition-colors"
                  aria-label="Buscar"
                >
                  <Search size={20} />
                </button>
              </div>
              <button
                type="submit"
                className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-r-lg transition-colors font-semibold"
              >
                Buscar
              </button>
            </form>
          </div>

          {/* Acciones del usuario */}
          <div className="flex items-center space-x-4">
            {/* Carrito */}
            <Link
              to="/carrito"
              className="relative p-2 text-secondary-700 hover:text-primary-500 transition-colors"
              aria-label={`Carrito de compras (${itemCount} productos)`}
            >
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-bounce-soft">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* Usuario / Login */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-secondary-100 transition-colors"
                  aria-label="Menú de usuario"
                >
                  <User size={24} className="text-secondary-700" />
                  <span className="hidden md:block text-secondary-700 font-medium">
                    {user.first_name || user.nickname}
                  </span>
                </button>

                {/* Dropdown menu */}
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-secondary-200 py-1 z-50">
                    <Link
                      to="/perfil"
                      className="block px-4 py-2 text-secondary-700 hover:bg-secondary-100 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Mi Perfil
                    </Link>
                    <Link
                      to="/pedidos"
                      className="block px-4 py-2 text-secondary-700 hover:bg-secondary-100 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      Mis Pedidos
                    </Link>
                    <hr className="my-1 border-secondary-200" />
                    <button
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-2"
                    >
                      <LogOut size={16} />
                      <span>Cerrar Sesión</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors font-semibold"
              >
                <User size={20} />
                <span className="hidden md:block">Iniciar Sesión</span>
              </Link>
            )}
          </div>
        </div>

        {/* Barra de búsqueda móvil */}
        <div className="md:hidden mt-4">
          <form onSubmit={handleSearch} className="flex">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar productos..."
                className="w-full px-4 py-2 pr-10 border border-secondary-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-3 text-secondary-500"
                aria-label="Buscar"
              >
                <Search size={18} />
              </button>
            </div>
            <button
              type="submit"
              className="bg-primary-500 text-white px-4 py-2 rounded-r-lg"
            >
              Buscar
            </button>
          </form>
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
                <span>Categorías</span>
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
                  {BASKETBALL_CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryClick(category.slug)}
                      className="w-full text-left px-4 py-2 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 transition-colors flex items-center space-x-3"
                    >
                      <span className="text-lg">{category.icon}</span>
                      <div>
                        <div className="font-medium">{category.name}</div>
                        <div className="text-sm text-secondary-500">{category.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/cotizaciones"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Cotizaciones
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

      {/* Click away para cerrar menus */}
      {(showUserMenu || showCategoriesMenu) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setShowUserMenu(false);
            setShowCategoriesMenu(false);
          }}
        />
      )}
    </header>
  );
};