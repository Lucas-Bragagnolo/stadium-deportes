
import React, { useRef, useEffect } from "react";
import gsap from "gsap";

const BRAND_LOGOS: string[] = [
  '/stadium-deportes/assets/marcas/wilson.png',
  '/stadium-deportes/assets/marcas/donnay.png',
  '/stadium-deportes/assets/marcas/adidas.svg',
  '/stadium-deportes/assets/marcas/mikasa.png',
  '/stadium-deportes/assets/marcas/penalty.jpg',
  '/stadium-deportes/assets/marcas/topper.svg',
  '/stadium-deportes/assets/marcas/molten.png'
];

export const BrandsMarquee = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTween = useRef<gsap.core.Tween | null>(null);
  // Duplicar para loop infinito
  const logos = [...BRAND_LOGOS, ...BRAND_LOGOS];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    gsap.set(track, { x: 0 });
    const totalWidth = track.scrollWidth / 2;
    marqueeTween.current = gsap.to(track, {
      x: -totalWidth,
      duration: 35,
      ease: "linear",
      repeat: -1,
      modifiers: {
        x: (x) => `${parseFloat(x) % totalWidth}px`,
      },
    });
    return () => {
      marqueeTween.current?.kill();
    };
  }, []);

  // Pausar y reanudar animación al pasar el mouse
  const handleMouseEnter = () => {
    marqueeTween.current?.pause();
  };
  const handleMouseLeave = () => {
    marqueeTween.current?.resume();
  };

  return (
    <section className="py-16 bg-transparent overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
            Trabajamos con las mejores marcas
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Marcas líderes en el mundo del básquet que confían en nuestros servicios 
            y productos para brindar la mejor experiencia deportiva.
          </p>
        </div>

        {/* Marquee Container */}
        <div className="relative">
          {/* Gradientes laterales para efecto de desvanecimiento */}
          <div className="absolute left-0 top-0 bottom-0 w-20  pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20  z-10 pointer-events-none"></div>

          {/* Marquee Track animado con GSAP */}
          <div
            ref={trackRef}
            className="flex"
            style={{ willChange: 'transform' }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-8 md:mx-12"
              >
                <div className="w-32 h-20 md:w-40 md:h-24 flex items-center justify-center bg-white transition-all duration-300 group">
                  <img
                    src={logo}
                    alt={`Brand ${index + 1}`}
                    className="max-w-full max-h-full object-contain group-hover:grayscale-0 transition-all duration-300 p-4"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Información adicional */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Y muchas marcas más que eligen nuestros productos y servicios profesionales
          </p>
        </div>
      </div>
    </section>
  );
};