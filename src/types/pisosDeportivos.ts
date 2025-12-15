/**
 * Types para la página de Pisos Deportivos Profesionales
 * Todos los nombres en español natural
 */

// ============================================
// HERO SECTION
// ============================================

export interface HeroPisos {
  id?: string;
  etiqueta: string;
  titulo: string;
  tituloDestacado: string;
  descripcion: string;
  imagenFondo: string;
  botonPrincipal: string;
  botonSecundario: string;
  estaActivo?: string;
}

// ============================================
// BENEFICIOS
// ============================================

export interface Beneficio {
  id?: string;
  titulo: string;
  descripcion: string;
  orden?: string;
  estaActivo?: string;
}

// ============================================
// TIPOS DE PISOS
// ============================================

export interface Especificacion {
  etiqueta: string;
  valor: string;
}

export interface TipoPiso {
  id: string;
  nombre: string;
  slug: string;
  etiqueta: string;
  descripcion: string;
  imagen: string;
  caracteristicas: string[];
  aplicaciones: string[];
  certificaciones: string[];
  especificaciones: Especificacion[];
  orden?: string;
  estaActivo?: string;
}

// ============================================
// PROCESO DE INSTALACIÓN
// ============================================

export interface PasoInstalacion {
  id?: string;
  numero: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  orden?: string;
  estaActivo?: string;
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
  orden?: string;
  estaActivo?: string;
}

// ============================================
// RESPUESTA DE LA API (RAW)
// ============================================

export interface HeroPisosAPI {
  id: string;
  config_id: string;
  etiqueta: string;
  titulo: string;
  titulo_destacado: string;
  descripcion: string;
  imagen_fondo: string;
  boton_principal: string;
  boton_secundario: string;
  esta_activo: string;
  fecha_creacion: string;
}

export interface BeneficioAPI {
  id: string;
  titulo: string;
  descripcion: string;
  icono: string | null;
  orden: string;
  esta_activo: string;
}

export interface TipoPisoAPI {
  id: string;
  config_id: string;
  nombre: string;
  slug: string;
  etiqueta: string;
  descripcion: string;
  imagen: string;
  caracteristicas: string[];
  aplicaciones: string[];
  certificaciones: string[];
  especificaciones: Especificacion[];
  orden: string;
  esta_activo: string;
  fecha_creacion: string;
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

export interface DatosPisosDeportivosAPI {
  hero: HeroPisosAPI;
  beneficios: BeneficioAPI[];
  tiposPisos: TipoPisoAPI[];
  procesoInstalacion: PasoInstalacionAPI[];
  galeria: ImagenGaleriaAPI[];
  categoriasGaleria: string[];
}

export interface RespuestaAPI {
  success: boolean;
  data: DatosPisosDeportivosAPI;
}

// ============================================
// RESPUESTA TRANSFORMADA PARA EL FRONTEND
// ============================================

export interface DatosPisosDeportivos {
  hero: HeroPisos;
  beneficios: Beneficio[];
  tiposPisos: TipoPiso[];
  procesoInstalacion: PasoInstalacion[];
  galeria: ImagenGaleria[];
  categoriasGaleria: string[];
}

// ============================================
// ESTADOS DE CARGA
// ============================================

export interface EstadoCargaPisos {
  cargando: boolean;
  error: string | null;
  datos: DatosPisosDeportivos | null;
}
