/**
 * Types para la página de Tableros y Marcadores
 * Todos los nombres en español natural
 */

// ============================================
// HERO SLIDER
// ============================================

export interface EstadisticaHero {
  valor: string;
  etiqueta: string;
}

export interface SlideHero {
  id: string;
  etiqueta: string;
  titulo: string;
  tituloDestacado: string;
  descripcion: string;
  imagen: string;
  estadisticas: EstadisticaHero[];
  orden: string;
  estaActivo: string;
}

// ============================================
// BENEFICIOS
// ============================================

export interface Beneficio {
  id: string;
  titulo: string;
  descripcion: string;
  orden: string;
  estaActivo: string;
}

// ============================================
// PROCESO DE INSTALACIÓN
// ============================================

export interface PasoInstalacion {
  id: string;
  numero: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  orden: string;
  estaActivo: string;
}

// ============================================
// GALERÍA
// ============================================

export interface ImagenGaleria {
  id: string;
  titulo: string;
  categoria: string;
  url: string;
  alt: string;
  orden: string;
  estaActivo: string;
}

// ============================================
// RESPUESTA DE LA API (RAW)
// ============================================

export interface SlideHeroAPI {
  id: string;
  etiqueta: string;
  titulo: string;
  titulo_destacado: string;
  descripcion: string;
  imagen: string;
  estadisticas: EstadisticaHero[];
  orden: string;
  esta_activo: string;
}

export interface BeneficioAPI {
  id: string;
  titulo: string;
  descripcion: string;
  orden: string;
  esta_activo: string;
}

export interface PasoInstalacionAPI {
  id: string;
  numero: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  orden: string;
  esta_activo: string;
}

export interface ImagenGaleriaAPI {
  id: string;
  titulo: string;
  categoria: string;
  url: string;
  alt: string;
  orden: string;
  esta_activo: string;
}

export interface DatosTablerosMarcadoresAPI {
  slides: SlideHeroAPI[];
  beneficios: BeneficioAPI[];
  proceso: PasoInstalacionAPI[];
  galeria: ImagenGaleriaAPI[];
  categoriasGaleria: string[];
}

export interface RespuestaAPI {
  success: boolean;
  data: DatosTablerosMarcadoresAPI;
}

// ============================================
// RESPUESTA TRANSFORMADA PARA EL FRONTEND
// ============================================

export interface DatosTablerosMarcadores {
  slidesHero: SlideHero[];
  beneficios: Beneficio[];
  procesoInstalacion: PasoInstalacion[];
  galeria: ImagenGaleria[];
  categoriasGaleria: string[];
}

// ============================================
// ESTADOS DE CARGA
// ============================================

export interface EstadoCargaTableros {
  cargando: boolean;
  error: string | null;
  datos: DatosTablerosMarcadores | null;
}
