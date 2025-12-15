import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ArrowLeft, Share2, User, Tag } from 'lucide-react';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { NovedadCard } from '../components/novedades';
import { getNovedadPorSlug, novedadesMock } from '../data/novedadesMock';
import { NOVEDAD_TIPO_CONFIG } from '../types/novedades';
import { useMemo } from 'react';

export const NovedadDetalle = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const novedad = slug ? getNovedadPorSlug(slug) : undefined;
  
  // Novedades relacionadas (mismo tipo, excluyendo la actual)
  const relacionadas = useMemo(() => {
    if (!novedad) return [];
    return novedadesMock
      .filter(n => n.tipo === novedad.tipo && n.id !== novedad.id)
      .slice(0, 3);
  }, [novedad]);

  if (!novedad) {
    return (
      <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <span className="text-8xl block mb-6">🏀</span>
          <h1 className="text-3xl font-bold text-secondary-800 mb-4">
            Novedad no encontrada
          </h1>
          <p className="text-gray-600 mb-8">
            La novedad que buscás no existe o fue eliminada.
          </p>
          <Link 
            to="/novedades"
            className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
            Volver a Novedades
          </Link>
        </div>
      </div>
    );
  }

  const config = NOVEDAD_TIPO_CONFIG[novedad.tipo];
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: novedad.titulo,
          text: novedad.descripcion,
          url: window.location.href,
        });
      } catch {
        // Usuario canceló o error
      }
    } else {
      // Fallback: copiar al portapapeles
      navigator.clipboard.writeText(window.location.href);
      alert('¡Enlace copiado al portapapeles!');
    }
  };

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Hero de la novedad */}
      <section className="relative h-[50vh] md:h-[60vh] bg-secondary-900 overflow-hidden">
        {/* Imagen de fondo */}
        <div className="absolute inset-0">
          <img 
            src={novedad.imagen} 
            alt={novedad.titulo}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary-900 via-secondary-900/70 to-transparent" />
        </div>
        
        {/* Contenido del hero */}
        <div className="relative h-full container mx-auto px-4 flex flex-col justify-end pb-12">
          <AnimatedSection animation="fade-up">
            {/* Navegación */}
            <button
              onClick={() => navigate('/novedades')}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Volver a Novedades</span>
            </button>
            
            {/* Badge tipo */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`${config.bgColor} ${config.color} px-4 py-1.5 rounded-full text-sm font-semibold inline-flex items-center gap-2`}>
                <span>{config.icon}</span>
                {config.label}
              </span>
              {novedad.destacado && (
                <span className="bg-primary-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                  ⭐ Destacado
                </span>
              )}
            </div>
            
            {/* Título */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight max-w-4xl">
              {novedad.titulo}
            </h1>
            
            {/* Subtítulo */}
            {novedad.subtitulo && (
              <p className="text-xl md:text-2xl text-gray-300 mb-6 max-w-3xl">
                {novedad.subtitulo}
              </p>
            )}
            
            {/* Meta información */}
            <div className="flex flex-wrap items-center gap-6 text-gray-300">
              <span className="flex items-center gap-2">
                <Calendar size={18} />
                {formatDate(novedad.fecha)}
              </span>
              {novedad.ubicacion && (
                <span className="flex items-center gap-2">
                  <MapPin size={18} />
                  {novedad.ubicacion}
                </span>
              )}
              {novedad.autor && (
                <span className="flex items-center gap-2">
                  <User size={18} />
                  {novedad.autor}
                </span>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contenido principal */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Contenido del artículo */}
            <article className="flex-1 max-w-3xl">
              <AnimatedSection animation="fade-up" delay={0.1}>
                {/* Descripción principal */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
                  <p className="text-xl text-gray-700 leading-relaxed mb-6">
                    {novedad.descripcion}
                  </p>
                  
                  {/* Contenido HTML si existe */}
                  {novedad.contenido && (
                    <div 
                      className="prose prose-lg max-w-none text-gray-700"
                      dangerouslySetInnerHTML={{ __html: novedad.contenido }}
                    />
                  )}
                  
                  {/* Galería de imágenes */}
                  {novedad.imagenes && novedad.imagenes.length > 0 && (
                    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
                      {novedad.imagenes.map((img, index) => (
                        <div key={index} className="aspect-square rounded-lg overflow-hidden">
                          <img 
                            src={img} 
                            alt={`${novedad.titulo} - imagen ${index + 1}`}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80';
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Etiquetas */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
                  <h3 className="font-semibold text-secondary-800 mb-4 flex items-center gap-2">
                    <Tag size={18} />
                    Etiquetas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {novedad.etiquetas.map((etiqueta) => (
                      <span 
                        key={etiqueta}
                        className="px-3 py-1.5 bg-secondary-100 text-secondary-700 rounded-full text-sm hover:bg-primary-100 hover:text-primary-700 transition-colors"
                      >
                        #{etiqueta}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Acciones */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 bg-secondary-100 hover:bg-secondary-200 text-secondary-700 font-medium px-5 py-3 rounded-lg transition-colors"
                  >
                    <Share2 size={18} />
                    Compartir
                  </button>
                  <Link 
                    to="/novedades"
                    className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-medium px-5 py-3 rounded-lg transition-colors"
                  >
                    <ArrowLeft size={18} />
                    Ver más novedades
                  </Link>
                </div>
              </AnimatedSection>
            </article>
            
            {/* Sidebar */}
            <aside className="lg:w-80 flex-shrink-0">
              <div className="sticky top-24 space-y-8">
                {/* CTA Newsletter */}
                <AnimatedSection animation="slide-left" delay={0.2}>
                  <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-6 text-white">
                    <h3 className="text-lg font-bold mb-3">
                      📬 No te pierdas nada
                    </h3>
                    <p className="text-sm text-white/80 mb-4">
                      Suscribite y recibí las novedades en tu correo.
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
                
                {/* Novedades relacionadas */}
                {relacionadas.length > 0 && (
                  <AnimatedSection animation="slide-left" delay={0.3}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <h3 className="font-bold text-secondary-800 mb-4">
                        📌 Relacionados
                      </h3>
                      <div className="space-y-4">
                        {relacionadas.map((rel) => (
                          <NovedadCard 
                            key={rel.id} 
                            novedad={rel} 
                            variant="compact"
                          />
                        ))}
                      </div>
                    </div>
                  </AnimatedSection>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Más novedades */}
      {relacionadas.length > 0 && (
        <section className="py-12 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <AnimatedSection animation="fade-up">
              <h2 className="text-2xl md:text-3xl font-bold text-secondary-800 mb-8 text-center">
                Más {config.label.toLowerCase()}s que te pueden interesar
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relacionadas.map((rel) => (
                  <NovedadCard key={rel.id} novedad={rel} />
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}
    </div>
  );
};
