import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProfessionalEquipmentDetail } from '../hooks/useProfessionalEquipment';
import { Button } from '../components/ui/Button';
import { QuoteRequestModal } from '../components/professional/QuoteRequestModal';
import { Loader } from '../components/ui/Loader';

export const ProfessionalEquipmentDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  // Usar el hook para obtener datos de la API
  const { data: equipment, isLoading, error } = useProfessionalEquipmentDetail(id);

  // Estado de carga
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <Loader size="lg" />
        <p className="text-gray-600">Cargando producto...</p>
      </div>
    );
  }

  // Error o producto no encontrado
  if (error || !equipment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Producto no encontrado</h1>
          <p className="text-gray-600 mb-6">El producto que buscas no existe o ha sido retirado del catálogo.</p>
          <Button onClick={() => navigate('/equipamiento-profesional')}>
            Volver al Catálogo
          </Button>
        </div>
      </div>
    );
  }

  // Obtener color según categoría
  const getCategoryColor = (category: string) => {
    const categoryLower = category?.toLowerCase() || '';
    if (categoryLower.includes('jirafa')) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (categoryLower.includes('tablero') || categoryLower.includes('marcador')) return 'bg-green-100 text-green-800 border-green-200';
    if (categoryLower.includes('piso')) return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  // Obtener color según deporte
  const getDeporteColor = (deporte: string) => {
    const deporteLower = deporte?.toLowerCase() || '';
    if (deporteLower.includes('basquet') || deporteLower.includes('básquet')) return 'bg-orange-100 text-orange-800 border-orange-200';
    if (deporteLower.includes('voley')) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (deporteLower.includes('futbol') || deporteLower.includes('fútbol')) return 'bg-green-100 text-green-800 border-green-200';
    if (deporteLower.includes('handball')) return 'bg-purple-100 text-purple-800 border-purple-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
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
            <span className="text-gray-900 font-medium">{equipment.nombre}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:px-8 lg:px-16 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galería de imágenes */}
          <div className="space-y-4">
            {/* Imagen principal */}
            <div className="relative aspect-square bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={equipment.imagenes[selectedImage]}
                alt={equipment.nombre}
                className="w-full h-full object-cover"
              />
              {equipment.financiacion && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Financiación disponible
                </div>
              )}
            </div>

            {/* Miniaturas */}
            {equipment.imagenes.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {equipment.imagenes.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index 
                        ? 'border-primary-500 ring-2 ring-primary-200' 
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${equipment.nombre} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del producto */}
          <div className="space-y-6">
            {/* Encabezado */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {/* Badge de categoría */}
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getCategoryColor(equipment.categoria)}`}>
                  {equipment.categoria}
                </span>
                {/* Badge de deporte */}
                {equipment.deporte && (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getDeporteColor(equipment.deporte)}`}>
                    {equipment.deporte}
                  </span>
                )}
                {/* Disponibilidad */}
                {equipment.disponible ? (
                  <span className="flex items-center text-green-600 text-sm font-medium">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Disponible
                  </span>
                ) : (
                  <span className="flex items-center text-red-600 text-sm font-medium">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                    No disponible
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {equipment.nombre}
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                {equipment.descripcion}
              </p>
            </div>

            {/* Información de servicio */}
            <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-primary-700 font-medium mb-2">Servicios incluidos</p>
                  <div className="flex flex-wrap gap-2">
                    {equipment.instalacion && (
                      <span className="inline-flex items-center text-sm text-primary-700 bg-white px-3 py-1 rounded-full">
                        ✓ Instalación incluida
                      </span>
                    )}
                    {equipment.financiacion && (
                      <span className="inline-flex items-center text-sm text-primary-700 bg-white px-3 py-1 rounded-full">
                        ✓ Financiación disponible
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="text-sm text-primary-700 mb-1">Tiempo de entrega</p>
                  <p className="text-lg font-semibold text-primary-900">{equipment.tiempoEntrega}</p>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => setShowQuoteModal(true)}
                className="flex-1 bg-primary-600 hover:bg-primary-700 py-4 text-lg font-semibold"
                size="lg"
              >
                Solicitar Cotización
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-primary-600 text-primary-600 hover:bg-primary-50 py-4 text-lg"
                size="lg"
              >
                Contactar Asesor
              </Button>
            </div>

            {/* Garantía y servicios */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Garantía</p>
                    <p className="text-sm text-gray-600">{equipment.garantia}</p>
                  </div>
                </div>
              </div>

              {equipment.instalacion && (
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Instalación</p>
                      <p className="text-sm text-gray-600">Incluida</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Especificaciones técnicas */}
        {equipment.especificaciones && equipment.especificaciones.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Especificaciones Técnicas</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                {equipment.especificaciones.map((spec, index) => (
                  <div 
                    key={index}
                    className={`p-6 border-b border-r border-gray-200 ${
                      index % 3 === 2 ? 'lg:border-r-0' : ''
                    } ${
                      index >= equipment.especificaciones.length - 3 ? 'border-b-0' : ''
                    }`}
                  >
                    <dt className="text-sm font-medium text-gray-600 mb-2">{spec.etiqueta}</dt>
                    <dd className="text-lg font-semibold text-gray-900">{spec.valor}</dd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Características principales */}
        {equipment.caracteristicas && equipment.caracteristicas.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Características Principales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {equipment.caracteristicas.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-4 border border-gray-200">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-900 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Final */}
        <div className="mt-16 relative overflow-hidden rounded-3xl">
          {/* Background con patrón */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900" />
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%221%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />
          
          {/* Elementos decorativos */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-400/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
          
          {/* Contenido */}
          <div className="relative px-6 py-12 md:px-12 md:py-16 lg:py-20">
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Lado izquierdo - Texto */}
                <div className="text-center lg:text-left">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-100 text-sm font-medium mb-4">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Asesores disponibles
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                    ¿Listo para llevar tu proyecto al siguiente nivel?
                  </h2>
                  <p className="text-lg text-primary-100 leading-relaxed">
                    Nuestro equipo de especialistas te brindará asesoramiento personalizado para encontrar la solución perfecta.
                  </p>
                </div>
                
                {/* Lado derecho - CTAs y beneficios */}
                <div className="space-y-6">
                  {/* Beneficios rápidos */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Cotización sin cargo</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Respuesta en 24hs</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Asesoría técnica</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Financiación flexible</span>
                    </div>
                  </div>
                  
                  {/* Botones */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => setShowQuoteModal(true)}
                      className="flex-1 inline-flex items-center justify-center bg-white text-primary-700 hover:bg-gray-100 font-bold py-4 px-6 rounded-lg shadow-xl shadow-black/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Solicitar Cotización
                    </button>
                    <a
                      href="tel:+5491112345678"
                      className="flex-1 inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold py-4 px-6 rounded-lg backdrop-blur-sm transition-all duration-300"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Llamar Ahora
                    </a>
                  </div>
                  
                  {/* Número de teléfono */}
                  <p className="text-center text-white/70 text-sm">
                    ¿Preferís llamar? <a href="tel:+5491112345678" className="text-white font-semibold hover:underline">+54 9 11 1234-5678</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de cotización */}
      {showQuoteModal && (
        <QuoteRequestModal
          productId={String(equipment.id)}
          onClose={() => setShowQuoteModal(false)}
        />
      )}
    </div>
  );
};