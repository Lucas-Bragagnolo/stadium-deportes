import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  X,
  Phone,
  Mail,
  MessageCircle,
  Shield,
  Play,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Monitor,
  Clock
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useTablerosMarcadores } from '../hooks/useTablerosMarcadores';
import { useProducts } from '../hooks/useProducts';
import { APP_CONFIG } from '../utils/constants';
import type { SlideHero, Beneficio, PasoInstalacion, ImagenGaleria } from '../types/tablerosMarcadores';
import type { Producto } from '../types/producto';

// Componente de carga
const PantallaCarga = () => (
  <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
    <div className="text-center">
      <Loader2 className="w-12 h-12 text-primary-500 animate-spin mx-auto mb-4" />
      <p className="text-white text-lg">Cargando...</p>
    </div>
  </div>
);

// Componente de error
const PantallaError = ({ mensaje }: { mensaje: string }) => (
  <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
    <div className="text-center max-w-md mx-auto px-4">
      <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-white mb-2">Error al cargar</h2>
      <p className="text-gray-400 mb-6">{mensaje}</p>
      <Button onClick={() => window.location.reload()}>
        Reintentar
      </Button>
    </div>
  </div>
);

export const TablerosMarcadores = () => {
  // Estado local
  const [imagenSeleccionada, setImagenSeleccionada] = useState<number | null>(null);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('Todos');
  const [slideActual, setSlideActual] = useState(0);

  // Obtener datos de la API
  const { data: datos, isLoading: cargando, error } = useTablerosMarcadores();
  
  // Obtener todos los productos (igual que en la tienda) y filtrar por categoría en el cliente
  const { data: productosResponse } = useProducts({
    params: {
      limit: 100,
      soloActivos: true,
    }
  });
  
  // Filtrar productos que tengan la categoría "tableros-marcadores"
  const productosTableros = (productosResponse?.data || []).filter((producto: Producto) =>
    producto.categorias?.some(cat => cat.slug === 'tableros-marcadores')
  ).slice(0, 8); // Limitar a 8 productos

  // Autoplay del slider
  useEffect(() => {
    if (!datos?.slidesHero) return;
    
    const intervalo = setInterval(() => {
      setSlideActual((prev) => (prev + 1) % datos.slidesHero.length);
    }, 5000);

    return () => clearInterval(intervalo);
  }, [datos?.slidesHero]);

  // Funciones de navegación del slider
  const irAlSlide = (indice: number) => setSlideActual(indice);
  const siguienteSlide = () => {
    if (!datos?.slidesHero) return;
    setSlideActual((prev) => (prev + 1) % datos.slidesHero.length);
  };
  const slideAnterior = () => {
    if (!datos?.slidesHero) return;
    setSlideActual((prev) => (prev - 1 + datos.slidesHero.length) % datos.slidesHero.length);
  };

  // Estados de carga y error
  if (cargando) return <PantallaCarga />;
  if (error) return <PantallaError mensaje="No se pudieron cargar los datos. Por favor, intenta nuevamente." />;
  if (!datos) return <PantallaError mensaje="No hay datos disponibles." />;

  // Datos desestructurados
  const { 
    slidesHero, 
    beneficios, 
    procesoInstalacion, 
    galeria, 
    categoriasGaleria
  } = datos;
  
  // Datos de contacto desde constants
  const contacto = APP_CONFIG.contact;

  // Filtrar galería por categoría
  const galeriaFiltrada = categoriaSeleccionada === 'Todos' 
    ? galeria 
    : galeria.filter(item => item.categoria === categoriaSeleccionada);

  return (
    <div className="bg-white">
      {/* ============================================
          HERO SECTION - Slider
          ============================================ */}
      <div className="relative h-screen overflow-hidden">
        {/* Slides */}
        {slidesHero.map((slide: SlideHero, index: number) => {
          return (
            <div 
              key={slide.id}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === slideActual 
                  ? 'opacity-100 translate-x-0' 
                  : index < slideActual 
                    ? 'opacity-0 -translate-x-full' 
                    : 'opacity-0 translate-x-full'
              }`}
            >
              <div className="relative w-full h-full bg-secondary-900">
                {/* Fondo */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-20"
                  style={{ backgroundImage: 'url(/stadium-deportes/assets/juego-estrellas2.jpg)' }}
                />
                
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '60px 60px'
                }} />

                {/* Glow effects */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500 opacity-20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary-500 opacity-10 rounded-full blur-3xl" />

                {/* Content */}
                <div className="relative h-full flex items-center">
                  <div className="container mx-auto px-8 lg:px-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                      {/* Left - Text */}
                      <div className={`transition-all duration-700 delay-200 ${index === slideActual ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white/5 backdrop-blur-sm border border-primary-500/30 rounded-full">
                          <Sparkles className="w-4 h-4 text-primary-400" />
                          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">
                            {slide.etiqueta}
                          </span>
                        </div>
                        
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display mb-6 leading-tight">
                          <span className="text-white">{slide.titulo}</span>
                          <span className="block bg-gradient-to-r from-primary-400 via-primary-300 to-green-300 bg-clip-text text-transparent">
                            {slide.tituloDestacado}
                          </span>
                        </h1>
                        
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg">
                          {slide.descripcion}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 mb-10">
                          <a href="#tipos-tableros">
                            <Button size="lg" className="bg-primary-500 hover:opacity-90">
                              <Play className="w-5 h-5 mr-2" />
                              Explorar Productos
                            </Button>
                          </a>
                          <a href="#contacto">
                            <Button size="lg" variant="outline" className="border-2 border-primary-500/30 text-primary-400 hover:bg-white/5">
                              Cotización Gratuita
                            </Button>
                          </a>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
                          {slide.estadisticas.map((estadistica, i) => {
                            return (
                              <div key={i}>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-2xl font-bold text-primary-400">{estadistica.valor}</span>
                                </div>
                                <span className="text-sm text-gray-400">{estadistica.etiqueta}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right - Image */}
                      <div className={`hidden lg:flex items-center justify-center transition-all duration-700 delay-300 ${index === slideActual ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                        <div className="relative">
                          <div className="absolute -inset-4 bg-primary-500 opacity-20 blur-3xl rounded-3xl" />
                          <img 
                            src="/stadium-deportes/assets/tablero.png"
                            alt={`${slide.titulo} ${slide.tituloDestacado}`}
                            className="relative w-full max-w-lg rounded-2xl shadow-2xl"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Navigation Arrows */}
        <button 
          onClick={slideAnterior}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button 
          onClick={siguienteSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300"
          aria-label="Siguiente slide"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
          <div className="flex gap-2">
            {slidesHero.map((_, i) => (
              <button 
                key={i}
                onClick={() => irAlSlide(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === slideActual ? 'w-8 bg-primary-500' : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Ir al slide ${i + 1}`}
              />
            ))}
          </div>
          <span className="text-white/50 text-sm font-mono">
            {String(slideActual + 1).padStart(2, '0')} / {String(slidesHero.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* ============================================
          BENEFITS SECTION
          ============================================ */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary-50 to-transparent opacity-50" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-secondary-50 to-transparent opacity-50" />
        
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-4">
                Ventajas Competitivas
              </span>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary-900 mb-4">
                Tecnología que marca
                <span className="text-primary-500"> la Diferencia</span>
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-md lg:text-right">
              Cada detalle cuenta. Nuestros tableros combinan innovación, durabilidad y diseño.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {beneficios.map((beneficio: Beneficio, index: number) => {
              const esDestacado = index === 0 || index === 4;
              return (
                <div 
                  key={index}
                  className={`relative p-8 rounded-3xl transition-all duration-500 group cursor-pointer
                    ${esDestacado 
                      ? 'bg-gradient-to-br from-secondary-900 to-secondary-800 shadow-2xl shadow-secondary-900/20 hover:shadow-3xl hover:-translate-y-2' 
                      : 'bg-white hover:bg-gradient-to-br hover:from-primary-500 hover:to-primary-600 shadow-lg hover:shadow-2xl hover:-translate-y-2 border border-gray-100'
                    }`}
                >
                  <h3 className={`text-xl font-bold mb-3 transition-colors
                    ${esDestacado ? 'text-white' : 'text-secondary-900 group-hover:text-white'}`}>
                    {beneficio.titulo}
                  </h3>
                  
                  <p className={`leading-relaxed text-sm transition-colors
                    ${esDestacado ? 'text-gray-300' : 'text-gray-600 group-hover:text-white/90'}`}>
                    {beneficio.descripcion}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================
          PRODUCTOS SECTION
          ============================================ */}
      {productosTableros.length > 0 && (
        <section id="productos-tableros" className="py-20 md:py-28 bg-secondary-950 text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-primary-400 text-sm font-semibold mb-6">
                <Monitor className="w-4 h-4" />
                Tienda Online
              </span>
              <h2 className="text-secondary-800 text-4xl md:text-5xl font-bold font-display mb-6">
                Nuestros
                <span className="text-primary-400"> Productos</span>
              </h2>
              <p className="text-lg text-gray-400">
                Explora nuestra selección de tableros y marcadores profesionales
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {productosTableros.map((producto: Producto) => (
                <Link 
                  key={producto.id}
                  to={`/producto/${producto.id}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="aspect-square relative overflow-hidden bg-gray-100 p-4">
                    <img 
                      src={producto.imagenes?.[0]?.url || '/stadium-deportes/assets/placeholder.jpg'} 
                      alt={producto.nombre}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                    />
                    {producto.precioDeDescuento && producto.precioDeDescuento < producto.precio && (
                      <span className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                        -{Math.round((1 - producto.precioDeDescuento / producto.precio) * 100)}%
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-secondary-900 font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
                      {producto.nombre}
                    </h3>
                    <div className="flex items-center gap-2">
                      {producto.precioDeDescuento ? (
                        <>
                          <span className="text-primary-500 font-bold">${producto.precioDeDescuento.toLocaleString()}</span>
                          <span className="text-gray-400 text-sm line-through">${producto.precio.toLocaleString()}</span>
                        </>
                      ) : (
                        <span className="text-primary-500 font-bold">${producto.precio.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/productos?categoria=tableros-marcadores">
                <Button size="sm" className="bg-primary-500 hover:bg-primary-600 text-white whitespace-nowrap">
                  Ver Todos los Productos <ArrowRight className="inline-block ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ============================================
          INSTALLATION PROCESS SECTION
          ============================================ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1 bg-secondary-100 text-secondary-600 rounded-full text-sm font-semibold mb-4">
              Metodología Profesional
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary-900 mb-6">
              Del Concepto a la
              <span className="text-primary-500"> Realidad</span>
            </h2>
            <p className="text-lg text-gray-600">Un proceso estructurado que garantiza resultados excepcionales</p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-secondary-300 to-primary-500" />
            
            <div className="space-y-8 lg:space-y-0">
              {procesoInstalacion.map((paso: PasoInstalacion, index: number) => (
                <div key={paso.numero} className={`relative lg:flex lg:items-center lg:gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
                    <div className={`bg-gradient-to-br p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group
                      ${index === 0 ? 'from-primary-500 to-primary-600' : 
                        index === procesoInstalacion.length - 1 ? 'from-secondary-800 to-secondary-900' :
                        'from-white to-gray-50 border border-gray-100 hover:border-primary-300'}`}>
                      <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                        <span className={`text-sm font-semibold px-3 py-1 rounded-full
                          ${index === 0 || index === procesoInstalacion.length - 1 ? 'bg-white/20 text-white' : 'bg-primary-100 text-primary-600'}`}>
                          Paso {paso.numero}
                        </span>
                        <span className={`flex items-center gap-1 text-xs ${index === 0 || index === procesoInstalacion.length - 1 ? 'text-white/70' : 'text-gray-500'}`}>
                          <Clock className="w-3 h-3" />{paso.duracion}
                        </span>
                      </div>
                      <h3 className={`text-xl font-bold mb-2 ${index === 0 || index === procesoInstalacion.length - 1 ? 'text-white' : 'text-secondary-900'}`}>
                        {paso.titulo}
                      </h3>
                      <p className={`text-sm leading-relaxed ${index === 0 || index === procesoInstalacion.length - 1 ? 'text-white/80' : 'text-gray-600'}`}>
                        {paso.descripcion}
                      </p>
                    </div>
                  </div>
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full border-4 border-primary-500 items-center justify-center text-primary-500 font-bold shadow-lg z-10">
                    {paso.numero}
                  </div>
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          GALLERY SECTION
          ============================================ */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-gray-100 via-white to-gray-100">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-4 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-4">Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary-900">Proyectos Destacados</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categoriasGaleria.map((categoria) => (
                <button
                  key={categoria}
                  onClick={() => setCategoriaSeleccionada(categoria)}
                  className={`px-5 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${
                    categoriaSeleccionada === categoria
                      ? 'bg-secondary-900 text-white shadow-lg shadow-secondary-900/20'
                      : 'bg-white text-gray-600 hover:bg-secondary-100 border border-gray-200'
                  }`}
                >
                  {categoria}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            {galeriaFiltrada.map((item: ImagenGaleria, index: number) => {
              const clasesTamano = index === 0 ? 'md:col-span-2 md:row-span-2' : index === 3 ? 'md:col-span-2' : index === 5 ? 'md:row-span-2' : '';
              return (
                <div
                  key={item.id}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer bg-gray-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ${clasesTamano}`}
                  onClick={() => setImagenSeleccionada(index)}
                >
                  <img src={item.url} alt={item.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900 via-secondary-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="inline-block px-2 py-0.5 bg-primary-500 text-white text-xs font-bold rounded mb-2">{item.categoria}</span>
                      <h3 className="text-white font-bold text-lg">{item.titulo}</h3>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-4 h-4 text-white -rotate-45" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================
          CTA SECTION
          ============================================ */}
      <section id="contacto" className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative h-64 lg:h-auto lg:min-h-[600px]">
            <img src="/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg" alt="Instalación de tableros" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 via-secondary-900/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-secondary-900/30 lg:to-secondary-900" />
            <div className="absolute bottom-6 left-6 right-6 lg:right-auto lg:max-w-xs bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="flex items-center gap-4 text-white">
                <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-2xl font-bold">5 Años</div>
                  <div className="text-sm text-gray-300">Garantía en todos los productos</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary-900 py-16 px-6 lg:py-24 lg:px-16">
            <div className="max-w-lg mx-auto lg:mx-0">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/20 border border-primary-500/30 rounded-full text-primary-400 text-sm font-semibold mb-6">
                <Sparkles className="w-4 h-4" />
                Cotización Sin Compromiso
              </span>
              
              <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-6">
                ¿Listo para Dar el
                <span className="text-primary-400"> Siguiente Paso?</span>
              </h2>
              
              <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                Nuestro equipo de expertos está listo para ayudarte a encontrar la solución perfecta para tu instalación deportiva.
              </p>

              <div className="space-y-4 mb-10">
                <a href={`tel:${contacto.phone}`} className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-primary-500/50 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <Phone className="w-5 h-5 text-primary-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm text-gray-400">Llámanos</div>
                    <div className="font-semibold">{contacto.phone}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 ml-auto group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                </a>

                <a href={`mailto:${contacto.email}`} className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-primary-500/50 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <Mail className="w-5 h-5 text-primary-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm text-gray-400">Escríbenos</div>
                    <div className="font-semibold">{contacto.email}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 ml-auto group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                </a>

                <a href={`https://wa.me/${contacto.whatsapp.replace(/[^0-9]/g, '')}`} className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-600/20 to-green-500/10 hover:from-green-600/30 hover:to-green-500/20 rounded-xl border border-green-500/30 hover:border-green-500/50 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center group-hover:bg-green-500 transition-colors">
                    <MessageCircle className="w-5 h-5 text-green-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm text-green-400">Respuesta Inmediata</div>
                    <div className="font-semibold">WhatsApp Directo</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 ml-auto group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
                </a>
              </div>

              <Link to="/contacto" className="block">
                <Button size="lg" className="w-full bg-primary-500 hover:bg-primary-600 text-white py-4 text-lg shadow-xl shadow-primary-500/20">
                  Solicitar Cotización Personalizada
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          LIGHTBOX
          ============================================ */}
      {imagenSeleccionada !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setImagenSeleccionada(null)}>
          <button onClick={() => setImagenSeleccionada(null)} className="absolute top-4 right-4 text-white hover:text-primary-400 transition-colors z-50">
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={galeriaFiltrada[imagenSeleccionada].url} alt={galeriaFiltrada[imagenSeleccionada].alt} className="w-full h-auto rounded-lg" />
            <div className="text-white text-center mt-6">
              <span className="text-primary-400 font-bold">{galeriaFiltrada[imagenSeleccionada].categoria}</span>
              <h3 className="text-2xl font-bold mt-2">{galeriaFiltrada[imagenSeleccionada].titulo}</h3>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {galeriaFiltrada.map((_, index) => (
              <button
                key={index}
                onClick={(e) => { e.stopPropagation(); setImagenSeleccionada(index); }}
                className={`w-2 h-2 rounded-full transition-all ${index === imagenSeleccionada ? 'w-8 bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
