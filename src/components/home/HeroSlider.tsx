import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Button } from '../ui/Button';

// Importaciones de GSAP
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

// --- No se han realizado cambios en la interfaz ni en los datos de los slides ---
interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
  textColor?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: "Equipamiento Profesional",
    subtitle: "Para Verdaderos Campeones",
    description: "Descubre nuestra colección completa de equipamiento de básquet profesional. Desde pelotas oficiales hasta uniformes de alta calidad.",
    ctaText: "Ver Productos",
    ctaLink: "/productos",
    backgroundImage: "/stadium-deportes/assets/juego-estrellas2.jpg",
    textColor: "text-white",
    secondaryCtaText: "Equipamiento Pro",
    secondaryCtaLink: "/equipamiento-profesional"
  },
  {
    id: 2,
    title: "Pisos Deportivos Certificados",
    subtitle: "Calidad FIBA Internacional",
    description: "Instalamos pisos deportivos con certificación FIBA Level 1 y 2. La superficie perfecta para tu cancha profesional.",
    ctaText: "Conocé más",
    ctaLink: "/pisos-deportivos",
    backgroundImage: "/stadium-deportes/assets/cancha_parquet.jpg",
    textColor: "text-white",
    secondaryCtaText: "Solicitar Asesoría",
    secondaryCtaLink: "/contacto"
  },
  {
    id: 3,
    title: "Ofertas Especiales",
    subtitle: "Hasta 40% de Descuento",
    description: "Aprovecha nuestras ofertas especiales en productos seleccionados. Calidad premium al mejor precio del mercado.",
    ctaText: "Ver Ofertas",
    ctaLink: "/productos?oferta=true",
    backgroundImage: "/stadium-deportes/assets/juego-estrellas1.jpg",
    textColor: "text-white",
    secondaryCtaText: "Ver Todos",
    secondaryCtaLink: "/productos"
  }
];

// GSAP necesita registrar el plugin para funcionar correctamente en un entorno de bundler como Vite o Webpack
gsap.registerPlugin(useGSAP);

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Referencia al contenedor principal para el contexto de GSAP
  const sliderContainer = useRef(null);

  // Hook `useGSAP` para manejar las animaciones y su limpieza automáticamente.
  // Se ejecuta cada vez que `currentSlide` cambia.
  useGSAP(() => {
    // 1. Animación del contenido de texto y botones
    const tl = gsap.timeline();
    tl.fromTo('.slide-content-subtitle', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
    tl.fromTo('.slide-content-title', 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 
      "-=0.3" // Solapa la animación anterior
    );
    tl.fromTo('.slide-content-description', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 
      "-=0.4"
    );
    tl.fromTo('.slide-content-cta', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, 
      "-=0.3"
    );

    // 2. Animación del fondo (Efecto Ken Burns)
    gsap.fromTo('.slide-background', 
      { scale: 1.15 }, 
      { scale: 1, duration: 1.2, ease: 'cubic.out' }
    );
    
  }, { scope: sliderContainer, dependencies: [currentSlide] });

  // --- Lógica de control sin cambios, solo se elimina el reinicio manual de la animación ---
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section ref={sliderContainer} className="relative h-[80vh] overflow-hidden">
      {/* Contenedor de Slides: Se simplifica para mostrar solo el slide activo.
          GSAP se encarga de la animación de los elementos internos en cada cambio. */}
      <div className="relative h-full">
        <div key={activeSlide.id} className="absolute inset-0">
          {/* Imagen de Fondo con una clase para ser animada por GSAP */}
          <div
            className="slide-background absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${activeSlide.backgroundImage})` }}
          />
          
          <div className="absolute inset-0 bg-black bg-opacity-40" />
          
          {/* Contenido */}
          <div className="relative z-20 h-full md:px-20 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <div className={`space-y-6 ${activeSlide.textColor || 'text-white'}`}>
                  {/* Se añaden clases específicas para que GSAP pueda seleccionarlas */}
                  <div className="inline-block overflow-hidden">
                    <span className="slide-content-subtitle bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide inline-block">
                      {activeSlide.subtitle}
                    </span>
                  </div>
                  
                  <div className="overflow-hidden">
                    <h1 className="slide-content-title font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight uppercase">
                      {activeSlide.title}
                    </h1>
                  </div>
                  
                  <p className="slide-content-description text-lg md:text-xl leading-relaxed max-w-2xl opacity-90">
                    {activeSlide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Link to={activeSlide.ctaLink} className="slide-content-cta">
                      <Button size="sm" className="bg-primary-500 border-primary-500 hover:bg-primary-600 text-white px-8 py-4 text-lg font-semibold">
                        {activeSlide.ctaText}
                      </Button>
                    </Link>
                    {activeSlide.secondaryCtaText && activeSlide.secondaryCtaLink && (
                      <Link to={activeSlide.secondaryCtaLink} className="slide-content-cta">
                        <Button variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-secondary-900 px-8 py-4 text-lg font-semibold">
                          {activeSlide.secondaryCtaText}
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- No se realizan cambios en los controles de navegación --- */}
      <div className="absolute inset-y-0 left-4 flex items-center z-30">
        <button onClick={prevSlide} className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 group" aria-label="Slide anterior">
          <ChevronLeft size={24} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 flex items-center z-30">
        <button onClick={nextSlide} className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 group" aria-label="Slide siguiente">
          <ChevronRight size={24} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex items-center space-x-6">
        <button onClick={toggleAutoPlay} className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300" aria-label={isAutoPlaying ? "Pausar" : "Reanudar"}>
          {isAutoPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>

        <div className="flex space-x-3">
          {HERO_SLIDES.map((_, index) => (
            <button key={index} onClick={() => goToSlide(index)} className={`transition-all duration-300 ${index === currentSlide ? 'w-8 h-3 bg-white rounded-full' : 'w-3 h-3 bg-white/50 rounded-full hover:bg-white/70'}`} aria-label={`Ir al slide ${index + 1}`} />
          ))}
        </div>
      </div>
      
      {/* Indicador de scroll (sin cambios) */}
       <div className="absolute bottom-8 right-8 z-30">
        <div className="flex flex-col items-center text-white/70 space-y-2">
          <span className="text-sm font-medium">Scroll</span>
          <div className="w-px h-8 bg-white/30 animate-pulse" />
        </div>
      </div>
    </section>
  );
};