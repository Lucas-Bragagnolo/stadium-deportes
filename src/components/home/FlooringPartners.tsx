import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, CheckCircle, Play, Pause } from 'lucide-react';
import { Button } from '../ui/Button';

interface FlooringProject {
  id: string;
  image: string;
  title: string;
  description: string;
  features: string[];
}

const FLOORING_PROJECTS: FlooringProject[] = [
  {
    id: '1',
    title: 'Polideportivo Islas Malvinas',
    description: 'Instalación completa de piso deportivo con certificación FIBA Level 1 para competencias profesionales.',
    image: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    features: [
      'Certificado FIBA Level 1',
      'Superficie antideslizante',
      'Absorción de impactos optimizada',
      'Garantía de 10 años'
    ]
  },
  {
    id: '2',
    title: 'Club GEI',
    description: 'Renovación integral del piso de la cancha principal con tecnología de punta y acabado profesional.',
    image: '/stadium-deportes/assets/estadios/club-gei.jpg',
    features: [
      'Tecnología de última generación',
      'Resistencia al desgaste extremo',
      'Fácil mantenimiento',
      'Instalación en tiempo récord'
    ]
  },
  {
    id: '3',
    title: 'Gimnasia Ituzaingó',
    description: 'Piso deportivo de alta performance diseñado para entrenamientos intensivos y competencias oficiales.',
    image: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
    features: [
      'Alta performance deportiva',
      'Reducción de lesiones',
      'Superficie uniforme',
      'Certificación internacional'
    ]
  },
  {
    id: '4',
    title: 'Termas Río Hondo',
    description: 'Instalación de piso deportivo en complejo polideportivo con estándares internacionales de calidad.',
    image: '/stadium-deportes/assets/estadios/estadio-polideportivo-termas-rio-hondo.jpg',
    features: [
      'Estándares internacionales',
      'Resistencia climática',
      'Versatilidad multi-deporte',
      'Sostenibilidad ambiental'
    ]
  }
];

export const FlooringPartners = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FLOORING_PROJECTS.length);
    }, 5000); // Cambia cada 5 segundos

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % FLOORING_PROJECTS.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + FLOORING_PROJECTS.length) % FLOORING_PROJECTS.length);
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
    <section className="py-16 bg-secondary-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Pisos Deportivos Profesionales
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Encuentra la solución ideal para tu cancha con nuestros proyectos de instalación 
            de pisos deportivos certificados y de clase mundial.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full shadow-lg transition-all duration-300 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white hover:scale-110"
            aria-label="Proyecto anterior"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full shadow-lg transition-all duration-300 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white hover:scale-110"
            aria-label="Proyecto siguiente"
          >
            <ChevronRight size={28} />
          </button>

          {/* Slider Track */}
          <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            {FLOORING_PROJECTS.map((project, index) => (
              <div
                key={project.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
                
                {/* Content */}
                <div className="relative z-20 h-full flex items-center">
                  <div className="container mx-auto px-8">
                    <div className="max-w-2xl">
                      {/* Title */}
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4 leading-tight">
                        {project.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
                        {project.description}
                      </p>
                      
                      {/* Features */}
                      <div className="space-y-3 mb-8">
                        {project.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-3">
                            <CheckCircle className="text-primary-400 flex-shrink-0" size={20} />
                            <span className="text-gray-200 font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      {/* CTA Button */}
                      <Link to="/pisos-deportivos">
                        <Button 
                          size="lg" 
                          className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                        >
                          Ver Detalles del Proyecto
                          <ArrowRight size={20} className="ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Controls */}
          <div className="flex justify-center mt-8 space-x-6">
            {/* Auto-play toggle */}
            <button
              onClick={toggleAutoPlay}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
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
              {FLOORING_PROJECTS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-8 h-3 bg-white rounded-full'
                      : 'w-3 h-3 bg-white/50 rounded-full hover:bg-white/70'
                  }`}
                  aria-label={`Ir al proyecto ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* View More Projects Button */}
        <div className="text-center mt-12">
          <Link to="/pisos-deportivos">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-secondary-900 px-8 py-4 text-lg font-semibold transition-all duration-300"
            >
              Ver Más Proyectos
              <ArrowRight size={20} className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
