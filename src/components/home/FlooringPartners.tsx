import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Autoplay from 'embla-carousel-autoplay';
import { Eye } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '../ui/carousel';

interface HeroProject {
  id: string;
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

const HERO_PROJECTS: HeroProject[] = [
  {
    id: '1',
    image: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    badge: 'Proyecto Destacado',
    title: 'Polideportivo Islas Malvinas',
    subtitle: 'Instalación completa de piso deportivo con certificación FIBA Level 1',
    ctaText: 'Ver Proyecto',
    ctaLink: '/proyecto/polideportivo-islas-malvinas',
  },
  {
    id: '2',
    image: '/stadium-deportes/assets/estadios/club-gei.jpg',
    badge: 'Innovación Deportiva',
    title: 'Club GEI',
    subtitle: 'Renovación integral con tecnología de punta',
    ctaText: 'Ver Proyecto',
    ctaLink: '/proyecto/club-gei',
  },
  {
    id: '3',
    image: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
    badge: 'Alta Performance',
    title: 'Gimnasia Ituzaingó',
    subtitle: 'Piso deportivo de alta performance con certificación internacional',
    ctaText: 'Ver Proyecto',
    ctaLink: '/proyecto/gimnasia-ituzaingo',
  },
];

export const ProjectHeroCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const autoplayRef = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  );

  // Update current slide when carousel changes
  useState(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  });

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-secondary-50 overflow-hidden">
      {/* Header Section */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 mb-8 md:mb-12">
        <div className="text-center max-w-4xl mx-auto space-y-3 md:space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-secondary-900">
            Proyectos Destacados
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-secondary-700 leading-relaxed">
            Descubre nuestros proyectos más emblemáticos de instalación de pisos deportivos en estadios y complejos de primer nivel
          </p>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="w-full h-[80vh]">
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          plugins={[autoplayRef.current]}
          className="w-full h-full"
        >
        <CarouselContent className="h-[80vh] ml-0 gap-0">
          {HERO_PROJECTS.map((project) => (
            <CarouselItem
              key={project.id}
              className="pl-0 basis-full md:basis-1/2 lg:basis-1/3 relative h-[80vh]"
            >
              {/* Background Image - Full bleed */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              
              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
              
              {/* Content - Bottom aligned */}
              <div className="relative z-10 h-full flex items-end pb-8 md:pb-12 lg:pb-16">
                <div className="w-full px-6 md:px-8">
                  <div className="text-white space-y-3 md:space-y-4">
                    
                    {/* Title - Responsive sizing */}
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display leading-tight tracking-tight">
                      {project.title}
                    </h1>
                    
                    {/* Subtitle - Clean and readable */}
                    <p className="text-sm md:text-base text-gray-200 leading-relaxed line-clamp-2">
                      {project.subtitle}
                    </p>
                    
                    {/* CTA Button - Minimal with icon */}
                    <div className="pt-1">
                      <Link to={project.ctaLink}>
                        <button className="group inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 md:px-6 md:py-3 rounded-full border border-white/30 transition-all duration-300 hover:border-white/50">
                          <Eye className="w-4 h-4 md:w-5 md:h-5" />
                          <span className="text-xs md:text-sm font-semibold tracking-wide">
                            {project.ctaText}
                          </span>
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation Buttons - Subtle circles on edges */}
        <CarouselPrevious className="left-4 md:left-8 opacity-70 hover:opacity-100" />
        <CarouselNext className="right-4 md:right-8 opacity-70 hover:opacity-100" />

        {/* Dot Indicators - Bottom center */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {HERO_PROJECTS.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`transition-all duration-300 rounded-full ${
                index === current
                  ? 'w-8 h-2 bg-white'
                  : 'w-2 h-2 bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Ir al proyecto ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
      </div>
    </section>
  );
};
