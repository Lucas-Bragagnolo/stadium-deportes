/**
 * Servicio para obtener datos de Pisos Deportivos Profesionales
 */

import type { 
  DatosPisosDeportivos, 
  RespuestaAPI,
  HeroPisosAPI,
  BeneficioAPI,
  TipoPisoAPI,
  PasoInstalacionAPI,
  ImagenGaleriaAPI,
  HeroPisos,
  Beneficio,
  TipoPiso,
  PasoInstalacion,
  ImagenGaleria
} from '../types/pisosDeportivos';

// URL de la API
const API_URL = 'https://stadium.planbsistemas.com.ar/api/pisosdeportivos/datos.php';

// ============================================
// FUNCIONES DE TRANSFORMACIÓN
// ============================================

/**
 * Transforma el hero de la API al formato del frontend
 */
const transformarHero = (hero: HeroPisosAPI): HeroPisos => ({
  id: hero.id,
  etiqueta: hero.etiqueta,
  titulo: hero.titulo,
  tituloDestacado: hero.titulo_destacado,
  descripcion: hero.descripcion,
  imagenFondo: hero.imagen_fondo,
  botonPrincipal: hero.boton_principal,
  botonSecundario: hero.boton_secundario,
  estaActivo: hero.esta_activo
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
 * Transforma un tipo de piso de la API al formato del frontend
 */
const transformarTipoPiso = (tipo: TipoPisoAPI): TipoPiso => ({
  id: tipo.id,
  nombre: tipo.nombre,
  slug: tipo.slug,
  etiqueta: tipo.etiqueta,
  descripcion: tipo.descripcion,
  imagen: tipo.imagen,
  caracteristicas: tipo.caracteristicas || [],
  aplicaciones: tipo.aplicaciones || [],
  certificaciones: tipo.certificaciones || [],
  especificaciones: tipo.especificaciones || [],
  orden: tipo.orden,
  estaActivo: tipo.esta_activo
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
const transformarRespuesta = (data: RespuestaAPI['data']): DatosPisosDeportivos => ({
  hero: transformarHero(data.hero),
  beneficios: (data.beneficios || [])
    .filter(b => b.esta_activo === '1')
    .map(transformarBeneficio),
  tiposPisos: (data.tiposPisos || [])
    .filter(t => t.esta_activo === '1')
    .map(transformarTipoPiso),
  procesoInstalacion: (data.procesoInstalacion || [])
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

const datosMock: DatosPisosDeportivos = {
  hero: {
    etiqueta: 'Líderes en Pisos Deportivos Profesionales',
    titulo: 'Pisos Deportivos de',
    tituloDestacado: 'Clase Mundial',
    descripcion: 'Transformamos espacios deportivos con soluciones de piso certificadas internacionalmente, diseñadas para máximo rendimiento, seguridad y durabilidad.',
    imagenFondo: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    botonPrincipal: 'Explorar Soluciones',
    botonSecundario: 'Solicitar Cotización'
  },
  beneficios: [
    {
      id: '1',
      titulo: 'Certificaciones Internacionales',
      descripcion: 'Todos nuestros pisos cumplen con las certificaciones de FIBA, BWF, IHF y otras federaciones deportivas internacionales.',
      orden: '1',
      estaActivo: '1'
    },
    {
      id: '2',
      titulo: 'Reducción de Lesiones',
      descripcion: 'Sistemas de absorción de impactos diseñados para minimizar el estrés en articulaciones y reducir lesiones deportivas hasta un 40%.',
      orden: '2',
      estaActivo: '1'
    },
    {
      id: '3',
      titulo: 'Durabilidad Comprobada',
      descripcion: 'Materiales de primera calidad que garantizan 10-30 años de vida útil con el mantenimiento adecuado.',
      orden: '3',
      estaActivo: '1'
    },
    {
      id: '4',
      titulo: 'Opciones Sustentables',
      descripcion: 'Ofrecemos alternativas ecológicas con materiales reciclados y procesos de fabricación certificados ambientalmente.',
      orden: '4',
      estaActivo: '1'
    },
    {
      id: '5',
      titulo: 'Personalización Total',
      descripcion: 'Diseños personalizados, logos integrados, combinaciones de colores y marcaciones específicas para tu identidad deportiva.',
      orden: '5',
      estaActivo: '1'
    },
    {
      id: '6',
      titulo: 'Soporte Técnico Continuo',
      descripcion: 'Asesoramiento permanente, planes de mantenimiento preventivo y servicio postventa con respuesta en 24 horas.',
      orden: '6',
      estaActivo: '1'
    }
  ],
  tiposPisos: [
    {
      id: '1',
      nombre: 'Pisos de Madera Natural',
      slug: 'madera-natural',
      etiqueta: 'Elegancia y rendimiento clásico',
      descripcion: 'Pisos de madera de arce duro, la opción preferida para gimnasios profesionales y competencias de alto nivel.',
      imagen: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
      caracteristicas: [
        'Madera de arce canadiense certificado',
        'Sistema de amortiguación profesional',
        'Acabado ultraresistente al desgaste',
        'Apariencia clásica y elegante'
      ],
      aplicaciones: ['Baloncesto profesional', 'Voleibol', 'Gimnasios multipropósito'],
      certificaciones: ['FIBA Level 1', 'BWF Approved', 'EN 14904 Class A1'],
      especificaciones: [
        { etiqueta: 'Material', valor: 'Arce duro canadiense' },
        { etiqueta: 'Espesor', valor: '22mm tablones + sistema base' }
      ],
      orden: '1',
      estaActivo: '1'
    }
  ],
  procesoInstalacion: [
    {
      id: '1',
      numero: '1',
      titulo: 'Evaluación y Diseño',
      descripcion: 'Nuestro equipo técnico realiza una inspección completa del sitio.',
      duracion: '1-2 días',
      orden: '1',
      estaActivo: '1'
    },
    {
      id: '2',
      numero: '2',
      titulo: 'Preparación del Sustrato',
      descripcion: 'Preparamos la base mediante nivelación láser.',
      duracion: '2-5 días',
      orden: '2',
      estaActivo: '1'
    },
    {
      id: '3',
      numero: '3',
      titulo: 'Instalación de Superficie',
      descripcion: 'Colocamos la capa superficial deportiva.',
      duracion: '3-7 días',
      orden: '3',
      estaActivo: '1'
    },
    {
      id: '4',
      numero: '4',
      titulo: 'Control de Calidad',
      descripcion: 'Realizamos pruebas exhaustivas.',
      duracion: '1 día',
      orden: '4',
      estaActivo: '1'
    }
  ],
  galeria: [
    {
      id: '1',
      url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
      titulo: 'Polideportivo Islas Malvinas',
      categoria: 'Sintético',
      alt: 'Cancha de baloncesto profesional',
      orden: '1',
      estaActivo: '1'
    }
  ],
  categoriasGaleria: ['Todos', 'Sintético', 'Modular', 'Vinilo', 'Madera', 'Caucho', 'Exterior']
};

// ============================================
// FUNCIONES DE SERVICIO
// ============================================

/**
 * Obtiene todos los datos de la página Pisos Deportivos
 */
export const obtenerDatosPisosDeportivos = async (): Promise<DatosPisosDeportivos> => {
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
    console.warn('[pisosDeportivosService] Error al obtener datos de API, usando datos mock:', error);
    return datosMock;
  }
};

/**
 * Obtiene solo el hero
 */
export const obtenerHero = async () => {
  const datos = await obtenerDatosPisosDeportivos();
  return datos.hero;
};

/**
 * Obtiene los tipos de pisos
 */
export const obtenerTiposPisos = async () => {
  const datos = await obtenerDatosPisosDeportivos();
  return datos.tiposPisos;
};

/**
 * Obtiene la galería de imágenes
 */
export const obtenerGaleria = async () => {
  const datos = await obtenerDatosPisosDeportivos();
  return datos.galeria;
};

// Export por defecto del servicio completo
export const pisosDeportivosService = {
  obtenerDatosPisosDeportivos,
  obtenerHero,
  obtenerTiposPisos,
  obtenerGaleria,
  datosMock
};
