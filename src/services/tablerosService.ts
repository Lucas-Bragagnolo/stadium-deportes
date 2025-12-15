/**
 * Servicio para obtener datos de Tableros y Marcadores
 */

import type { 
  DatosTablerosMarcadores, 
  RespuestaAPI,
  SlideHeroAPI,
  BeneficioAPI,
  PasoInstalacionAPI,
  ImagenGaleriaAPI,
  SlideHero,
  Beneficio,
  PasoInstalacion,
  ImagenGaleria
} from '../types/tablerosMarcadores';

// URL de la API
const API_URL = 'https://stadium.planbsistemas.com.ar/api/tablerosmarcadores/datos.php';

// ============================================
// FUNCIONES DE TRANSFORMACIÓN
// ============================================

/**
 * Transforma un slide de la API al formato del frontend
 */
const transformarSlide = (slide: SlideHeroAPI): SlideHero => ({
  id: slide.id,
  etiqueta: slide.etiqueta,
  titulo: slide.titulo,
  tituloDestacado: slide.titulo_destacado,
  descripcion: slide.descripcion,
  imagen: slide.imagen,
  estadisticas: slide.estadisticas || [],
  orden: slide.orden,
  estaActivo: slide.esta_activo
});

/**
 * Transforma un beneficio de la API al formato del frontend
 */
const transformarBeneficio = (beneficio: BeneficioAPI): Beneficio => ({
  id: beneficio.id,
  titulo: beneficio.titulo,
  descripcion: beneficio.descripcion,
  orden: beneficio.orden,
  estaActivo: beneficio.esta_activo
});

/**
 * Transforma un paso de instalación de la API al formato del frontend
 */
const transformarPaso = (paso: PasoInstalacionAPI): PasoInstalacion => ({
  id: paso.id,
  numero: paso.numero,
  titulo: paso.titulo,
  descripcion: paso.descripcion,
  duracion: paso.duracion,
  orden: paso.orden,
  estaActivo: paso.esta_activo
});

/**
 * Transforma una imagen de galería de la API al formato del frontend
 */
const transformarImagen = (imagen: ImagenGaleriaAPI): ImagenGaleria => ({
  id: imagen.id,
  titulo: imagen.titulo,
  categoria: imagen.categoria,
  url: imagen.url,
  alt: imagen.alt,
  orden: imagen.orden,
  estaActivo: imagen.esta_activo
});

/**
 * Transforma toda la respuesta de la API al formato del frontend
 */
const transformarRespuesta = (data: RespuestaAPI['data']): DatosTablerosMarcadores => ({
  slidesHero: (data.slides || [])
    .filter(s => s.esta_activo === '1')
    .map(transformarSlide),
  beneficios: (data.beneficios || [])
    .filter(b => b.esta_activo === '1')
    .map(transformarBeneficio),
  procesoInstalacion: (data.proceso || [])
    .filter(p => p.esta_activo === '1')
    .map(transformarPaso),
  galeria: (data.galeria || [])
    .filter(g => g.esta_activo === '1')
    .map(transformarImagen),
  categoriasGaleria: data.categoriasGaleria || ['Todos']
});

// ============================================
// DATOS MOCK PARA FALLBACK
// ============================================

const datosMock: DatosTablerosMarcadores = {
  slidesHero: [
    {
      id: '1',
      etiqueta: 'Tecnología LED Avanzada',
      titulo: 'Tableros',
      tituloDestacado: 'Profesionales',
      descripcion: 'Sistemas de marcación electrónica de última generación con tecnología LED Full HD.',
      imagen: '/stadium-deportes/assets/tablero.png',
      estadisticas: [
        { valor: '500+', etiqueta: 'Instalaciones' },
        { valor: '15+', etiqueta: 'Años experiencia' },
        { valor: '24/7', etiqueta: 'Soporte técnico' }
      ],
      orden: '1',
      estaActivo: '1'
    }
  ],
  beneficios: [
    {
      id: '1',
      titulo: 'Alta Visibilidad',
      descripcion: 'Tecnología LED de última generación que garantiza una lectura perfecta desde cualquier punto del estadio.',
      orden: '1',
      estaActivo: '1'
    },
    {
      id: '2',
      titulo: 'Bajo Consumo',
      descripcion: 'Sistemas de iluminación LED eficientes que reducen hasta un 60% el consumo energético.',
      orden: '2',
      estaActivo: '1'
    },
    {
      id: '3',
      titulo: 'Fácil Operación',
      descripcion: 'Interfaces intuitivas y controles simplificados que permiten operar el marcador sin capacitación especializada.',
      orden: '3',
      estaActivo: '1'
    },
    {
      id: '4',
      titulo: 'Máxima Durabilidad',
      descripcion: 'Construidos con materiales de alta resistencia y protección contra impactos.',
      orden: '4',
      estaActivo: '1'
    },
    {
      id: '5',
      titulo: 'Conectividad Total',
      descripcion: 'Control inalámbrico, integración con sistemas de gestión deportiva y actualización remota.',
      orden: '5',
      estaActivo: '1'
    },
    {
      id: '6',
      titulo: 'Precisión Certificada',
      descripcion: 'Cronómetros de alta precisión certificados por federaciones internacionales.',
      orden: '6',
      estaActivo: '1'
    }
  ],
  procesoInstalacion: [
    {
      id: '1',
      numero: '1',
      titulo: 'Consulta Inicial',
      descripcion: 'Evaluamos tus necesidades específicas y presupuesto.',
      duracion: '1-2 días',
      orden: '1',
      estaActivo: '1'
    },
    {
      id: '2',
      numero: '2',
      titulo: 'Diseño Personalizado',
      descripcion: 'Creamos una propuesta técnica a medida.',
      duracion: '3-5 días',
      orden: '2',
      estaActivo: '1'
    },
    {
      id: '3',
      numero: '3',
      titulo: 'Fabricación',
      descripcion: 'Producimos tu tablero con los más altos estándares.',
      duracion: '2-4 semanas',
      orden: '3',
      estaActivo: '1'
    },
    {
      id: '4',
      numero: '4',
      titulo: 'Instalación Profesional',
      descripcion: 'Nuestro equipo realiza la instalación completa.',
      duracion: '1-3 días',
      orden: '4',
      estaActivo: '1'
    },
    {
      id: '5',
      numero: '5',
      titulo: 'Capacitación',
      descripcion: 'Entrenamos a tu personal en el uso del sistema.',
      duracion: '1 día',
      orden: '5',
      estaActivo: '1'
    },
    {
      id: '6',
      numero: '6',
      titulo: 'Soporte Continuo',
      descripcion: 'Servicio de mantenimiento preventivo y soporte técnico.',
      duracion: 'Permanente',
      orden: '6',
      estaActivo: '1'
    }
  ],
  galeria: [
    {
      id: '1',
      titulo: 'Estadio Municipal',
      categoria: 'Fútbol',
      url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
      alt: 'Tablero LED en estadio de fútbol',
      orden: '1',
      estaActivo: '1'
    }
  ],
  categoriasGaleria: ['Todos', 'Fútbol', 'Básquet', 'Vóley', 'Multideporte']
};

// ============================================
// FUNCIONES DE SERVICIO
// ============================================

/**
 * Obtiene todos los datos de la página Tableros y Marcadores
 */
export const obtenerDatosTablerosMarcadores = async (): Promise<DatosTablerosMarcadores> => {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const json: RespuestaAPI = await response.json();
    
    if (!json.success) {
      throw new Error('La API devolvió un error');
    }
    
    return transformarRespuesta(json.data);
  } catch (error) {
    console.warn('[tablerosService] Error al obtener datos de API, usando datos mock:', error);
    return datosMock;
  }
};

/**
 * Obtiene solo los slides del hero
 */
export const obtenerSlidesHero = async () => {
  const datos = await obtenerDatosTablerosMarcadores();
  return datos.slidesHero;
};

/**
 * Obtiene solo los tipos de tableros (no aplica en esta API, pero mantenemos compatibilidad)
 */
export const obtenerTiposTableros = async () => {
  // Esta función existe por compatibilidad pero no hay tipos en esta API
  return [];
};

/**
 * Obtiene la galería de imágenes
 */
export const obtenerGaleria = async () => {
  const datos = await obtenerDatosTablerosMarcadores();
  return datos.galeria;
};

// Export por defecto del servicio completo
export const tablerosService = {
  obtenerDatosTablerosMarcadores,
  obtenerSlidesHero,
  obtenerTiposTableros,
  obtenerGaleria,
  datosMock
};
