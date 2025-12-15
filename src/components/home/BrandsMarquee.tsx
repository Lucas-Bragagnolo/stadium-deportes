
import { useRef, useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMarcasPrincipales } from "../../hooks/useMarcasPrincipales";

gsap.registerPlugin(ScrollTrigger);

// Logos de fallback en caso de que la API no responda
const FALLBACK_LOGOS: string[] = [
  '/stadium-deportes/assets/marcas/wilson.png',
  '/stadium-deportes/assets/marcas/donnay.png',
  '/stadium-deportes/assets/marcas/adidas.svg',
  '/stadium-deportes/assets/marcas/mikasa.png',
  '/stadium-deportes/assets/marcas/penalty.jpg',
  '/stadium-deportes/assets/marcas/topper.svg',
  '/stadium-deportes/assets/marcas/molten.png'
];

export const BrandsMarquee = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTween = useRef<gsap.core.Tween | null>(null);
  
  // Obtener marcas desde la API
  const { data: marcas } = useMarcasPrincipales();
  
  // Obtener los logos de las marcas o usar fallback
  const brandLogos = useMemo(() => {
    if (marcas && marcas.length > 0) {
      return marcas.map(marca => marca.logo);
    }
    return FALLBACK_LOGOS;
  }, [marcas]);
  
  // Duplicar para loop infinito
  const logos = useMemo(() => [...brandLogos, ...brandLogos, ...brandLogos], [brandLogos]);

  // Animación del título con ScrollTrigger
  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.brands-badge', 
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

    gsap.fromTo('.brands-title', 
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
  }, { scope: sectionRef });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    gsap.set(track, { x: 0 });
    const totalWidth = track.scrollWidth / 3;
    
    marqueeTween.current = gsap.to(track, {
      x: -totalWidth,
      duration: 40,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: (x) => `${parseFloat(x) % totalWidth}px`,
      },
    });
    
    return () => {
      marqueeTween.current?.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    gsap.to(marqueeTween.current, { timeScale: 0.3, duration: 0.5 });
  };
  
  const handleMouseLeave = () => {
    gsap.to(marqueeTween.current, { timeScale: 1, duration: 0.5 });
  };

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 overflow-hidden bg-secondary-900">
      {/* Patrón de fondo sutil */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      {/* Gradientes decorativos */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent" />

      <div className="container mx-auto px-4 mb-12 md:mb-16 relative z-10">
        {/* Header centrado */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="brands-badge inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/70 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-4">
            Marcas de confianza
          </span>
          <h2 className="brands-title text-3xl sm:text-4xl md:text-5xl font-display uppercase text-white mb-4 leading-tight">
            TRABAJAMOS CON LAS MEJORES MARCAS
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Partners oficiales de las marcas líderes en equipamiento deportivo mundial
          </p>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Gradientes laterales para efecto de desvanecimiento */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-secondary-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-secondary-900 to-transparent z-10 pointer-events-none" />

        {/* Marquee Track */}
        <div
          ref={trackRef}
          className="flex py-8"
          style={{ willChange: 'transform' }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-6 sm:mx-10 md:mx-14"
            >
              <div className="group relative w-36 h-24 sm:w-44 sm:h-28 md:w-52 md:h-32 flex items-center justify-center">
                {/* Logo */}
                <img
                  src={logo}
                  alt={`Brand ${(index % brandLogos.length) + 1}`}
                  className="max-w-[70%] max-h-[60%] object-contain filter brightness-0 invert opacity-60 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats o información adicional */}
      <div className="container mx-auto px-4 mt-12 md:mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { value: '50+', label: 'Marcas aliadas' },
            { value: '10K+', label: 'Productos' },
            { value: '15+', label: 'Años de experiencia' },
            { value: '100%', label: 'Originales' },
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-display text-primary-500 mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};