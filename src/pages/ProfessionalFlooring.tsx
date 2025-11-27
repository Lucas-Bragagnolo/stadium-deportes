import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  X,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  flooringTypes, 
  installationProcess, 
  flooringBenefits, 
  flooringGallery 
} from '../data/flooringMock';

export const ProfessionalFlooring = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', ...Array.from(new Set(flooringGallery.map(item => item.category)))];
  
  const filteredGallery = selectedCategory === 'Todos' 
    ? flooringGallery 
    : flooringGallery.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-secondary-900/85 to-black/80" />
        
        <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 text-center text-white">
          <Badge className="mb-6 text-base px-6 py-3">
            Líderes en Pisos Deportivos Profesionales
          </Badge>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-display mb-6 leading-tight">
            Pisos Deportivos de
            <span className="block text-primary-400">Clase Mundial</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-12 leading-relaxed">
            Transformamos espacios deportivos con soluciones de piso certificadas internacionalmente, 
            diseñadas para máximo rendimiento, seguridad y durabilidad.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#tipos-pisos">
              <Button size="lg" className="px-8 py-4 text-lg">
                Explorar Soluciones
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
            <a href="#contacto">
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-4 text-lg border-2 border-white text-white hover:bg-white hover:text-secondary-900"
              >
                Solicitar Cotización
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
            {flooringBenefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-500 group"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors duration-300">
                  <CheckCircle2 className="w-8 h-8 text-primary-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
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
            {flooringTypes.map((type, index) => (
              <div 
                key={type.id}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl group">
                    <img
                      src={type.image}
                      alt={type.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Badge className="mb-4">{type.tagline}</Badge>
                  <h3 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-4">
                    {type.name}
                  </h3>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {type.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-bold text-secondary-900 mb-3 text-lg">
                      Características Principales:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {type.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600">
                          <CheckCircle2 className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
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
                      {type.certifications.map((cert, idx) => (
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
            {installationProcess.map((step) => (
              <div 
                key={step.number}
                className="relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-primary-500 transition-all duration-300 group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>

                <h3 className="text-2xl font-bold mb-3 mt-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {step.description}
                </p>

                <div className="inline-flex items-center gap-2 text-primary-400 text-sm font-semibold">
                  <span>Duración: {step.duration}</span>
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
              {categories.map((category) => (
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
            {filteredGallery.map((item, index) => (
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
                  <span className="text-primary-400 text-sm font-bold mb-1">{item.category}</span>
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contacto" className="py-20 md:py-28 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 80%, white 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6">
              ¿Listo para Transformar tu Espacio Deportivo?
            </h2>
            <p className="text-xl md:text-2xl text-gray-100 mb-12 leading-relaxed">
              Contáctanos hoy y recibe una consulta gratuita con nuestro equipo de expertos
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <a 
                href="tel:+54123456789"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 p-6 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-300 group"
              >
                <Phone className="w-8 h-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold mb-1">Teléfono</h3>
                <p className="text-sm text-gray-200">+54 123 456 789</p>
              </a>

              <a 
                href="mailto:info@stadium.com"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 p-6 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-300 group"
              >
                <Mail className="w-8 h-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold mb-1">Email</h3>
                <p className="text-sm text-gray-200">info@stadium.com</p>
              </a>

              <a 
                href="https://wa.me/54123456789"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 p-6 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-300 group"
              >
                <MessageCircle className="w-8 h-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold mb-1">WhatsApp</h3>
                <p className="text-sm text-gray-200">Chatear ahora</p>
              </a>
            </div>

            <Link to="/contacto">
              <Button size="lg" className="bg-white text-primary-700 hover:bg-gray-100 px-12 py-4 text-lg shadow-xl">
                Solicitar Cotización Gratuita
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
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
              <span className="text-primary-400 font-bold">{filteredGallery[selectedImage].category}</span>
              <h3 className="text-2xl font-bold mt-2">{filteredGallery[selectedImage].title}</h3>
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