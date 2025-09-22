import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
  textColor?: string;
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
    textColor: "text-white"
  },
  {
    id: 2,
    title: "Pisos Deportivos Certificados",
    subtitle: "Calidad FIBA Internacional",
    description: "Instalamos pisos deportivos con certificación FIBA Level 1 y 2. La superficie perfecta para tu cancha profesional.",
    ctaText: "Conocer Más",
    ctaLink: "/pisos-deportivos",
    backgroundImage: "/stadium-deportes/assets/cancha_parquet.jpg",
    textColor: "text-white"
  },
  {
    id: 3,
    title: "Ofertas Especiales",
    subtitle: "Hasta 40% de Descuento",
    description: "Aprovecha nuestras ofertas especiales en productos seleccionados. Calidad premium al mejor precio del mercado.",
    ctaText: "Ver Ofertas",
    ctaLink: "/productos?oferta=true",
    backgroundImage: "/stadium-deportes/assets/juego-estrellas1.jpg",
    textColor: "text-white"
  }
];

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000); // Cambia cada 6 segundos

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

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides Container */}
      <div className="relative h-full">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.backgroundImage})` }}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            
            {/* Content */}
            <div className="relative z-20 h-full flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-3xl">
                  <div className={`space-y-6 ${slide.textColor || 'text-white'}`}>
                    {/* Subtitle */}
                    <div className="inline-block">
                      <span className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
                        {slide.subtitle}
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold  leading-tight uppercase">
                      {slide.title}
                    </h1>
                    
                    {/* Description */}
                    <p className="text-lg md:text-xl leading-relaxed max-w-2xl opacity-90">
                      {slide.description}
                    </p>
                    
                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Link to={slide.ctaLink}>
                        <Button 
                          size="lg" 
                          className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 text-lg font-semibold"
                        >
                          {slide.ctaText}
                        </Button>
                      </Link>
                      
                      <Link to="/equipamiento-profesional">
                        <Button 
                          variant="outline" 
                          size="lg"
                          className="border-white text-white hover:bg-white hover:text-secondary-900 px-8 py-4 text-lg font-semibold"
                        >
                          Equipamiento Pro
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-4 flex items-center z-30">
        <button
          onClick={prevSlide}
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 group"
          aria-label="Slide anterior"
        >
          <ChevronLeft size={24} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-4 flex items-center z-30">
        <button
          onClick={nextSlide}
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 group"
          aria-label="Slide siguiente"
        >
          <ChevronRight size={24} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex items-center space-x-6">
          {/* Auto-play toggle */}
          <button
            onClick={toggleAutoPlay}
            className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
            aria-label={isAutoPlaying ? "Pausar reproducción automática" : "Activar reproducción automática"}
          >
            {isAutoPlaying ? (
              <Pause size={16} />
            ) : (
              <Play size={16} />
            )}
          </button>

          {/* Slide Indicators */}
          <div className="flex space-x-3">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-8 h-3 bg-white rounded-full'
                    : 'w-3 h-3 bg-white/50 rounded-full hover:bg-white/70'
                }`}
                aria-label={`Ir al slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div className="w-16 h-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className={`h-full bg-white transition-all duration-300 ${
                isAutoPlaying ? 'animate-progress' : ''
              }`}
              style={{
                width: `${((currentSlide + 1) / HERO_SLIDES.length) * 100}%`
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-30">
        <div className="flex flex-col items-center text-white/70 space-y-2">
          <span className="text-sm font-medium">Scroll</span>
          <div className="w-px h-8 bg-white/30 animate-pulse" />
        </div>
      </div>

      {/* Prueba visual de fuente NBA Buks */}
      <div className="prueba-nba-buks">
        ¿Ves este texto con la fuente NBA Buks?
      </div>
    </section>
  );
};