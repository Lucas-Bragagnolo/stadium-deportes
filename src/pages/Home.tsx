import { HeroSlider } from '../components/home/HeroSlider';
import { DeportesCarousel } from '../components/home/DeportesCarousel';
import { ProjectHeroCarousel } from '../components/home/FlooringPartners';
import { BrandsMarquee } from '../components/home/BrandsMarquee';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import { productosMock } from '../data/productosMock';

export const Home = () => {
  return (
    <div className="min-h-screen">
      {/* slider */}
      <HeroSlider />
      
      {/*Deportes */}
      <AnimatedSection animation="fade-up" delay={0.2}>
        <DeportesCarousel />
      </AnimatedSection>

      {/* Marcas */}
      <AnimatedSection animation="fade-in" delay={0.4}>
        <BrandsMarquee />
      </AnimatedSection>

            
      {/* Estadios  */}
      <AnimatedSection animation="slide-left" delay={0.6}>
        <ProjectHeroCarousel />
      </AnimatedSection>

      {/* Productos destacados  */}
      <AnimatedSection animation="slide-left" delay={0.6}>
        <FeaturedProducts productos={productosMock} />
      </AnimatedSection>

      
      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
              ¡Mantente al día con las novedades!
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Suscríbete a nuestro newsletter y recibe ofertas exclusivas, nuevos productos y tips de basketball
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Ingresa tu email"
                className="flex-1 px-4 py-3 rounded-lg border border-primary-300 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600 transition-colors"
              >
                Suscribirse
              </button>
            </form>
            
            <p className="text-primary-200 text-sm mt-4">
              No enviamos spam. Puedes cancelar tu suscripción en cualquier momento.
            </p>
          </div>
        </div>
      </section>
      
      {/* Trust Indicators */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Envío Gratis</h3>
              <p className="text-secondary-600 text-sm">En compras mayores a $50.000</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Garantía</h3>
              <p className="text-secondary-600 text-sm">Productos con garantía oficial</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Soporte 24/7</h3>
              <p className="text-secondary-600 text-sm">Atención al cliente siempre disponible</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-semibold text-secondary-900 mb-2">Pagos Seguros</h3>
              <p className="text-secondary-600 text-sm">Transacciones 100% seguras</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};