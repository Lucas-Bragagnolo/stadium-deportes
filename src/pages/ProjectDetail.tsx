import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  User, 
  Ruler, 
  Clock,
  CheckCircle2,
  X,
  Loader2
} from 'lucide-react';
import { useProjectDetail } from '../hooks/useProjects';
import { Button } from '../components/ui/Button';

export const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: project, isLoading, isError } = useProjectDetail(slug || '');
  
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary-500 mx-auto mb-4" />
          <p className="text-gray-500">Cargando proyecto...</p>
        </div>
      </div>
    );
  }

  // Error or not found state
  if (isError || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">Proyecto no encontrado</h1>
          <Link to="/">
            <Button>Volver al inicio</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${project.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        
        <div className="relative z-10 h-full flex flex-col">
          {/* Back Button */}
          <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-8">
            <Link to="/">
              <button className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full border border-white/30 transition-all duration-300">
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Volver</span>
              </button>
            </Link>
          </div>

          {/* Hero Content */}
          <div className="flex-1 flex items-end pb-12 md:pb-16 lg:pb-20">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
              <div className="max-w-4xl text-white space-y-4 md:space-y-6">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-primary-500 text-white text-sm font-bold uppercase tracking-wider rounded-full">
                    {project.badge}
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold font-display leading-tight">
                  {project.title}
                </h1>
                
                <p className="text-lg md:text-xl lg:text-2xl text-gray-200 leading-relaxed">
                  {project.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Info Bar */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <div>
                <p className="text-gray-500 text-xs">Ubicación</p>
                <p className="font-semibold text-secondary-900">{project.location}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <div>
                <p className="text-gray-500 text-xs">Cliente</p>
                <p className="font-semibold text-secondary-900">{project.client}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <div>
                <p className="text-gray-500 text-xs">Finalización</p>
                <p className="font-semibold text-secondary-900">{project.completionDate}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <div>
                <p className="text-gray-500 text-xs">Área</p>
                <p className="font-semibold text-secondary-900">{project.area}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary-500 flex-shrink-0" />
              <div>
                <p className="text-gray-500 text-xs">Duración</p>
                <p className="font-semibold text-secondary-900">{project.duration}</p>
              </div>
            </div>
            
            {project.categories.length > 0 && (
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500 flex-shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs">Deportes</p>
                  <p className="font-semibold text-secondary-900">{project.categories.length}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-6">
                  Descripción del Proyecto
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-8">
                  Características Destacadas
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {project.features.map((feature, index) => (
                    <div 
                      key={index}
                      className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary-500 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                          <CheckCircle2 className="w-6 h-6 text-primary-500" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-secondary-900 mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-8">
                  Galería del Proyecto
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.gallery.map((image, index) => (
                    <div 
                      key={image.id}
                      className="group relative aspect-video rounded-xl overflow-hidden cursor-pointer bg-gray-200"
                      onClick={() => setSelectedImage(index)}
                    >
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
                          Ver imagen
                        </span>
                      </div>
                      {image.caption && (
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                          <p className="text-white text-sm">{image.caption}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Specifications */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 shadow-sm">
                  <h2 className="text-2xl md:text-3xl font-bold font-display text-secondary-900 mb-6">
                    Especificaciones Técnicas
                  </h2>
                  
                  <div className="space-y-4">
                    {project.specifications.map((spec, index) => (
                      <div 
                        key={index}
                        className="pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                      >
                        <p className="text-sm text-gray-500 mb-1">{spec.label}</p>
                        <p className="font-semibold text-secondary-900">{spec.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Categories */}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <h3 className="text-lg font-bold text-secondary-900 mb-4">
                      Deportes Compatibles
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.categories.map((category, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-primary-50 text-primary-700 text-sm font-medium rounded-full"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <Link to="/contacto">
                      <Button className="w-full">
                        Solicitar Cotización
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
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
            className="absolute top-4 right-4 text-white hover:text-primary-400 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={project.gallery[selectedImage].url}
              alt={project.gallery[selectedImage].alt}
              className="w-full h-auto rounded-lg"
            />
            {project.gallery[selectedImage].caption && (
              <p className="text-white text-center mt-4 text-lg">
                {project.gallery[selectedImage].caption}
              </p>
            )}
          </div>

          {/* Navigation */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {project.gallery.map((_, index) => (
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
