import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { EQUIPAMIENTO_PROFESIONAL } from '../../data/professionalEquipment';

interface QuoteRequestModalProps {
  productId: string;
  onClose: () => void;
}

export const QuoteRequestModal = ({ productId, onClose }: QuoteRequestModalProps) => {
  const product = EQUIPAMIENTO_PROFESIONAL.find(p => String(p.id) === productId);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    location: '',
    requirements: '',
    budget: '',
    timeline: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Bloquear scroll del body
  useEffect(() => {
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollY);
    };
  }, []);

  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Ingresá tu nombre';
    if (!formData.email.trim()) newErrors.email = 'Ingresá tu email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email inválido';
    if (!formData.phone.trim()) newErrors.phone = 'Ingresá tu teléfono';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.projectType) newErrors.projectType = 'Seleccioná el tipo';
    if (!formData.location.trim()) newErrors.location = 'Ingresá la ubicación';
    if (!formData.requirements.trim()) newErrors.requirements = 'Describí lo que necesitás';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const inputClass = (field: string) => 
    `w-full px-4 py-3 rounded-lg border-2 text-base transition-colors outline-none ${
      errors[field] 
        ? 'border-red-400 bg-red-50 focus:border-red-500' 
        : 'border-gray-200 bg-white focus:border-primary-500 hover:border-gray-300'
    }`;

  const modalContent = (
    <div 
      className="fixed inset-0 z-[10000] flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Modal */}
      <div 
        className="relative bg-white w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-xl sm:mx-4 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-gray-900">Solicitar Cotización</h2>
              {product && (
                <p className="text-sm text-gray-500 truncate mt-0.5">{product.nombre}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="ml-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Cerrar"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Progress indicator */}
          {!isSuccess && (
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  currentStep >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {currentStep > 1 ? '✓' : '1'}
                </div>
                <div className={`flex-1 h-1 rounded ${currentStep > 1 ? 'bg-primary-600' : 'bg-gray-200'}`} />
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  currentStep >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  2
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isSuccess ? (
            /* Success Screen */
            <div className="p-6 sm:p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Solicitud Enviada!</h3>
              <p className="text-gray-600 mb-6">
                Recibimos tu solicitud. Un asesor te contactará dentro de las próximas 24 horas hábiles.
              </p>
              <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
                <p className="text-sm text-gray-500 mb-1">Producto solicitado</p>
                <p className="font-semibold text-gray-900">{product?.nombre}</p>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
              >
                Cerrar
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="p-4 sm:p-6">
                {/* Step 1: Contact Info */}
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Datos de contacto</h3>
                      <p className="text-sm text-gray-500">Para que podamos comunicarnos contigo</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Nombre completo <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Juan García"
                        className={inputClass('name')}
                        autoComplete="name"
                      />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="correo@ejemplo.com"
                        className={inputClass('email')}
                        autoComplete="email"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Teléfono / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+54 11 1234-5678"
                        className={inputClass('phone')}
                        autoComplete="tel"
                      />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Empresa / Club <span className="text-gray-400 font-normal">(opcional)</span>
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Nombre de tu organización"
                        className={inputClass('company')}
                        autoComplete="organization"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Project Info */}
                {currentStep === 2 && (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Sobre tu proyecto</h3>
                      <p className="text-sm text-gray-500">Contanos qué necesitás</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Tipo de proyecto <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className={inputClass('projectType')}
                        >
                          <option value="">Seleccionar...</option>
                          <option value="cancha-nueva">Cancha nueva</option>
                          <option value="renovacion">Renovación</option>
                          <option value="club">Club deportivo</option>
                          <option value="escuela">Escuela / Institución</option>
                          <option value="complejo">Complejo deportivo</option>
                          <option value="otro">Otro</option>
                        </select>
                        {errors.projectType && <p className="text-red-500 text-sm mt-1">{errors.projectType}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Ubicación <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          placeholder="Ciudad, Provincia"
                          className={inputClass('location')}
                        />
                        {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Presupuesto <span className="text-gray-400 font-normal">(opcional)</span>
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className={inputClass('budget')}
                        >
                          <option value="">Seleccionar...</option>
                          <option value="500k-1m">$500K - $1M</option>
                          <option value="1m-2m">$1M - $2M</option>
                          <option value="2m-5m">$2M - $5M</option>
                          <option value="5m+">Más de $5M</option>
                          <option value="consultar">A definir</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Plazo <span className="text-gray-400 font-normal">(opcional)</span>
                        </label>
                        <select
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleInputChange}
                          className={inputClass('timeline')}
                        >
                          <option value="">Seleccionar...</option>
                          <option value="inmediato">Lo antes posible</option>
                          <option value="1-3">1-3 meses</option>
                          <option value="3-6">3-6 meses</option>
                          <option value="6+">Más de 6 meses</option>
                          <option value="flexible">Flexible</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        ¿Qué necesitás? <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="requirements"
                        value={formData.requirements}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Describí las características del proyecto, dimensiones, tipo de uso, etc."
                        className={`${inputClass('requirements')} resize-none`}
                      />
                      {errors.requirements && <p className="text-red-500 text-sm mt-1">{errors.requirements}</p>}
                    </div>

                    {/* Product summary */}
                    <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 mt-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-primary-700 font-medium">Producto seleccionado</p>
                          <p className="text-sm font-semibold text-primary-900 truncate">{product?.nombre}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer buttons */}
              <div className="flex-shrink-0 bg-gray-50 border-t border-gray-200 px-4 sm:px-6 py-4">
                <div className="flex gap-3">
                  {currentStep === 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-3 px-4 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="flex-1 py-3 px-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                      >
                        Continuar
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="flex-1 py-3 px-4 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Atrás
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 py-3 px-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 disabled:bg-green-400 transition-colors flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Enviando...
                          </>
                        ) : (
                          <>
                            Enviar Solicitud
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>
                
                <p className="text-center text-xs text-gray-500 mt-3">
                  ¿Preferís llamar?{' '}
                  <a href="tel:+541112345678" className="text-primary-600 font-medium hover:underline">
                    +54 11 1234-5678
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
