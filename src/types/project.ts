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
