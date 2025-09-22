import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  link: string;
  productCount: number;
}

const CATEGORIES: Category[] = [
    {
    id: '1',
    name: 'Soportes de Básquet',
    description: 'de uso profesional y domestico',
    image: '/stadium-deportes/soporte-basquet.png',
    link: '/soportes-basquet',
    productCount: 12
  },
  {
    id: '3',
    name: 'Tableros y Aros',
    description: 'Tableros y aros de alta calidad para canchas profesionales',
    image: '/stadium-deportes/tablero-outdoor.png',
    link: '/productos?categoria=tableros-y-aros',
    productCount: 24
  },
  {
    id: '2',
    name: 'Pelotas',
    description: 'Pelotas de alta calidad para canchas profesionales',
    image: '/stadium-deportes/pelotas-spalding.jpg',
    link: '/productos?categoria=pelotas',
    productCount: 18
  },
  {
    id: '4',
    name: 'Redes y protectores',
    description: 'Redes y protectores de alta calidad para canchas profesionales',
    image: '/stadium-deportes/aro-soporte-2.png',
    link: '/productos?categoria=redes-y-protectores',
    productCount: 32
  },
  {
    id: '5',
    name: 'Accesorios',
    description: 'Complementos y equipamiento adicional',
    image: '/stadium-deportes/accesorio.png',
    link: '/productos?categoria=accesorios',
    productCount: 45
  }

];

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
            {CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex-shrink-0 w-72 sm:w-80 md:w-96 lg:flex-1 lg:w-auto"
              >
                <Link
                  to={category.link}
                  className="group block bg-black overflow-hidden transition-all duration-300 transform hover:-translate-y-1 border border-gray-300"
                >
                  {/* Imagen y overlay */}
                  <div className="relative h-80 sm:h-96 flex items-end justify-center">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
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