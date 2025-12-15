// Tipos para la sección de Novedades
export type NovedadTipo = 'evento' | 'noticia' | 'logro' | 'promocion' | 'proyecto';

export interface Novedad {
  id: string;
  tipo: NovedadTipo;
  titulo: string;
  subtitulo?: string;
  descripcion: string;
  contenido?: string; // Contenido HTML completo para la página de detalle
  imagen: string;
  imagenes?: string[]; // Galería de imágenes adicionales
  fecha: string; // ISO date string
  autor?: string;
  ubicacion?: string;
  destacado: boolean;
  etiquetas: string[];
  slug: string;
}

export interface NovedadFiltros {
  tipo?: NovedadTipo | 'todos';
  etiqueta?: string;
  busqueda?: string;
}

// Mapeo de tipos a colores y etiquetas
export const NOVEDAD_TIPO_CONFIG: Record<NovedadTipo, { 
  label: string; 
  color: string;
  bgColor: string;
  icon: string;
}> = {
  evento: {
    label: 'Evento',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    icon: '🎯'
  },
  noticia: {
    label: 'Noticia',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    icon: '📰'
  },
  logro: {
    label: 'Logro',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    icon: '🏆'
  },
  promocion: {
    label: 'Promoción',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    icon: '🎁'
  },
  proyecto: {
    label: 'Proyecto',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    icon: '🏗️'
  }
};
