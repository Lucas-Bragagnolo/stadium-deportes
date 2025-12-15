import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  X, 
  User
} from 'lucide-react';
import logo from '../../assets/logo.jpg';
import { BadgeCarrito, MiniCarrito } from '../carrito/MiniCarrito';
import { useDeportes } from '../../hooks/useDeportes';
import { SearchBar } from './SearchBar';
import { getBackendImageUrl } from '../../utils/helpers';
import type { DeporteInfo } from '../../types/api';

export const Header = () => {
  const [showCategoriesMenu, setShowCategoriesMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showMiniCarrito, setShowMiniCarrito] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [topBarIndex, setTopBarIndex] = useState(0);

  // Obtener solo deportes principales desde la API
  const { deportesPrincipales } = useDeportes();

  const topBarMessages = [
    { icon: '📞', text: '+54 11 1234-5678' },
    { icon: '📧', text: 'info@stadiumdeportes.com' },
    { icon: '🚚', text: 'Envío gratis en compras +$50.000' },
  ];

  // Rotación automática del top bar
  useEffect(() => {
    const interval = setInterval(() => {
      setTopBarIndex((prev) => (prev + 1) % topBarMessages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleCategoryClick = () => {
    // Solo cerrar menus, sin navegación
    setShowCategoriesMenu(false);
    setSidebarOpen(false);
  };

  return (
    <header className="bg-white shadow-lg border-b border-secondary-200 sticky top-0 z-50">
      {/* Top bar con mensajes rotativos */}
      <div className="bg-secondary-900 text-white py-2 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center text-sm h-5 relative">
            {topBarMessages.map((msg, index) => (
              <span
                key={index}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-in-out ${
                  index === topBarIndex 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 -translate-y-full'
                }`}
              >
                <span className="mr-2">{msg.icon}</span>
                <span>{msg.text}</span>
              </span>
            ))}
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

          {/* Barra de búsqueda funcional */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <SearchBar 
              placeholder="Buscar productos y equipamiento..." 
              className="w-full"
            />
          </div>

          {/* Acciones del usuario */}
          <div className="flex items-center space-x-2">
            {/* Botón de búsqueda móvil */}
            <button 
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="md:hidden p-2 text-secondary-700 hover:text-primary-600 transition-colors"
              aria-label="Buscar"
            >
              {showMobileSearch ? <X size={24} /> : <Search size={24} />}
            </button>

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

        {/* Barra de búsqueda móvil funcional */}
        {showMobileSearch && (
          <div className="md:hidden animate-fadeIn">
            <div className="p-4 bg-secondary-50 border-t border-secondary-200">
              <SearchBar 
                placeholder="Buscar productos y equipamiento..." 
                isMobile={true}
                onClose={() => setShowMobileSearch(false)}
              />
            </div>
          </div>
        )}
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
                  {/* Deportes principales */}
                  {deportesPrincipales.map((deporte: DeporteInfo) => {
                    const imagenUrl = getBackendImageUrl(deporte.imagen);
                    return (
                      <Link
                        key={deporte.id}
                        to={`/productos?deportes=${deporte.nombre}`}
                        onClick={handleCategoryClick}
                        className="w-full text-left px-4 py-2 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 transition-colors flex items-center space-x-3"
                      >
                        {imagenUrl && (
                          <img 
                            src={imagenUrl} 
                            alt={deporte.nombre} 
                            className="w-6 h-6 rounded object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        )}
                        <div className="font-medium">{deporte.nombre}</div>
                      </Link>
                    );
                  })}
                  
                  {/* Separador */}
                  <div className="border-t border-secondary-200 my-2" />
                  
                  {/* Más deportes */}
                  <Link
                    to="/productos"
                    onClick={handleCategoryClick}
                    className="w-full text-left px-4 py-2 text-primary-600 hover:bg-primary-50 transition-colors flex items-center space-x-3 font-semibold"
                  >
                    <span className="w-6 h-6 rounded bg-primary-100 flex items-center justify-center text-primary-600 text-sm">+</span>
                    <div>Más deportes</div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/productos"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Tienda
            </Link>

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
              to="/tableros-marcadores"
              className="hover:text-primary-400 transition-colors font-medium"
            >
              Tableros Marcadores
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

              <Link
                to="/productos"
                onClick={() => setSidebarOpen(false)}
                className="block py-2 px-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors font-medium"
              >
                Tienda
              </Link>

              {/* Categorías */}
              <div>
                <div className="py-2 px-3 text-secondary-900 font-semibold">
                  Deportes
                </div>
                <div className="ml-4 space-y-2">
                  {/* Deportes principales */}
                  {deportesPrincipales.map((deporte: DeporteInfo) => {
                    const imagenUrl = getBackendImageUrl(deporte.imagen);
                    return (
                      <Link
                        key={deporte.id}
                        to={`/productos?deportes=${deporte.nombre}`}
                        onClick={() => setSidebarOpen(false)}
                        className="w-full block py-2 px-3 text-secondary-600 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors"
                      >
                        <div className="flex items-center space-x-2">
                          {imagenUrl && (
                            <img 
                              src={imagenUrl} 
                              alt={deporte.nombre} 
                              className="w-5 h-5 rounded object-cover"
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                          )}
                          <span className="font-medium">{deporte.nombre}</span>
                        </div>
                      </Link>
                    );
                  })}
                  
                  {/* Más deportes */}
                  <Link
                    to="/productos"
                    onClick={() => setSidebarOpen(false)}
                    className="w-full block py-2 px-3 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded bg-primary-100 flex items-center justify-center text-primary-600 text-xs font-bold">+</span>
                      <span className="font-semibold">Más deportes</span>
                    </div>
                  </Link>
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

          {/* Búsqueda móvil en sidebar - funcional */}
          <div className="p-4 border-t border-secondary-200">
            <h3 className="font-semibold text-secondary-900 mb-3">Buscar Productos</h3>
            <SearchBar 
              placeholder="Buscar productos..." 
              isMobile={true}
              onClose={() => setSidebarOpen(false)}
            />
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