// Datos del equipamiento profesional
export interface EquipamientoProfesional {
  id: number | string;
  nombre: string;
  categoria_id?: number;
  categoria: string; // Nombre de la categoría (ej: 'Jirafas', 'Tableros y Marcadores')
  deporte_id?: number;
  deporte?: string; // Nombre del deporte (ej: 'Básquet', 'Voley')
  descripcion: string;
  especificaciones: {
    etiqueta: string;
    valor: string;
  }[];
  caracteristicas: string[];
  imagenes: string[];
  disponible: boolean;
  tiempoEntrega: string; // Tiempo de entrega
  garantia: string;
  instalacion: boolean; // Si incluye instalación
  financiacion: boolean; // Si acepta financiación
}

export const EQUIPAMIENTO_PROFESIONAL: EquipamientoProfesional[] = [
  // JIRAFAS PROFESIONALES
  {
    id: 'jirafa-spalding-pro',
    nombre: 'Jirafa Spalding Professional',
    categoria: 'Jirafas',
    deporte: 'Basquet',
    descripcion: 'Jirafa profesional Spalding con sistema de ajuste hidráulico, ideal para canchas oficiales y entrenamientos de alto nivel.',
    especificaciones: [
      { etiqueta: 'Altura regulable', valor: '2.60m - 3.05m' },
      { etiqueta: 'Material', valor: 'Acero galvanizado' },
      { etiqueta: 'Tablero', valor: 'Vidrio templado 12mm' },
      { etiqueta: 'Aro', valor: 'Acero macizo con resortes' },
      { etiqueta: 'Base', valor: 'Contrapeso 200kg' },
      { etiqueta: 'Certificación', valor: 'FIBA Approved' }
    ],
    caracteristicas: [
      'Sistema hidráulico de ajuste',
      'Tablero de vidrio templado profesional',
      'Aro con sistema de absorción',
      'Base móvil con ruedas',
      'Certificación internacional FIBA',
      'Garantía extendida'
    ],
    imagenes: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/jirafa-spalding-2.jpg'
    ],
    disponible: true,
    tiempoEntrega: '15-30 días',
    garantia: '5 años',
    instalacion: true,
    financiacion: true
  },
  {
    id: 'jirafa-wilson-elite',
    nombre: 'Jirafa Wilson Elite Series',
    categoria: 'Jirafas',
    deporte: 'Basquet',
    descripcion: 'Jirafa Wilson para entrenamientos intensivos, con sistema de ajuste manual y construcción robusta.',
    especificaciones: [
      { etiqueta: 'Altura regulable', valor: '2.30m - 3.05m' },
      { etiqueta: 'Material', valor: 'Acero pintado' },
      { etiqueta: 'Tablero', valor: 'Acrílico 10mm' },
      { etiqueta: 'Aro', valor: 'Acero con resortes' },
      { etiqueta: 'Base', valor: 'Portátil 150kg' },
      { etiqueta: 'Uso', valor: 'Semi-profesional' }
    ],
    caracteristicas: [
      'Ajuste manual de altura',
      'Tablero acrílico resistente',
      'Base portátil con ruedas',
      'Fácil montaje y desmontaje',
      'Ideal para clubes y escuelas',
      'Excelente relación calidad-precio'
    ],
    imagenes: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/jirafa-wilson-2.jpg'
    ],
    disponible: true,
    tiempoEntrega: '10-20 días',
    garantia: '3 años',
    instalacion: true,
    financiacion: true
  },

  // TABLEROS MARCADORES
  {
    id: 'marcador-led-profesional',
    nombre: 'Tablero Marcador LED Profesional',
    categoria: 'Tableros y Marcadores',
    deporte: 'Basquet', // También compatible con otros deportes
    descripcion: 'Tablero marcador LED de última generación para torneos oficiales, con control remoto y múltiples funciones.',
    especificaciones: [
      { etiqueta: 'Pantalla', valor: 'LED Full Color' },
      { etiqueta: 'Tamaño', valor: '2.4m x 1.2m' },
      { etiqueta: 'Resolución', valor: 'HD 1920x1080' },
      { etiqueta: 'Control', valor: 'Inalámbrico + Software' },
      { etiqueta: 'Funciones', valor: 'Tiempo, score, faltas, período' },
      { etiqueta: 'Alimentación', valor: '220V / 50Hz' }
    ],
    caracteristicas: [
      'Pantalla LED de alta definición',
      'Control inalámbrico avanzado',
      'Múltiples deportes programados',
      'Sonido integrado',
      'Cronómetro de precisión',
      'Software de gestión incluido'
    ],
    imagenes: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/marcador-led-2.jpg'
    ],
    disponible: true,
    tiempoEntrega: '30-45 días',
    garantia: '2 años',
    instalacion: true,
    financiacion: true
  },
  {
    id: 'marcador-digital-basico',
    nombre: 'Marcador Digital Básico',
    categoria: 'Tableros y Marcadores',
    deporte: 'Basquet', // También compatible con otros deportes
    descripcion: 'Marcador digital económico para clubes y escuelas, con funciones esenciales y fácil operación.',
    especificaciones: [
      { etiqueta: 'Pantalla', valor: 'LCD 7 segmentos' },
      { etiqueta: 'Tamaño', valor: '1.2m x 0.8m' },
      { etiqueta: 'Dígitos', valor: '10cm altura' },
      { etiqueta: 'Control', valor: 'Mesa de control' },
      { etiqueta: 'Funciones', valor: 'Tiempo y marcador' },
      { etiqueta: 'Alimentación', valor: '220V' }
    ],
    caracteristicas: [
      'Fácil instalación y uso',
      'Dígitos de gran visibilidad',
      'Mesa de control ergonómica',
      'Bajo consumo energético',
      'Ideal para entrenamientos',
      'Precio accesible'
    ],
    imagenes: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/marcador-digital-2.jpg'
    ],
    disponible: true,
    tiempoEntrega: '7-15 días',
    garantia: '1 año',
    instalacion: true,
    financiacion: false
  },

/*   // PISOS DEPORTIVOS
  {
    id: 'piso-maple-premium',
    name: 'Piso Maple Premium FIBA',
    category: 'pisos-deportivos',
    price: {
      min: 25000,
      max: 35000,
      currency: 'ARS'
    },
    description: 'Piso de maple canadiense premium, certificado FIBA para competencias oficiales. Precio por metro cuadrado.',
    specifications: [
      { label: 'Madera', value: 'Maple Canadiense AAA' },
      { label: 'Grosor', value: '22mm' },
      { label: 'Acabado', value: 'Poliuretano deportivo' },
      { label: 'Certificación', value: 'FIBA Level 1' },
      { label: 'Absorción', value: '55-75% DIN' },
      { label: 'Instalación', value: 'Sistema flotante' }
    ],
    features: [
      'Madera de maple de primera calidad',
      'Certificación FIBA internacional',
      'Excelente absorción de impactos',
      'Resistente al desgaste',
      'Acabado antideslizante',
      'Mantenimiento profesional incluido'
    ],
    images: [
      '/assets/equipamiento/piso-maple-1.jpg',
      '/assets/equipamiento/piso-maple-2.jpg'
    ],
    isAvailable: true,
    leadTime: '45-60 días',
    warranty: '15 años',
    installation: true,
    financing: true
  },
  {
    id: 'piso-sintetico-pro',
    name: 'Piso Sintético Profesional',
    category: 'pisos-deportivos',
    price: {
      min: 8000,
      max: 15000,
      currency: 'ARS'
    },
    description: 'Piso sintético de alto rendimiento, ideal para canchas multipropósito y entrenamientos intensivos.',
    specifications: [
      { label: 'Material', value: 'PVC deportivo' },
      { label: 'Grosor', value: '8mm' },
      { label: 'Superficie', value: 'Texturizada antideslizante' },
      { label: 'Instalación', value: 'Adhesivo' },
      { label: 'Colores', value: 'Múltiples opciones' },
      { label: 'Mantenimiento', value: 'Mínimo' }
    ],
    features: [
      'Material 100% reciclable',
      'Fácil instalación y mantenimiento',
      'Resistente a la humedad',
      'Múltiples colores disponibles',
      'Excelente relación calidad-precio',
      'Ideal para uso intensivo'
    ],
    images: [
      '/assets/equipamiento/piso-sintetico-1.jpg',
      '/assets/equipamiento/piso-sintetico-2.jpg'
    ],
    isAvailable: true,
    leadTime: '15-30 días',
    warranty: '10 años',
    installation: true,
    financing: true
  } */
];

export const CATEGORIAS_EQUIPAMIENTO = [
  {
    id: 'jirafas',
    nombre: 'Jirafas Profesionales',
    descripcion: 'Sistemas de básquet móviles para entrenamientos y competencias',
    icono: '🏀',
    color: 'bg-blue-500'
  },
  {
    id: 'tableros-marcadores',
    nombre: 'Tableros Marcadores',
    descripcion: 'Sistemas de marcación digital y LED para torneos',
    icono: '📊',
    color: 'bg-green-500'
  }
];