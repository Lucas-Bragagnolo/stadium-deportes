import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter,
  Zap,
  CreditCard,
  Truck,
  Shield
} from 'lucide-react';
import { APP_CONFIG, BASKETBALL_CATEGORIES } from '../../utils/constants';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-900 text-white">
      {/* Sección principal del footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Información de la empresa */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-500 p-2 rounded-lg">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">Stadium Claudia</h3>
                <p className="text-secondary-300 text-sm">Equipamiento de Básquet</p>
              </div>
            </div>
            <p className="text-secondary-300 leading-relaxed">
              Tu tienda especializada en equipamiento deportivo de básquet. 
              Ofrecemos productos de la más alta calidad y servicios de instalación profesional.
            </p>
            <div className="flex space-x-4">
              <a
                href={`https://instagram.com/${APP_CONFIG.social.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-500 transition-colors"
                aria-label="Seguinos en Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`https://facebook.com/${APP_CONFIG.social.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-500 transition-colors"
                aria-label="Seguinos en Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={`https://twitter.com/${APP_CONFIG.social.twitter.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-secondary-800 rounded-lg hover:bg-primary-500 transition-colors"
                aria-label="Seguinos en Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Categorías de productos */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-display">Categorías</h4>
            <ul className="space-y-2">
              {BASKETBALL_CATEGORIES.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/productos/${category.slug}`}
                    className="text-secondary-300 hover:text-primary-400 transition-colors flex items-center space-x-2"
                  >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Enlaces útiles */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-display">Enlaces Útiles</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/nosotros"
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                >
                  Acerca de Nosotros
                </Link>
              </li>
              <li>
                <Link
                  to="/cotizaciones"
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                >
                  Cotizaciones
                </Link>
              </li>
              <li>
                <Link
                  to="/envios"
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                >
                  Información de Envíos
                </Link>
              </li>
              <li>
                <Link
                  to="/devoluciones"
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                >
                  Devoluciones
                </Link>
              </li>
              <li>
                <Link
                  to="/preguntas-frecuentes"
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                >
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link
                  to="/contacto"
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Información de contacto */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold font-display">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-secondary-300">{APP_CONFIG.contact.phone}</p>
                  <p className="text-xs text-secondary-400">Lun a Vie: 9:00 - 18:00</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-400 flex-shrink-0" />
                <a
                  href={`mailto:${APP_CONFIG.contact.email}`}
                  className="text-secondary-300 hover:text-primary-400 transition-colors"
                >
                  {APP_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-400 flex-shrink-0 mt-1" />
                <div className="text-secondary-300">
                  <p>Buenos Aires, Argentina</p>
                  <p className="text-xs text-secondary-400">Retiro en sucursal disponible</p>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${APP_CONFIG.contact.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 1l-.002.002-.017-.002-9.998.002c-1.103 0-2 .897-2 2v18l4-4h8c1.103 0 2-.897 2-2v-12c0-1.103-.897-2-2-2zm-5 9h6v2h-6v-2zm0-3h6v2h-6v-2zm0 6h4v2h-4v-2z"/>
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Beneficios/características */}
      <div className="border-t border-secondary-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-500 p-2 rounded-lg">
                <Truck size={20} />
              </div>
              <div>
                <h5 className="font-semibold">Envío Gratis</h5>
                <p className="text-secondary-400 text-sm">En compras superiores a $50.000</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-primary-500 p-2 rounded-lg">
                <Shield size={20} />
              </div>
              <div>
                <h5 className="font-semibold">Compra Segura</h5>
                <p className="text-secondary-400 text-sm">Protección total del comprador</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-primary-500 p-2 rounded-lg">
                <CreditCard size={20} />
              </div>
              <div>
                <h5 className="font-semibold">Pagos Seguros</h5>
                <p className="text-secondary-400 text-sm">Mercado Pago y transferencias</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright y links legales */}
      <div className="border-t border-secondary-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-secondary-400 text-sm">
              © {currentYear} Stadium Claudia. Todos los derechos reservados.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link
                to="/terminos"
                className="text-secondary-400 hover:text-primary-400 transition-colors"
              >
                Términos y Condiciones
              </Link>
              <Link
                to="/privacidad"
                className="text-secondary-400 hover:text-primary-400 transition-colors"
              >
                Política de Privacidad
              </Link>
              <Link
                to="/cookies"
                className="text-secondary-400 hover:text-primary-400 transition-colors"
              >
                Política de Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};