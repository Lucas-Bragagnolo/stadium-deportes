import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Producto } from "../../types/producto";
import { ProductCard } from "../ui/ProductCard";
import "./FeaturedProducts.css";

gsap.registerPlugin(ScrollTrigger);

interface FeaturedProductsProps {
  productos: Producto[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ productos }) => {
  const destacados = productos.filter((p) => p.destacado);
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Calcula cuántos productos mostrar según el tamaño de pantalla
  const getVisibleCount = () => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth >= 1400) return 5;
    if (window.innerWidth >= 1200) return 4;
    if (window.innerWidth >= 900) return 3;
    if (window.innerWidth >= 600) return 2;
    return 1.2;
  };

  const [visibleCount, setVisibleCount] = useState(getVisibleCount());

  React.useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Animación de entrada con ScrollTrigger
  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.featured-badge', 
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

    gsap.fromTo('.featured-title', 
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

    gsap.fromTo('.featured-product-item', 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, { scope: sectionRef });

  // GSAP animación al mover el slider
  useGSAP(
    () => {
      if (trackRef.current) {
        gsap.to(trackRef.current, {
          x: `-${(index * 100) / visibleCount}%`,
          duration: 0.6,
          ease: "power3.out",
        });
      }
    },
    { dependencies: [index, visibleCount] }
  );

  const maxIndex = Math.max(0, destacados.length - Math.floor(visibleCount));

  const next = () => setIndex((prev) => (prev < maxIndex ? prev + 1 : prev));
  const prev = () => setIndex((prev) => (prev > 0 ? prev - 1 : prev));

  if (destacados.length === 0) return null;

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 bg-white overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="featured-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-600 text-sm font-semibold uppercase tracking-wider mb-4">
              <Sparkles size={14} />
              Selección especial
            </span>
            <h2 className="featured-title text-3xl sm:text-4xl md:text-5xl font-display uppercase text-secondary-900 mb-4 leading-tight">
              PRODUCTOS DESTACADOS
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Los favoritos de nuestros clientes. Equipamiento de alta calidad para elevar tu rendimiento.
            </p>
          </div>
          
          {/* Controles de navegación - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={prev}
              disabled={index === 0}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                index > 0 
                  ? 'border-secondary-900 text-secondary-900 hover:bg-secondary-900 hover:text-white' 
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
              aria-label="Anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              disabled={index === maxIndex}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                index < maxIndex 
                  ? 'border-secondary-900 text-secondary-900 hover:bg-secondary-900 hover:text-white' 
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
              aria-label="Siguiente"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="relative -mx-4 px-4">
          {/* Gradientes de fade */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none hidden md:block" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none hidden md:block" />

          <div className="overflow-hidden">
            <div className="slider-track flex" ref={trackRef}>
              {destacados.map((producto) => (
                <div
                  className="featured-product-item flex-shrink-0 px-2 md:px-3"
                  key={producto.id}
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <ProductCard product={producto} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress indicators - Mobile */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`transition-all duration-300 rounded-full ${
                i === index
                  ? 'w-8 h-2 bg-primary-500'
                  : 'w-2 h-2 bg-gray-300'
              }`}
              aria-label={`Ir a grupo ${i + 1}`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 md:mt-16">
          <Link
            to="/productos"
            className="group inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-sm sm:text-base transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 hover:scale-105"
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

export default FeaturedProducts;