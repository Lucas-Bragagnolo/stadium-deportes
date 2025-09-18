// Datos del equipamiento profesional
export interface ProfessionalEquipment {
  id: string;
  name: string;
  category: 'jirafas' | 'tableros-marcadores';
  price: {
    min: number;
    max?: number;
    currency: string;
  };
  description: string;
  specifications: {
    label: string;
    value: string;
  }[];
  features: string[];
  images: string[];
  isAvailable: boolean;
  leadTime: string; // Tiempo de entrega
  warranty: string;
  installation: boolean; // Si incluye instalación
  financing: boolean; // Si acepta financiación
}

export const PROFESSIONAL_EQUIPMENT: ProfessionalEquipment[] = [
  // JIRAFAS PROFESIONALES
  {
    id: 'jirafa-spalding-pro',
    name: 'Jirafa Spalding Professional',
    category: 'jirafas',
    price: {
      min: 850000,
      max: 1200000,
      currency: 'ARS'
    },
    description: 'Jirafa profesional Spalding con sistema de ajuste hidráulico, ideal para canchas oficiales y entrenamientos de alto nivel.',
    specifications: [
      { label: 'Altura regulable', value: '2.60m - 3.05m' },
      { label: 'Material', value: 'Acero galvanizado' },
      { label: 'Tablero', value: 'Vidrio templado 12mm' },
      { label: 'Aro', value: 'Acero macizo con resortes' },
      { label: 'Base', value: 'Contrapeso 200kg' },
      { label: 'Certificación', value: 'FIBA Approved' }
    ],
    features: [
      'Sistema hidráulico de ajuste',
      'Tablero de vidrio templado profesional',
      'Aro con sistema de absorción',
      'Base móvil con ruedas',
      'Certificación internacional FIBA',
      'Garantía extendida'
    ],
    images: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/jirafa-spalding-2.jpg'
    ],
    isAvailable: true,
    leadTime: '15-30 días',
    warranty: '5 años',
    installation: true,
    financing: true
  },
  {
    id: 'jirafa-wilson-elite',
    name: 'Jirafa Wilson Elite Series',
    category: 'jirafas',
    price: {
      min: 650000,
      max: 900000,
      currency: 'ARS'
    },
    description: 'Jirafa Wilson para entrenamientos intensivos, con sistema de ajuste manual y construcción robusta.',
    specifications: [
      { label: 'Altura regulable', value: '2.30m - 3.05m' },
      { label: 'Material', value: 'Acero pintado' },
      { label: 'Tablero', value: 'Acrílico 10mm' },
      { label: 'Aro', value: 'Acero con resortes' },
      { label: 'Base', value: 'Portátil 150kg' },
      { label: 'Uso', value: 'Semi-profesional' }
    ],
    features: [
      'Ajuste manual de altura',
      'Tablero acrílico resistente',
      'Base portátil con ruedas',
      'Fácil montaje y desmontaje',
      'Ideal para clubes y escuelas',
      'Excelente relación calidad-precio'
    ],
    images: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/jirafa-wilson-2.jpg'
    ],
    isAvailable: true,
    leadTime: '10-20 días',
    warranty: '3 años',
    installation: true,
    financing: true
  },

  // TABLEROS MARCADORES
  {
    id: 'marcador-led-profesional',
    name: 'Tablero Marcador LED Profesional',
    category: 'tableros-marcadores',
    price: {
      min: 2500000,
      max: 4000000,
      currency: 'ARS'
    },
    description: 'Tablero marcador LED de última generación para torneos oficiales, con control remoto y múltiples funciones.',
    specifications: [
      { label: 'Pantalla', value: 'LED Full Color' },
      { label: 'Tamaño', value: '2.4m x 1.2m' },
      { label: 'Resolución', value: 'HD 1920x1080' },
      { label: 'Control', value: 'Inalámbrico + Software' },
      { label: 'Funciones', value: 'Tiempo, score, faltas, período' },
      { label: 'Alimentación', value: '220V / 50Hz' }
    ],
    features: [
      'Pantalla LED de alta definición',
      'Control inalámbrico avanzado',
      'Múltiples deportes programados',
      'Sonido integrado',
      'Cronómetro de precisión',
      'Software de gestión incluido'
    ],
    images: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/marcador-led-2.jpg'
    ],
    isAvailable: true,
    leadTime: '30-45 días',
    warranty: '2 años',
    installation: true,
    financing: true
  },
  {
    id: 'marcador-digital-basico',
    name: 'Marcador Digital Básico',
    category: 'tableros-marcadores',
    price: {
      min: 450000,
      max: 750000,
      currency: 'ARS'
    },
    description: 'Marcador digital económico para clubes y escuelas, con funciones esenciales y fácil operación.',
    specifications: [
      { label: 'Pantalla', value: 'LCD 7 segmentos' },
      { label: 'Tamaño', value: '1.2m x 0.8m' },
      { label: 'Dígitos', value: '10cm altura' },
      { label: 'Control', value: 'Mesa de control' },
      { label: 'Funciones', value: 'Tiempo y marcador' },
      { label: 'Alimentación', value: '220V' }
    ],
    features: [
      'Fácil instalación y uso',
      'Dígitos de gran visibilidad',
      'Mesa de control ergonómica',
      'Bajo consumo energético',
      'Ideal para entrenamientos',
      'Precio accesible'
    ],
    images: [
      '/assets/jugador_cuadrada.jpg',
      '/assets/equipamiento/marcador-digital-2.jpg'
    ],
    isAvailable: true,
    leadTime: '7-15 días',
    warranty: '1 año',
    installation: true,
    financing: false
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

export const EQUIPMENT_CATEGORIES = [
  {
    id: 'jirafas',
    name: 'Jirafas Profesionales',
    description: 'Sistemas de básquet móviles para entrenamientos y competencias',
    icon: '🏀',
    color: 'bg-blue-500'
  },
  {
    id: 'tableros-marcadores',
    name: 'Tableros Marcadores',
    description: 'Sistemas de marcación digital y LED para torneos',
    icon: '📊',
    color: 'bg-green-500'
  }
];