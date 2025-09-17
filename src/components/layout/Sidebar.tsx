import { Link, useLocation } from 'react-router-dom';
import { X, Home, Package, Quote, Info, Phone, User } from 'lucide-react';
import { useGlobalStore } from '../../store/globalStore';
import { useAuth } from '../../context/AuthContext';
import { BASKETBALL_CATEGORIES } from '../../utils/constants';

export const Sidebar = () => {
  const location = useLocation();
  const { setSidebarOpen } = useGlobalStore();
  const { isAuthenticated, user } = useAuth();

  const closeSidebar = () => setSidebarOpen(false);

  const isActiveLink = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const linkClassName = (path: string) => `
    flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
    ${isActiveLink(path) 
      ? 'bg-primary-100 text-primary-700 border-r-4 border-primary-500' 
      : 'text-secondary-700 hover:bg-secondary-100'
    }
  `;

  return (
    <div className="w-full h-full bg-white shadow-lg lg:shadow-none border-r border-secondary-200">
      {/* Header del sidebar */}
      <div className="flex items-center justify-between p-4 border-b border-secondary-200 lg:hidden">
        <h2 className="text-lg font-semibold text-secondary-900">Menú</h2>
        <button
          onClick={closeSidebar}
          className="p-2 rounded-lg hover:bg-secondary-100 transition-colors"
          aria-label="Cerrar menú"
        >
          <X size={20} />
        </button>
      </div>

      {/* Contenido del sidebar */}
      <nav className="p-4 space-y-2">
        {/* Enlaces principales */}
        <div className="space-y-1">
          <Link
            to="/"
            onClick={closeSidebar}
            className={linkClassName('/')}
          >
            <Home size={20} />
            <span>Inicio</span>
          </Link>

          <Link
            to="/productos"
            onClick={closeSidebar}
            className={linkClassName('/productos')}
          >
            <Package size={20} />
            <span>Todos los Productos</span>
          </Link>
        </div>

        {/* Categorías */}
        <div className="pt-4">
          <h3 className="text-sm font-semibold text-secondary-500 uppercase tracking-wider mb-2 px-4">
            Categorías
          </h3>
          <div className="space-y-1">
            {BASKETBALL_CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/productos/${category.slug}`}
                onClick={closeSidebar}
                className={linkClassName(`/productos/${category.slug}`)}
              >
                <span className="text-lg">{category.icon}</span>
                <div>
                  <div className="font-medium">{category.name}</div>
                  <div className="text-xs text-secondary-500">{category.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Servicios */}
        <div className="pt-4">
          <h3 className="text-sm font-semibold text-secondary-500 uppercase tracking-wider mb-2 px-4">
            Servicios
          </h3>
          <div className="space-y-1">
            <Link
              to="/cotizaciones"
              onClick={closeSidebar}
              className={linkClassName('/cotizaciones')}
            >
              <Quote size={20} />
              <span>Cotizaciones</span>
            </Link>
          </div>
        </div>

        {/* Información */}
        <div className="pt-4">
          <h3 className="text-sm font-semibold text-secondary-500 uppercase tracking-wider mb-2 px-4">
            Información
          </h3>
          <div className="space-y-1">
            <Link
              to="/nosotros"
              onClick={closeSidebar}
              className={linkClassName('/nosotros')}
            >
              <Info size={20} />
              <span>Acerca de Nosotros</span>
            </Link>

            <Link
              to="/contacto"
              onClick={closeSidebar}
              className={linkClassName('/contacto')}
            >
              <Phone size={20} />
              <span>Contacto</span>
            </Link>
          </div>
        </div>

        {/* Área de usuario */}
        {isAuthenticated && user && (
          <div className="pt-4 border-t border-secondary-200">
            <h3 className="text-sm font-semibold text-secondary-500 uppercase tracking-wider mb-2 px-4">
              Mi Cuenta
            </h3>
            <div className="space-y-1">
              <Link
                to="/perfil"
                onClick={closeSidebar}
                className={linkClassName('/perfil')}
              >
                <User size={20} />
                <span>Mi Perfil</span>
              </Link>

              <Link
                to="/pedidos"
                onClick={closeSidebar}
                className={linkClassName('/pedidos')}
              >
                <Package size={20} />
                <span>Mis Pedidos</span>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Footer del sidebar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-secondary-200 bg-secondary-50">
        <div className="text-center text-sm text-secondary-600">
          <p className="font-semibold">Stadium Claudia</p>
          <p>Equipamiento de Básquet</p>
        </div>
      </div>
    </div>
  );
};