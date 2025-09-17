import { Link } from 'react-router-dom';
import { BASKETBALL_CATEGORIES } from '../../utils/constants';
import { Button } from '../ui/Button';

export const CategoriesSection = () => {
  return (
    <section className="py-16 px-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Header de la sección */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-4">
            Explora Nuestras Categorías
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Encuentra todo el equipamiento que necesitas para llevar tu juego al siguiente nivel
          </p>
        </div>

        {/* Grid de categorías */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 mb-12">
          {BASKETBALL_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/productos/${category.slug}`}
              className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-secondary-100 hover:border-primary-200 transform hover:-translate-y-1"
            >
              {/* Imagen de fondo si existe, si no fondo alternativo */}
              {category.image ? (
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center opacity-100 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundImage: `url(${category.image})` }}
                ></div>
              ) : (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                  <span className="text-6xl text-primary-500 opacity-40">🏀</span>
                </div>
              )}
              {/* Gradiente de fondo para oscurecer y mejorar contraste */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-secondary-900 opacity-800 group-hover:opacity-60 transition-opacity duration-300"></div>
              {/* Contenido */}
              <div className="relative p-6 z-10 flex flex-col justify-end h-56">
                {/* Título */}
                <h3 className="text-xl font-bold text-primary-600 mb-2 group-hover:text-primary-600 transition-colors drop-shadow-lg">
                  {category.name}
                </h3>
                {/* Descripción */}
                <p className="text-secondary-100 mb-4 leading-relaxed drop-shadow">
                  {category.description}
                </p>
                {/* Call to action */}
                <div className="flex items-center text-primary-100 font-semibold group-hover:text-primary-600 transition-colors">
                  <span>Explorar {category.name}</span>
                  <svg 
                    className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              {/* Efecto de brillo en hover */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-30 group-hover:animate-pulse"></div>
            </Link>
          ))}
        </div>

        {/* Botón para ver todas las categorías */}
        <div className="text-center">
          <Link to="/productos">
            <Button size="lg" className="shadow-lg transform hover:scale-105 transition-all duration-200">
              Ver Todos los Productos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};