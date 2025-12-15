
import { useState, useMemo } from 'react';
import { Calendar, TrendingUp, Trophy, Sparkles } from 'lucide-react';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { NovedadesGrid, NovedadesFiltros, NovedadCard } from '../components/novedades';
import { novedadesMock, getNovedadesDestacadas } from '../data/novedadesMock';
import type { NovedadTipo } from '../types/novedades';

export const Novedades = () => {
  const [tipoFiltro, setTipoFiltro] = useState<NovedadTipo | 'todos'>('todos');
  
  // Novedades filtradas
  const novedadesFiltradas = useMemo(() => {
    const ordenadas = [...novedadesMock].sort((a, b) => 
      new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
    
    if (tipoFiltro === 'todos') return ordenadas;
    return ordenadas.filter(n => n.tipo === tipoFiltro);
  }, [tipoFiltro]);

  // Novedades destacadas para la sidebar
  const destacadas = useMemo(() => getNovedadesDestacadas(), []);

  // Estadísticas rápidas
  const stats = useMemo(() => ({
    total: novedadesMock.length,
    eventos: novedadesMock.filter(n => n.tipo === 'evento').length,
    proyectos: novedadesMock.filter(n => n.tipo === 'proyecto').length,
    logros: novedadesMock.filter(n => n.tipo === 'logro').length,
  }), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary-50 to-white">
      {/* Hero Section - Diseño impactante */}
      <section className="relative bg-secondary-900 text-white overflow-hidden">
        {/* Patrón de fondo dinámico */}
        <div className="absolute inset-0">
          {/* Gradiente base */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 via-secondary-900 to-secondary-900" />
          
          {/* Círculos decorativos animados */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
          
          {/* Patrón de líneas */}
          <div className="absolute inset-0 opacity-5">
            <div className="h-full w-full" style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 10px,
                rgba(255,255,255,0.1) 10px,
                rgba(255,255,255,0.1) 20px
              )`
            }} />
          </div>
        </div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-28">
          <AnimatedSection animation="fade-up">
            {/* Badge superior */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm font-medium border border-white/20">
                <Sparkles size={16} className="text-yellow-400" />
                Lo último de Stadium Deportes
              </span>
            </div>
            
            {/* Título principal */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display mb-6 text-center leading-tight">
              <span className="block">Novedades</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-orange-400">
                & Eventos
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-center max-w-3xl mx-auto text-gray-300 mb-10">
              Descubrí las últimas noticias, eventos exclusivos y proyectos que estamos desarrollando en el mundo del básquet
            </p>
            
            {/* Estadísticas rápidas */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-xl border border-white/10">
                <div className="p-2 bg-primary-500/30 rounded-lg">
                  <Calendar size={24} className="text-primary-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.eventos}</p>
                  <p className="text-sm text-gray-400">Eventos</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-xl border border-white/10">
                <div className="p-2 bg-purple-500/30 rounded-lg">
                  <TrendingUp size={24} className="text-purple-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.proyectos}</p>
                  <p className="text-sm text-gray-400">Proyectos</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-xl border border-white/10">
                <div className="p-2 bg-yellow-500/30 rounded-lg">
                  <Trophy size={24} className="text-yellow-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.logros}</p>
                  <p className="text-sm text-gray-400">Logros</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
        
        {/* Onda decorativa inferior */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path 
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
              className="fill-secondary-50"
            />
          </svg>
        </div>
      </section>

      {/* Sección de filtros */}
      <section className="py-8 bg-secondary-50 sticky top-0 z-30 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in">
            <NovedadesFiltros 
              tipoActivo={tipoFiltro} 
              onTipoChange={setTipoFiltro}
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Grid principal de novedades */}
            <div className="flex-1">
              <AnimatedSection animation="fade-up" delay={0.2}>
                <NovedadesGrid 
                  novedades={novedadesFiltradas} 
                  showFeatured={tipoFiltro === 'todos'}
                />
              </AnimatedSection>
            </div>
            
            {/* Sidebar - Solo en desktop */}
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-32 space-y-8">
                {/* Newsletter */}
                <AnimatedSection animation="slide-left" delay={0.3}>
                  <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-6 text-white">
                    <h3 className="text-xl font-bold mb-3">
                      📬 Suscribite al Newsletter
                    </h3>
                    <p className="text-sm text-white/80 mb-4">
                      Recibí las últimas novedades y ofertas exclusivas directamente en tu correo.
                    </p>
                    <input 
                      type="email" 
                      placeholder="tu@email.com"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 mb-3"
                    />
                    <button className="w-full bg-white text-primary-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                      Suscribirme
                    </button>
                  </div>
                </AnimatedSection>

                {/* Novedades destacadas */}
                <AnimatedSection animation="slide-left" delay={0.4}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
                      <span className="text-2xl">⭐</span>
                      Lo más destacado
                    </h3>
                    <div className="space-y-4">
                      {destacadas.slice(0, 4).map((novedad) => (
                        <NovedadCard 
                          key={novedad.id} 
                          novedad={novedad} 
                          variant="compact"
                        />
                      ))}
                    </div>
                  </div>
                </AnimatedSection>

                {/* Etiquetas populares */}
                <AnimatedSection animation="slide-left" delay={0.5}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-secondary-800 mb-4 flex items-center gap-2">
                      <span className="text-2xl">🏷️</span>
                      Etiquetas populares
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {['básquet', 'evento', 'instalación', 'liga nacional', '3x3', 'tecnología', 'campus'].map((tag) => (
                        <span 
                          key={tag}
                          className="px-3 py-1.5 bg-secondary-100 text-secondary-700 rounded-full text-sm hover:bg-primary-100 hover:text-primary-700 cursor-pointer transition-colors"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-secondary-900 text-white relative overflow-hidden">
        {/* Decoración */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-primary-500 rounded-full filter blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-orange-500 rounded-full filter blur-3xl" />
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <AnimatedSection animation="scale">
            <span className="text-6xl mb-6 block">🏀</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Tenés una noticia para compartir?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Si tu club, institución o evento quiere aparecer en nuestras novedades, contactanos y contanos tu historia.
            </p>
            <a 
              href="/contacto"
              className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-primary-500/30"
            >
              Contactanos
              <span>→</span>
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};
