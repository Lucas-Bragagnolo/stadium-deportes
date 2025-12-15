import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';

// Importaciones de GSAP
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface HeroSlide {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: "Equipamiento Profesional",
    subtitle: "Nueva Colección",
    description: "Todo lo que necesitás para competir al más alto nivel",
    ctaText: "Explorar",
    ctaLink: "/productos",
    backgroundImage: "/stadium-deportes/assets/juego-estrellas2.jpg"
  },
  {
    id: 2,
    title: "Pisos Deportivos",
    subtitle: "Certificación FIBA",
    description: "Superficies profesionales para tu cancha",
    ctaText: "Ver más",
    ctaLink: "/pisos-deportivos",
    backgroundImage: "/stadium-deportes/assets/cancha_parquet.jpg"
  },
  {
    id: 3,
    title: "Ofertas Especiales",
    subtitle: "Hasta 40% OFF",
    description: "Los mejores precios en productos seleccionados",
    ctaText: "Comprar",
    ctaLink: "/productos?oferta=true",
    backgroundImage: "/stadium-deportes/assets/juego-estrellas1.jpg"
  }
];

gsap.registerPlugin(useGSAP);

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sliderContainer = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Animación de entrada del contenido
  useGSAP(() => {
    if (isTransitioning || !sliderContainer.current) return;
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      // Reset
      gsap.set(['.hero-subtitle', '.hero-title', '.hero-desc', '.hero-cta'], {
        opacity: 0,
        y: 30
      });
      
      // Imagen de fondo
      tl.fromTo('.hero-bg',
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' },
        0
      );
      
      // Contenido con stagger
      tl.to('.hero-subtitle', {
        opacity: 1, y: 0, duration: 0.5, ease: 'power3.out'
      }, 0.3)
      .to('.hero-title', {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out'
      }, 0.4)
      .to('.hero-desc', {
        opacity: 1, y: 0, duration: 0.5, ease: 'power2.out'
      }, 0.55)
      .to('.hero-cta', {
        opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)'
      }, 0.65);

    }, sliderContainer);

    return () => ctx.revert();
  }, { dependencies: [currentSlide, isTransitioning] });

  // Auto-play
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      handleSlideChange((currentSlide + 1) % HERO_SLIDES.length);
    }, 5000);
    
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [currentSlide]);

  const handleSlideChange = (newIndex: number) => {
    if (isTransitioning || newIndex === currentSlide) return;
    setIsTransitioning(true);
    
    gsap.to(['.hero-subtitle', '.hero-title', '.hero-desc', '.hero-cta'], {
      opacity: 0,
      y: -20,
      duration: 0.25,
      stagger: 0.02,
      ease: 'power2.in',
      onComplete: () => {
        setCurrentSlide(newIndex);
        setTimeout(() => setIsTransitioning(false), 50);
      }
    });
  };

  const goToSlide = (index: number) => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    handleSlideChange(index);
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <section 
      ref={sliderContainer} 
      className="relative h-[60vh] min-h-[400px] md:h-[85vh] md:min-h-[600px] overflow-hidden bg-black"
    >
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <div
          className="hero-bg absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${activeSlide.backgroundImage})` }}
        />
        {/* Overlay oscuro con gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
      </div>

      {/* Contenido principal - Posicionado abajo */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-16 sm:pb-20 md:pb-24">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          
          {/* Subtitle badge */}
          <div className="hero-subtitle mb-3 md:mb-4">
            <span className="inline-block px-3 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-widest rounded-full bg-primary-500 text-white">
              {activeSlide.subtitle}
            </span>
          </div>

          {/* Título principal */}
          <h1 className="hero-title text-white text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-display font-black uppercase leading-[0.95] tracking-tight mb-3 md:mb-4 max-w-3xl">
            {activeSlide.title}
          </h1>

          {/* Descripción corta */}
          <p className="hero-desc text-white/80 text-sm sm:text-base md:text-lg max-w-md mb-5 md:mb-6 leading-relaxed">
            {activeSlide.description}
          </p>

          {/* CTA Button */}
          <Link 
            to={activeSlide.ctaLink} 
            className="hero-cta inline-flex items-center gap-2 group"
          >
            <span className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-bold text-white rounded-full bg-primary-500 hover:bg-primary-600 transition-all duration-300 group-hover:gap-3 group-hover:pr-5 shadow-lg shadow-primary-500/30">
              {activeSlide.ctaText}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {/* Indicadores de slide - Integrados en el contenido */}
          <div className="flex items-center gap-2 mt-8 md:mt-10">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative h-1 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'w-8 sm:w-10' : 'w-4 sm:w-5'
                }`}
                aria-label={`Ir al slide ${index + 1}`}
              >
                <span className="absolute inset-0 bg-white/30 rounded-full" />
                {index === currentSlide && (
                  <span className="absolute inset-0 rounded-full origin-left animate-progress-bar bg-primary-500" />
                )}
              </button>
            ))}
            <span className="ml-3 text-white/50 text-xs font-mono">
              {String(currentSlide + 1).padStart(2, '0')}/{String(HERO_SLIDES.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Flecha de navegación derecha - Solo desktop */}
      <button 
        onClick={() => goToSlide((currentSlide + 1) % HERO_SLIDES.length)}
        className="hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 group"
        aria-label="Siguiente slide"
      >
        <ChevronRight size={24} className="group-hover:scale-110 transition-transform" />
      </button>

      {/* Indicador de scroll - Sutil en móvil */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center md:hidden">
        <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1">
          <div className="w-1 h-1.5 bg-white/60 rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
};