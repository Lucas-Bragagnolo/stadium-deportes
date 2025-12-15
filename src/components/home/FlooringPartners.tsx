import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Autoplay from 'embla-carousel-autoplay';
import { Eye, ArrowRight, Award, Loader2 } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '../ui/carousel';
import { useProjectSummaries } from '../../hooks/useProjects';
import type { ProjectSummary } from '../../types/project';

gsap.registerPlugin(ScrollTrigger);

export const ProjectHeroCarousel = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const autoplayRef = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  );

  // Obtener proyectos desde la API
  const { data: projects, isLoading, isError } = useProjectSummaries(5);

  // Animación de entrada
  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.projects-badge', 
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        }
      }
    );

    gsap.fromTo('.projects-title', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        }
      }
    );

    gsap.fromTo('.projects-carousel', 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, { scope: sectionRef });

  // Update current slide when carousel changes
  useState(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  });

  return (
    <section ref={sectionRef} className="relative w-full py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      {/* Header Section */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 mb-10 md:mb-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="projects-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 text-sm font-semibold uppercase tracking-wider mb-4">
              <Award size={14} />
              Proyectos certificados
            </span>
            <h2 className="projects-title text-3xl sm:text-4xl md:text-5xl font-display uppercase text-secondary-900 mb-4 leading-tight">
              INSTALACIONES QUE INSPIRAN
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Descubrí nuestros proyectos más emblemáticos de instalación de pisos deportivos en estadios y complejos de primer nivel
            </p>
          </div>

          <Link 
            to="/proyectos"
            className="group hidden md:inline-flex items-center gap-2 text-secondary-900 font-semibold hover:text-primary-600 transition-colors"
          >
            <span>Ver todos los proyectos</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="projects-carousel w-full relative z-10">
        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="text-center py-20">
            <p className="text-gray-500">No se pudieron cargar los proyectos</p>
          </div>
        )}

        {/* Content */}
        {projects && projects.length > 0 && (
          <>
            <Carousel
              setApi={setApi}
              opts={{
                align: 'start',
                loop: true,
              }}
              plugins={[autoplayRef.current]}
              className="w-full"
            >
              <CarouselContent className="ml-0">
                {projects.map((project: ProjectSummary) => (
                  <CarouselItem
                    key={project.id}
                    className="pl-4 md:pl-6 basis-[85%] sm:basis-[70%] md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="group relative h-[450px] sm:h-[500px] md:h-[550px] rounded-2xl overflow-hidden shadow-xl">
                      {/* Background Image */}
                      <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${project.image})` }}
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                      
                      {/* Badge */}
                      <div className="absolute top-4 left-4 right-4">
                        <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider border border-white/20">
                          {project.badge}
                        </span>
                      </div>
                      
                      {/* Content */}
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 md:p-8">
                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                          {project.title}
                        </h3>
                        
                        {/* Subtitle */}
                        <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-5 line-clamp-2">
                          {project.subtitle}
                        </p>
                        
                        {/* CTA Button */}
                        <Link to={project.ctaLink}>
                          <button className="group/btn inline-flex items-center gap-3 bg-white text-secondary-900 px-5 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-primary-500 hover:text-white hover:shadow-lg hover:shadow-primary-500/30">
                            <Eye className="w-4 h-4" />
                            <span>{project.ctaText}</span>
                            <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
                          </button>
                        </Link>
                      </div>

                      {/* Línea decorativa inferior */}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              {/* Navigation Buttons */}
              <div className="hidden md:block">
                <CarouselPrevious className="left-4 md:left-8 w-12 h-12 bg-white/90 hover:bg-white border-0 shadow-lg" />
                <CarouselNext className="right-4 md:right-8 w-12 h-12 bg-white/90 hover:bg-white border-0 shadow-lg" />
              </div>
            </Carousel>

            {/* Dot Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {projects.map((_: ProjectSummary, index: number) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === current
                      ? 'w-8 h-2 bg-primary-500'
                      : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Ir al proyecto ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Mobile CTA */}
      <div className="container mx-auto px-4 mt-10 md:hidden">
        <Link 
          to="/proyectos"
          className="group flex items-center justify-center gap-2 w-full py-4 bg-secondary-900 text-white rounded-full font-semibold hover:bg-secondary-800 transition-colors"
        >
          <span>Ver todos los proyectos</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};
