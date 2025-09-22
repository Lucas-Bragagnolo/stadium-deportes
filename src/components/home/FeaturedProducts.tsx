import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFeaturedProducts } from '../../hooks/useFeaturedProducts';
import { ProductCard } from '../ui/ProductCard';
import { ProductCardSkeleton } from '../ui/ProductCardSkeleton';
import { Button } from '../ui/Button';

export const FeaturedProducts = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Usar el hook personalizado para productos destacados
  const { data: products = [], isLoading: loading, error } = useFeaturedProducts({ limit: 6 });

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:px-20 bg-secondary-50">
      <div className="container mx-auto px-4">
        {/* Header de la sección */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-4">
            Productos Destacados
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Los productos más vendidos de nuestra tienda
          </p>
        </div>

        {/* Manejo de error */}
        {error && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-red-50 text-red-600 px-4 py-3 rounded-lg">
              <AlertCircle className="w-5 h-5" />
              <span>Error al cargar productos destacados. Intentando nuevamente...</span>
            </div>
          </div>
        )}

        {/* Carousel Container */}
        <div className="relative my-5 ">
          {/* Controles de navegación - Solo desktop */}
          <button
            onClick={scrollLeft}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full items-center justify-center hover:bg-secondary-50 transition-colors"
          >
            <ChevronLeft size={24} className="text-secondary-600" />
          </button>
          
          <button
            onClick={scrollRight}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full items-center justify-center hover:bg-secondary-50 transition-colors"
          >
            <ChevronRight size={24} className="text-secondary-600" />
          </button>

          {/* Carousel Track - Scrollable */}
          <div 
            ref={scrollRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto lg:overflow-hidden scrollbar-hide px-4 sm:px-8 md:px-12 lg:px-0 scroll-smooth"
          >
            {loading ? (
              // Skeletons mientras carga
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="flex-shrink-0 w-72 sm:w-80 md:w-96 lg:w-80">
                  <ProductCardSkeleton />
                </div>
              ))
            ) : (
              products.map((product) => (
                <div
                  key={product.id}
                  className="flex-shrink-0 w-72 sm:w-80 md:w-96 lg:w-80"
                >
                  <ProductCard product={product} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Botón para ver más productos */}
        <div className="text-center">
          <Link to="/productos">
            <Button size="lg" variant="outline" className="shadow-lg my-10">
              Ver Todos los Productos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};