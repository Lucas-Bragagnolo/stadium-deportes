import { useRef } from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { DeportesCarousel } from '../components/home/DeportesCarousel';
import { ProjectHeroCarousel } from '../components/home/FlooringPartners';
import { BrandsMarquee } from '../components/home/BrandsMarquee';
import FeaturedProducts from '../components/home/FeaturedProducts';
import { CategoryProducts } from '../components/home/CategoryProducts';
import { productosMock } from '../data/productosMock';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Package, Shield, Headphones, CreditCard, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Home = () => {
  const newsletterRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  // Animaciones para Newsletter
  useGSAP(() => {
    if (!newsletterRef.current) return;

    gsap.fromTo('.newsletter-content > *', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: newsletterRef.current,
          start: 'top 80%',
        }
      }
    );
  }, { scope: newsletterRef });

  // Animaciones para Trust Indicators
  useGSAP(() => {
    if (!trustRef.current) return;

    gsap.fromTo('.trust-item', 
      { opacity: 0, y: 40, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: trustRef.current,
          start: 'top 85%',
        }
      }
    );
  }, { scope: trustRef });

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Hero Slider - Full Screen */}
      <HeroSlider />
      
      {/* Deportes Carousel */}
      <DeportesCarousel />

      {/* Artículos por Categoría */}
      <CategoryProducts maxProducts={8} />

      {/* Marcas Marquee - Dark Section */}
      <BrandsMarquee />
            
      {/* Proyectos/Estadios */}
      <ProjectHeroCarousel />

      {/* Productos Destacados */}
      <FeaturedProducts productos={productosMock} />

      {/* Newsletter Subscription - Diseño moderno */}
      <section ref={newsletterRef} className="relative py-20 md:py-28 overflow-hidden">
        {/* Fondo con gradiente */}
        <div className="absolute inset-0 bg-primary-500" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>
        
        {/* Elementos decorativos flotantes */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-black/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="newsletter-content max-w-3xl mx-auto text-center">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-semibold uppercase tracking-wider mb-6 backdrop-blur-sm border border-white/20">
              <Send size={14} />
              Newsletter exclusivo
            </span>

            {/* Título */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase text-white mb-4 leading-tight">
              ¡MANTENTE AL DÍA CON LAS NOVEDADES!
            </h2>
            
            {/* Descripción */}
            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-xl mx-auto">
              Suscríbete y recibe ofertas exclusivas, nuevos productos y tips para mejorar tu rendimiento
            </p>
            
            {/* Formulario */}
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="Ingresa tu email"
                  className="w-full px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-300"
                  required
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 bg-secondary-900 text-white px-8 py-4 rounded-full font-bold hover:bg-secondary-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-500 transition-all duration-300 hover:shadow-xl hover:shadow-black/20 hover:scale-105"
              >
                <span>Suscribirse</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            
            {/* Disclaimer */}
            <p className="text-white/50 text-sm mt-6">
              ✓ No enviamos spam · ✓ Cancelar en cualquier momento · ✓ 100% gratis
            </p>
          </div>
        </div>
      </section>
      
      {/* Trust Indicators - Diseño premium */}
      <section ref={trustRef} className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-100 text-secondary-700 text-sm font-semibold uppercase tracking-wider mb-4">
              ¿Por qué elegirnos?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase text-secondary-900 mb-4">
              LA MEJOR EXPERIENCIA DE COMPRA
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Nos comprometemos a brindarte el mejor servicio y productos de calidad premium
            </p>
          </div>

          {/* Grid de beneficios */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* Envío Gratis */}
            <div className="trust-item group p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-500">
                <Package className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="font-bold text-secondary-900 text-lg md:text-xl mb-2">Envío Gratis</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">En compras mayores a $50.000 a todo el país</p>
            </div>
            
            {/* Garantía */}
            <div className="trust-item group p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-secondary-900 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-secondary-900/30 group-hover:scale-110 transition-transform duration-500">
                <Shield className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="font-bold text-secondary-900 text-lg md:text-xl mb-2">Garantía Oficial</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Todos nuestros productos con garantía de fábrica</p>
            </div>
            
            {/* Soporte */}
            <div className="trust-item group p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-primary-500 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-500">
                <Headphones className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="font-bold text-secondary-900 text-lg md:text-xl mb-2">Soporte 24/7</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Atención personalizada siempre disponible</p>
            </div>
            
            {/* Pagos */}
            <div className="trust-item group p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-secondary-900 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-secondary-900/30 group-hover:scale-110 transition-transform duration-500">
                <CreditCard className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="font-bold text-secondary-900 text-lg md:text-xl mb-2">Pagos Seguros</h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">Transacciones 100% seguras y encriptadas</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};