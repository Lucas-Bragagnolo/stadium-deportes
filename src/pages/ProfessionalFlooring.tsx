import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Star, 
  Settings, 
  Award, 
  CheckCircle, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MessageSquare
} from 'lucide-react';
import { Button } from '../components/ui/Button';

// Datos de características técnicas
const TECHNICAL_FEATURES = [
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Material Premium",
    description: "Madera de alta calidad con propiedades de resistencia y absorción de impactos, seleccionada específicamente para uso deportivo profesional."
  },
  {
    icon: <Star className="w-8 h-8" />,
    title: "Acabado Profesional",
    description: "Sellado profesional que evita rayones y reflejos, ideal para transmisiones televisivas y competencias oficiales."
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: "Instalación Especializada",
    description: "Sistema de montaje flotante para una mejor absorción de impactos y máxima seguridad de los atletas durante el juego."
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: "Mantenimiento Sencillo",
    description: "Fácil de limpiar y mantener, con garantía de durabilidad extendida y resistencia al uso intensivo."
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Certificaciones FIBA",
    description: "Certificación FIBA Level 1 y 2, cumpliendo con los más altos estándares internacionales de calidad deportiva."
  }
];

// Datos de casos de éxito
const SUCCESS_CASES = [
  {
    id: 1,
    title: "Estadio Olímpico de la Ciudad",
    description: "Instalación completa de 2,400 m² de piso deportivo profesional para competencias internacionales.",
    image: "/assets/estadios/san-vicente.jpg"
  },
  {
    id: 2,
    title: "Club Atlético River Plate",
    description: "Renovación integral del piso de entrenamiento con tecnología anti-impacto de última generación.",
    image: "/assets/estadios/club-gei.jpg"
  },
  {
    id: 3,
    title: "Centro de Alto Rendimiento",
    description: "Múltiples canchas profesionales con sistema de amortiguación avanzado para entrenamientos de élite.",
    image: "/assets/estadios/estadio-gimnasia-ituzaingo.jpg"
  },
  {
    id: 4,
    title: "Universidad Nacional del Deporte",
    description: "Complejo deportivo universitario con 4 canchas profesionales certificadas FIBA Level 2.",
    image: "/assets/estadios/polideportivo-islas-malvinas.jpg"
  }
];

export const ProfessionalFlooring = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SUCCESS_CASES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SUCCESS_CASES.length) % SUCCESS_CASES.length);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
    alert('¡Gracias por tu interés! Te contactaremos pronto.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-primary-600">Inicio</Link>
            <span className="text-gray-400">/</span>
            <Link to="/equipamiento-profesional" className="text-gray-500 hover:text-primary-600">
              Equipamiento Profesional
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Pisos Deportivos</span>
          </nav>
        </div>
      </div>

      {/* Sección de Introducción */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6 animate-fade-in">
              Pisos Deportivos de Alto Rendimiento
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 animate-slide-up">
              Máxima calidad, durabilidad excepcional y cumplimiento total con las normativas FIBA. 
              La superficie perfecta para el básquet profesional.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-slide-up">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="font-semibold">✓ Certificación FIBA Level 1 & 2</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="font-semibold">✓ Garantía Extendida</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="font-semibold">✓ Instalación Profesional</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imagen Principal */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/pisos/piso-profesional-main.jpg"
                alt="Piso deportivo profesional en acción"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/assets/estadios/club-gei.jpg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-lg font-semibold">Cancha Profesional Certificada FIBA</p>
                <p className="text-primary-200">Máximo rendimiento y seguridad para atletas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Características Técnicas */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                Características Técnicas
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Nuestros pisos deportivos combinan tecnología de vanguardia con materiales premium 
                para ofrecer la mejor experiencia deportiva.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {TECHNICAL_FEATURES.map((feature, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sección de Casos de Éxito */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                Casos de Éxito
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Estadios y complejos deportivos que confían en nuestros pisos profesionales 
                para sus competencias más importantes.
              </p>
            </div>

            {/* Carrusel */}
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {SUCCESS_CASES.map((caseItem) => (
                    <div key={caseItem.id} className="w-full flex-shrink-0">
                      <div className="relative h-96 md:h-[500px]">
                        <img
                          src={caseItem.image}
                          alt={caseItem.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const fallbacks = [
                              "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
                              "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
                              "https://images.unsplash.com/photo-1594736797933-d0b2c2da808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80"
                            ];
                            e.currentTarget.src = fallbacks[caseItem.id % fallbacks.length];
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-8 left-8 right-8 text-white">
                          <h3 className="text-2xl md:text-3xl font-bold mb-3">
                            {caseItem.title}
                          </h3>
                          <p className="text-lg text-gray-200">
                            {caseItem.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Controles del carrusel */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all"
                aria-label="Anterior"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all"
                aria-label="Siguiente"
              >
                <ChevronRight size={24} />
              </button>

              {/* Indicadores */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {SUCCESS_CASES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide ? 'bg-white' : 'bg-white/50'
                    }`}
                    aria-label={`Ir a la diapositiva ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                Solicita tu Cotización
              </h2>
              <p className="text-xl text-gray-600">
                Cuéntanos sobre tu proyecto y te ayudaremos a encontrar la solución perfecta
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Formulario */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="Tu nombre completo"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      placeholder="+54 11 1234-5678"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Descripción del Proyecto *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                      placeholder="Cuéntanos sobre tu proyecto: dimensiones, uso previsto, ubicación, etc."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 text-lg font-semibold"
                  >
                    Enviar Solicitud
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </div>

              {/* Información de contacto */}
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-secondary-900 mb-6">
                    Información de Contacto
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-secondary-900">Teléfono</p>
                        <p className="text-gray-600">+54 11 1234-5678</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-secondary-900">Email</p>
                        <p className="text-gray-600">pisos@stadiumclaudia.com</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-secondary-900">WhatsApp</p>
                        <p className="text-gray-600">+54 9 11 1234-5678</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">
                    ¿Por qué elegir nuestros pisos?
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary-200" />
                      <span>Certificación FIBA internacional</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary-200" />
                      <span>Garantía extendida de 10 años</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary-200" />
                      <span>Instalación por técnicos certificados</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary-200" />
                      <span>Mantenimiento y soporte técnico</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};