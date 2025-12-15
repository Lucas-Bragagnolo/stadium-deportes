import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useDeportes } from '../../hooks/useDeportes';
import { getBackendImageUrl } from '../../utils/helpers';
import type { DeporteInfo } from '../../types/api';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const DeportesCarousel = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true); // Iniciar en true

  // Obtener solo deportes principales desde la API
  const { deportesPrincipales, isLoading } = useDeportes();

  // Animación de entrada con ScrollTrigger
  useGSAP(() => {
    if (!sectionRef.current) return;

    // Animar título y descripción
    gsap.fromTo('.deportes-title', 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo('.deportes-subtitle', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );

    // Animar cards con stagger
    gsap.fromTo('.deporte-card', 
      { opacity: 0, y: 60, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, { scope: sectionRef, dependencies: [deportesPrincipales] });

  // Control de scroll
  const checkScrollButtons = () => {
    const carousel = carouselRef.current;
    if (carousel) {
      const { scrollLeft, scrollWidth, clientWidth } = carousel;
      const maxScroll = scrollWidth - clientWidth;
      
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < maxScroll - 5);
    }
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel && deportesPrincipales.length > 0) {
      // Usar ResizeObserver para detectar cuando el contenido cambia de tamaño
      const resizeObserver = new ResizeObserver(() => {
        checkScrollButtons();
      });
      
      resizeObserver.observe(carousel);
      carousel.addEventListener('scroll', checkScrollButtons);
      
      // Check inicial con delay
      const timeoutId = setTimeout(checkScrollButtons, 300);
      
      return () => {
        resizeObserver.disconnect();
        carousel.removeEventListener('scroll', checkScrollButtons);
        clearTimeout(timeoutId);
      };
    }
  }, [deportesPrincipales, isLoading]);

  const scroll = (direction: 'left' | 'right') => {
    const carousel = carouselRef.current;
    if (carousel) {
      const cardWidth = carousel.offsetWidth / 2; // Scroll half the visible area
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Componente de card para un deporte
  const DeporteCard = ({ deporte }: { deporte: DeporteInfo }) => {
    const imagenUrl = getBackendImageUrl(deporte.imagen);
    
    return (
      <Link
        key={deporte.id}
        to={`/productos?deportes=${deporte.nombre}`}
        className="deporte-card group flex-shrink-0 w-[calc(50%-8px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-19.2px)] snap-start"
      >
        <div className="relative h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 transition-all duration-500">
          {/* Imagen de fondo */}
          {imagenUrl && (
            <div className="absolute inset-0">
              <img 
                src={imagenUrl} 
                alt={deporte.nombre}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
                onError={(e) => {
                  // Fallback si la imagen no carga
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}
          
          {/* Gradiente overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
          
          {/* Contenido */}
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            {/* Texto */}
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors duration-300">
              {deporte.nombre}
            </h3>
            
            {/* CTA */}
            <div className="flex items-center gap-2 text-primary-400 font-semibold">
              <span className="text-sm uppercase tracking-wider">Explorar</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform duration-300" />
            </div>
            
            {/* Línea decorativa animada */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </div>
        </div>
      </Link>
    );
  };

  // Skeleton loader
  const SkeletonCard = () => (
    <div className="flex-shrink-0 w-[calc(50%-8px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-19.2px)] h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl bg-gray-200 animate-pulse" />
  );

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Elemento decorativo de fondo */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-primary-100/30 to-transparent blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-orange-100/30 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header mejorado */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="deportes-title inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 text-sm font-semibold uppercase tracking-wider mb-4">
              Explora por deporte
            </span>
            <h2 className="deportes-title text-3xl sm:text-4xl md:text-5xl font-display uppercase text-secondary-900 mb-4 leading-tight">
              ENCONTRÁ TU DISCIPLINA
            </h2>
            <p className="deportes-subtitle text-base sm:text-lg text-gray-600 leading-relaxed">
              Descubrí productos especializados para cada deporte. Equipamiento profesional que marca la diferencia.
            </p>
          </div>
          
          {/* Controles de navegación - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                canScrollLeft 
                  ? 'border-secondary-900 text-secondary-900 hover:bg-secondary-900 hover:text-white' 
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                canScrollRight 
                  ? 'border-secondary-900 text-secondary-900 hover:bg-secondary-900 hover:text-white' 
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
              aria-label="Siguiente"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Carousel Track */}
          <div 
            ref={carouselRef}
            className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4 -mx-4 px-4"
          >
            {isLoading ? (
              // Mostrar skeletons mientras carga
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              <>
                {/* Deportes principales */}
                {deportesPrincipales.map((deporte: DeporteInfo) => (
                  <DeporteCard key={deporte.id} deporte={deporte} />
                ))}
                
                {/* Card "Más deportes" */}
                <Link
                  to="/productos"
                  className="deporte-card group flex-shrink-0 w-[calc(50%-8px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-19.2px)] snap-start"
                >
                  <div className="relative h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary-600 to-primary-800 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary-500/30">
                    {/* Patrón decorativo */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full border-4 border-white/50" />
                      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full border-4 border-white/30" />
                      <div className="absolute top-1/2 right-1/3 w-16 h-16 rounded-full bg-white/20" />
                    </div>
                    
                    {/* Contenido */}
                    <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <ArrowRight size={32} className="text-white" />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                        Más Deportes
                      </h3>
                      <p className="text-white/80 text-sm">
                        Explorá todo nuestro catálogo
                      </p>
                    </div>
                    
                    {/* Línea decorativa animada */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </Link>
              </>
            )}
          </div>
          
          {/* Indicador de deslizar - Solo Mobile */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-4 text-gray-500">
            <div className="flex items-center gap-1 animate-pulse">
              <ChevronLeft size={16} className="text-gray-400" />
              <span className="text-sm">Deslizá para ver más</span>
              <ChevronRight size={16} className="text-gray-400" />
            </div>
          </div>
        </div>

        {/* Botón Ver Todos - Mobile optimizado */}
        <div className="text-center mt-10 md:mt-16">
          <Link
            to="/productos"
            className="group inline-flex items-center gap-3 bg-secondary-900 hover:bg-secondary-800 text-white px-8 py-4 rounded-full font-bold text-sm sm:text-base transition-all duration-300 hover:shadow-xl hover:shadow-secondary-900/30 hover:scale-105"
          >
            <span>Ver Todos los Productos</span>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};