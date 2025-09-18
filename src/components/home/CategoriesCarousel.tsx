import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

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
    name: 'Pelotas de Básquet',
    description: 'Pelotas oficiales para profesionales y amateurs',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/productos?categoria=pelotas',
    productCount: 24
  },
  {
    id: '2',
    name: 'Uniformes',
    description: 'Camisetas y shorts de alta calidad',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/productos?categoria=uniformes',
    productCount: 18
  },
  {
    id: '3',
    name: 'Calzado Deportivo',
    description: 'Zapatillas especializadas para básquet',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/productos?categoria=calzado',
    productCount: 32
  },
  {
    id: '4',
    name: 'Accesorios',
    description: 'Complementos y equipamiento adicional',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/productos?categoria=accesorios',
    productCount: 45
  },
  {
    id: '5',
    name: 'Equipamiento de Cancha',
    description: 'Aros, tableros y estructuras deportivas',
    image: 'https://images.unsplash.com/photo-1594736797933-d0b2c2da808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/equipamiento-profesional',
    productCount: 12
  },
  {
    id: '6',
    name: 'Pisos Deportivos',
    description: 'Superficie profesional certificada FIBA',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: '/pisos-deportivos',
    productCount: 8
  }
];

export const CategoriesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  // Calcular items por vista según el tamaño de pantalla
  useState(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 768) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(3);
      } else {
        setItemsPerView(4);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  });

  const maxIndex = Math.max(0, CATEGORIES.length - itemsPerView);
  const canGoNext = currentIndex < maxIndex;
  const canGoPrev = currentIndex > 0;

  const nextSlide = () => {
    if (canGoNext) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (canGoPrev) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <section className="py-16 bg-gray-50">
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
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            disabled={!canGoPrev}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow-lg transition-all duration-300 ${
              canGoPrev 
                ? 'bg-white hover:bg-gray-50 text-secondary-900 hover:shadow-xl' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
            aria-label="Categoría anterior"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            disabled={!canGoNext}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow-lg transition-all duration-300 ${
              canGoNext 
                ? 'bg-white hover:bg-gray-50 text-secondary-900 hover:shadow-xl' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
            aria-label="Categoría siguiente"
          >
            <ChevronRight size={24} />
          </button>

          {/* Carousel Track */}
          <div className="overflow-hidden mx-12">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ 
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                width: `${(CATEGORIES.length / itemsPerView) * 100}%`
              }}
            >
              {CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="px-3"
                  style={{ width: `${100 / CATEGORIES.length}%` }}
                >
                  <Link
                    to={category.link}
                    className="group block bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      {/* Product Count Badge */}
                      <div className="absolute top-4 right-4">
                        <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {category.productCount} productos
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-secondary-900 mb-2 group-hover:text-primary-600 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {category.description}
                      </p>
                      
                      {/* CTA */}
                      <div className="flex items-center justify-between">
                        <span className="text-primary-600 font-semibold group-hover:text-primary-700 transition-colors">
                          Ver productos
                        </span>
                        <ArrowRight 
                          size={16} 
                          className="text-primary-600 group-hover:translate-x-1 transition-transform" 
                        />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir al grupo ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/productos"
            className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Ver Todos los Productos
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};