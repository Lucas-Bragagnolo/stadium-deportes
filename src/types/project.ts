// Tipos para la respuesta de la API de proyectos

export interface ProyectoImagen {
  id: number;
  url: string;
  alt: string;
  es_principal: boolean;
}

export interface ProyectoCaracteristica {
  id: number;
  titulo: string;
  descripcion: string;
}

export interface ProyectoEspecificacion {
  etiqueta: string;
  valor: string;
}

// Tipo del proyecto como viene de la API
export interface Proyecto {
  id: number;
  titulo: string;
  subtitulo: string;
  slug: string;
  descripcion: string;
  ubicacion: string;
  cliente: string;
  area: string;
  duracion: string;
  fecha_completado: string;
  destacado: boolean;
  activo: boolean;
  imagen_principal: string;
  imagenes: ProyectoImagen[];
  caracteristicas: ProyectoCaracteristica[];
  especificaciones: ProyectoEspecificacion[];
  categorias: string[];
}

// Respuesta de la API con paginación
export interface ProyectosApiResponse {
  data: Proyecto[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Respuesta para un solo proyecto
export interface ProyectoApiResponse {
  data: Proyecto;
}

// Tipos legacy (mantener compatibilidad)
export interface ProjectSpecification {
  label: string;
  value: string;
}

export interface ProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProjectGalleryImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
}

export interface ProjectDetail {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  heroImage: string;
  description: string;
  
  // Especificaciones técnicas
  specifications: ProjectSpecification[];
  
  // Características destacadas
  features: ProjectFeature[];
  
  // Galería de imágenes
  gallery: ProjectGalleryImage[];
  
  // Información adicional
  location: string;
  client: string;
  completionDate: string;
  area: string;
  duration: string;
  
  // Categorías/Tags
  categories: string[];
}

export interface ProjectSummary {
  id: string;
  slug: string;
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

// Función para transformar Proyecto de API a ProjectDetail
export const transformProyectoToProjectDetail = (proyecto: Proyecto): ProjectDetail => {
  return {
    id: String(proyecto.id),
    slug: proyecto.slug,
    title: proyecto.titulo,
    subtitle: proyecto.subtitulo,
    badge: proyecto.destacado ? 'Proyecto Destacado' : 'Proyecto',
    heroImage: proyecto.imagen_principal,
    description: proyecto.descripcion,
    location: proyecto.ubicacion,
    client: proyecto.cliente,
    completionDate: proyecto.fecha_completado,
    area: proyecto.area,
    duration: proyecto.duracion,
    categories: proyecto.categorias || [],
    specifications: proyecto.especificaciones?.map(spec => ({
      label: spec.etiqueta,
      value: spec.valor,
    })) || [],
    features: proyecto.caracteristicas?.map(feat => ({
      icon: 'check-circle', // Icono por defecto
      title: feat.titulo,
      description: feat.descripcion,
    })) || [],
    gallery: proyecto.imagenes?.map(img => ({
      id: String(img.id),
      url: img.url,
      alt: img.alt,
      caption: img.alt,
    })) || [],
  };
};

// Función para transformar Proyecto a ProjectSummary (para carousel)
export const transformProyectoToSummary = (proyecto: Proyecto): ProjectSummary => {
  return {
    id: String(proyecto.id),
    slug: proyecto.slug,
    image: proyecto.imagen_principal,
    badge: proyecto.destacado ? 'Proyecto Destacado' : 'Proyecto',
    title: proyecto.titulo,
    subtitle: proyecto.subtitulo,
    ctaText: 'Ver Proyecto',
    ctaLink: `/proyecto/${proyecto.slug}`,
  };
};
