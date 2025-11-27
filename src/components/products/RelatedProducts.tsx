import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { Producto } from '../../types/producto';
import { ProductCard } from '../ui/ProductCard';

interface RelatedProductsProps {
  products: Producto[];
  currentProductId: string | number;
  title?: string;
  className?: string;
}

export const RelatedProducts = ({ 
  products, 
  currentProductId, 
  title = "Productos relacionados",
  className = '' 
}: RelatedProductsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Filtrar productos relacionados (excluyendo el producto actual)
  const relatedProducts = products.filter(product => product.id !== currentProductId);

  // Verificar si se puede hacer scroll
  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScrollability();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollability);
      return () => container.removeEventListener('scroll', checkScrollability);
    }
  }, [relatedProducts]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 280; // Ancho aproximado de cada tarjeta + gap
      scrollContainerRef.current.scrollBy({
        left: -cardWidth * 2, // Mover 2 tarjetas
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 280;
      scrollContainerRef.current.scrollBy({
        left: cardWidth * 2,
        behavior: 'smooth'
      });
    }
  };

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className={`${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-secondary-900">
          {title}
        </h2>
        
        {/* Navegación - Solo mostrar si hay scroll necesario */}
        {relatedProducts.length > 4 && (
          <div className="hidden md:flex space-x-2">
            <button
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              className={`
                p-2 rounded-full border-2 transition-all duration-200
                ${canScrollLeft
                  ? 'border-primary-500 text-primary-500 hover:bg-primary-50'
                  : 'border-secondary-300 text-secondary-400 cursor-not-allowed'
                }
              `}
              aria-label="Productos anteriores"
            >
              <ChevronLeft size={20} />
            </button>
            
            <button
              onClick={scrollRight}
              disabled={!canScrollRight}
              className={`
                p-2 rounded-full border-2 transition-all duration-200
                ${canScrollRight
                  ? 'border-primary-500 text-primary-500 hover:bg-primary-50'
                  : 'border-secondary-300 text-secondary-400 cursor-not-allowed'
                }
              `}
              aria-label="Productos siguientes"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Grid de productos */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 md:pb-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {relatedProducts.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-64 md:w-72"
            >
              <ProductCard 
                product={product} 
                className="h-full hover:shadow-lg transition-shadow duration-300"
              />
            </div>
          ))}
        </div>
        
        {/* Gradientes para indicar scroll en móvil */}
        {relatedProducts.length > 2 && (
          <>
            {canScrollLeft && (
              <div className="absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-white to-transparent pointer-events-none md:hidden" />
            )}
            {canScrollRight && (
              <div className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent pointer-events-none md:hidden" />
            )}
          </>
        )}
      </div>

      {/* Indicadores en móvil */}
      {relatedProducts.length > 2 && (
        <div className="flex justify-center space-x-2 mt-4 md:hidden">
          {Array.from({ length: Math.ceil(relatedProducts.length / 2) }).map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                currentIndex === index ? 'bg-primary-500' : 'bg-secondary-300'
              }`}
              onClick={() => {
                const cardWidth = 280;
                scrollContainerRef.current?.scrollTo({
                  left: index * cardWidth * 2,
                  behavior: 'smooth'
                });
                setCurrentIndex(index);
              }}
            />
          ))}
        </div>
      )}

      {/* Texto informativo si hay pocos productos */}
      {relatedProducts.length <= 3 && (
        <div className="text-center mt-6 p-4 bg-secondary-50 rounded-lg border border-secondary-200">
          <p className="text-secondary-600 text-sm">
            {relatedProducts.length === 0 
              ? "No hay productos relacionados disponibles en este momento."
              : `Mostrando ${relatedProducts.length} producto${relatedProducts.length === 1 ? '' : 's'} relacionado${relatedProducts.length === 1 ? '' : 's'}.`
            }
          </p>
        </div>
      )}
    </section>
  );
};