import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  X,
  Phone,
  Mail,
  MessageCircle,
  Shield,
  Sparkles,
  Loader2
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { usePisosDeportivos } from '../hooks/usePisosDeportivos';
import { APP_CONFIG } from '../utils/constants';
import type { 
  Beneficio, 
  TipoPiso, 
  PasoInstalacion, 
  ImagenGaleria 
} from '../types/pisosDeportivos';

// Componente de carga
const PantallaCarga = () => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center">
      <Loader2 className="w-12 h-12 text-primary-500 animate-spin mx-auto mb-4" />
      <p className="text-secondary-900 text-lg">Cargando...</p>
    </div>
  </div>
);

// Componente de error
const PantallaError = ({ mensaje }: { mensaje: string }) => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center max-w-md mx-auto px-4">
      <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-secondary-900 mb-2">Error al cargar</h2>
      <p className="text-gray-600 mb-6">{mensaje}</p>
      <Button onClick={() => window.location.reload()}>
        Reintentar
      </Button>
    </div>
  </div>
);

export const ProfessionalFlooring = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  // Obtener datos de la API
  const { data: datos, isLoading: cargando, error } = usePisosDeportivos();

  // Datos de contacto desde constants
  const contacto = APP_CONFIG.contact;

  // Estados de carga y error
  if (cargando) return <PantallaCarga />;
  if (error) return <PantallaError mensaje="No se pudieron cargar los datos. Por favor, intenta nuevamente." />;
  if (!datos) return <PantallaError mensaje="No hay datos disponibles." />;

  // Datos desestructurados
  const { 
    hero, 
    beneficios, 
    tiposPisos, 
    procesoInstalacion, 
    galeria, 
    categoriasGaleria 
  } = datos;
  
  const filteredGallery = selectedCategory === 'Todos' 
    ? galeria 
    : galeria.filter(item => item.categoria === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${hero.imagenFondo})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-secondary-900/85 to-black/80" />
        
        <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 text-center text-white">
          <Badge className="mb-6 text-base px-6 py-3">
            {hero.etiqueta}
          </Badge>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-display mb-6 leading-tight">
            {hero.titulo}
            <span className="block text-primary-400">{hero.tituloDestacado}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-12 leading-relaxed">
            {hero.descripcion}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#tipos-pisos">
              <Button size="lg" className="px-8 py-4 text-lg">
                {hero.botonPrincipal}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
            <a href="#contacto">
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-4 text-lg border-2 border-white text-white hover:bg-white hover:text-secondary-900"
              >
                {hero.botonSecundario}
              </Button>
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2" />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary-900 mb-6">
              ¿Por Qué Elegirnos?
            </h2>
            <p className="text-lg md:text-xl text-gray-700">
              Más de 20 años de experiencia instalando pisos deportivos de primer nivel en todo el país
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beneficios.map((beneficio: Beneficio, index: number) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-500 group"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                  <CheckCircle2 className="w-8 h-8 text-primary-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                  {beneficio.titulo}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {beneficio.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flooring Types Section */}
      <section id="tipos-pisos" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary-900 mb-6">
              Nuestras Soluciones
            </h2>
            <p className="text-lg md:text-xl text-gray-700">
              Una amplia gama de opciones para cada necesidad deportiva, presupuesto y aplicación
            </p>
          </div>

          <div className="space-y-16">
            {tiposPisos.map((tipo: TipoPiso, index: number) => (
              <div 
                key={tipo.id}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl group">
                    <img
                      src={tipo.imagen}
                      alt={tipo.nombre}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Badge className="mb-4">{tipo.etiqueta}</Badge>
                  <h3 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-4">
                    {tipo.nombre}
                  </h3>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {tipo.descripcion}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-bold text-secondary-900 mb-3 text-lg">
                      Características Principales:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {tipo.caracteristicas.slice(0, 4).map((caracteristica: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600">
                          <CheckCircle2 className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{caracteristica}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Certifications */}
                  <div className="mb-6">
                    <h4 className="font-bold text-secondary-900 mb-3 text-lg">
                      Certificaciones:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {tipo.certificaciones.map((cert: string, idx: number) => (
                        <span 
                          key={idx}
                          className="px-3 py-1 bg-primary-50 text-primary-700 text-sm font-medium rounded-full"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button className="group">
                    Más Información
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Process Section */}
      <section className="py-20 md:py-28 bg-secondary-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)',
          }} />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Nuestro Proceso de Instalación
            </h2>
            <p className="text-lg md:text-xl text-gray-300">
              Un proceso probado y perfeccionado que garantiza resultados excepcionales
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {procesoInstalacion.map((paso: PasoInstalacion) => (
              <div 
                key={paso.numero}
                className="relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-primary-500 transition-all duration-300 group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {paso.numero}
                </div>

                <h3 className="text-2xl font-bold mb-3 mt-4">
                  {paso.titulo}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {paso.descripcion}
                </p>

                <div className="inline-flex items-center gap-2 text-primary-400 text-sm font-semibold">
                  <span>Duración: {paso.duracion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-secondary-900 mb-6">
              Galería de Proyectos
            </h2>
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              Explora algunos de nuestros trabajos más destacados
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3">
              {categoriasGaleria.map((category: string) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-primary-500 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredGallery.map((item: ImagenGaleria, index: number) => (
              <div
                key={item.id}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-gray-200 hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary-400 text-sm font-bold mb-1">{item.categoria}</span>
                  <h3 className="text-white font-bold text-lg">{item.titulo}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Mismo diseño que TablerosMarcadores */}
      <section id="contacto" className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative h-64 lg:h-auto lg:min-h-[600px]">
            <img 
              src="/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg" 
              alt="Instalación de pisos deportivos" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 via-secondary-900/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-secondary-900/30 lg:to-secondary-900" />
            <div className="absolute bottom-6 left-6 right-6 lg:right-auto lg:max-w-xs bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="flex items-center gap-4 text-white">
                <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-2xl font-bold">15 Años</div>
                  <div className="text-sm text-gray-300">Garantía estructural</div>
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
                ¿Listo para Transformar
                <span className="text-primary-400"> tu Espacio?</span>
              </h2>
              
              <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                Nuestro equipo de expertos está listo para ayudarte a encontrar la solución perfecta para tu instalación deportiva.
              </p>

              <div className="space-y-4 mb-10">
                <a 
                  href={`tel:${contacto.phone}`} 
                  className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-primary-500/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <Phone className="w-5 h-5 text-primary-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm text-gray-400">Llámanos</div>
                    <div className="font-semibold">{contacto.phone}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 ml-auto group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                </a>

                <a 
                  href={`mailto:${contacto.email}`} 
                  className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-primary-500/50 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <Mail className="w-5 h-5 text-primary-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-white">
                    <div className="text-sm text-gray-400">Escríbenos</div>
                    <div className="font-semibold">{contacto.email}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 ml-auto group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
                </a>

                <a 
                  href={`https://wa.me/${contacto.whatsapp.replace(/[^0-9]/g, '')}`} 
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-600/20 to-green-500/10 hover:from-green-600/30 hover:to-green-500/20 rounded-xl border border-green-500/30 hover:border-green-500/50 transition-all duration-300 group"
                >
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

      {/* Lightbox */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-primary-400 transition-colors z-50"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={filteredGallery[selectedImage].url}
              alt={filteredGallery[selectedImage].alt}
              className="w-full h-auto rounded-lg"
            />
            <div className="text-white text-center mt-6">
              <span className="text-primary-400 font-bold">{filteredGallery[selectedImage].categoria}</span>
              <h3 className="text-2xl font-bold mt-2">{filteredGallery[selectedImage].titulo}</h3>
            </div>
          </div>

          {/* Navigation */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {filteredGallery.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === selectedImage ? 'w-8 bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};