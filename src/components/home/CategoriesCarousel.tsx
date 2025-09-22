import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BASKETBALL_CATEGORIES } from '../../utils/constants';

export const CategoriesCarousel = () => {

  return (
    <section className="py-16 md:px-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
            Nuestras Categorías
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explora nuestra amplia gama de productos deportivos profesionales 
            organizados por categorías para encontrar exactamente lo que necesitas.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Carousel Track - Scrollable */}
          <div className="flex gap-3 sm:gap-4 md:gap-6 lg:gap-4 overflow-x-auto lg:overflow-hidden scrollbar-hide px-4 sm:px-8 md:px-12 lg:px-0 scroll-smooth">
            {BASKETBALL_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex-shrink-0 w-72 sm:w-80 md:w-96 lg:flex-1 lg:w-auto"
              >
                <Link
                  to={`/productos/${category.slug}`}
                  className="group block bg-black overflow-hidden transition-all duration-300 transform hover:-translate-y-1 border border-gray-300"
                >
                  {/* Imagen y overlay */}
                  <div className="relative h-80 sm:h-96 flex items-end justify-center">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                        <span className="text-8xl text-primary-500 opacity-60">🏀</span>
                      </div>
                    )}
                    {/* Overlay oscuro */}
                    <div className="absolute inset-0 bg-black bg-opacity-40" />
                    {/* Nombre de la categoría centrado */}
                    <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center">
                        <h3 className="text-xl sm:text-2xl font-light text-white mb-2 drop-shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:text-white relative">
                          <span className="relative z-10">{category.name}</span>
                          <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-0 h-0.5 bg-white rounded transition-all duration-300 group-hover:w-1/3"></span>
                        </h3>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/productos"
            className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
          >
            Ver Todos los Productos
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};