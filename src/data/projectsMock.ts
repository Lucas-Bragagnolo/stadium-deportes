import type { ProjectDetail } from '../types/project';

export const projectsMock: ProjectDetail[] = [
  {
    id: '1',
    slug: 'polideportivo-islas-malvinas',
    title: 'Polideportivo Islas Malvinas',
    subtitle: 'Instalación completa de piso deportivo profesional',
    badge: 'Proyecto Destacado',
    heroImage: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    description: 'Proyecto integral de instalación de piso deportivo de alto rendimiento en el Polideportivo Islas Malvinas. Este complejo deportivo de primer nivel ahora cuenta con una superficie certificada FIBA Level 1, diseñada específicamente para competencias profesionales de baloncesto y otros deportes de interior. La instalación incluyó la preparación del sustrato, nivelación avanzada, y la aplicación de un sistema multicapa que garantiza óptima absorción de impactos y tracción.',    
    location: 'Buenos Aires, Argentina',
    client: 'Municipalidad de Buenos Aires',
    completionDate: 'Marzo 2024',
    area: '1,200 m²',
    duration: '3 meses',
    
    categories: ['Baloncesto', 'Voleibol', 'Multipropósito'],
    
    specifications: [
      { label: 'Material Principal', value: 'Piso Sintético Poliuretano' },
      { label: 'Certificación', value: 'FIBA Level 1' },
      { label: 'Espesor Total', value: '6.5 mm' },
      { label: 'Absorción de Impactos', value: '45% - EN 14808' },
      { label: 'Coeficiente de Fricción', value: '0.6 - EN 13036-4' },
      { label: 'Resistencia al Deslizamiento', value: 'Clase 2 (Óptima)' },
      { label: 'Deformación Vertical', value: '2.3 mm' },
      { label: 'Rebote de Balón', value: '95%' },
      { label: 'Color', value: 'Azul/Rojo con marcaciones blancas' },
      { label: 'Garantía', value: '10 años' },
      { label: 'Mantenimiento', value: 'Bajo - Limpieza regular' },
      { label: 'Vida Útil Estimada', value: '15-20 años' },
    ],
    
    features: [
      {
        icon: 'shield-check',
        title: 'Certificación Internacional',
        description: 'Cumple con todos los estándares FIBA para competencias profesionales de nivel 1.',
      },
      {
        icon: 'activity',
        title: 'Alta Absorción de Impactos',
        description: 'Sistema de amortiguación que reduce el estrés en articulaciones y previene lesiones.',
      },
      {
        icon: 'droplet',
        title: 'Superficie Antideslizante',
        description: 'Tracción óptima en todas las condiciones para máxima seguridad y rendimiento.',
      },
      {
        icon: 'zap',
        title: 'Respuesta Elástica',
        description: 'Retorno de energía del 95% para un mejor rendimiento deportivo.',
      },
      {
        icon: 'sun',
        title: 'Resistencia UV',
        description: 'Materiales estabilizados contra radiación ultravioleta para durabilidad prolongada.',
      },
      {
        icon: 'tool',
        title: 'Fácil Mantenimiento',
        description: 'Superficie de fácil limpieza que mantiene sus propiedades con mínimo mantenimiento.',
      },
    ],
    
    gallery: [
      {
        id: '1',
        url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
        alt: 'Vista general del polideportivo',
        caption: 'Vista panorámica de la cancha principal',
      },
      {
        id: '2',
        url: '/stadium-deportes/assets/estadios/club-gei.jpg',
        alt: 'Detalle de marcaciones',
        caption: 'Marcaciones precisas para baloncesto y voleibol',
      },
      {
        id: '3',
        url: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
        alt: 'Sistema de absorción',
        caption: 'Detalle del sistema multicapa de absorción de impactos',
      },
      {
        id: '4',
        url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
        alt: 'Instalación en proceso',
        caption: 'Proceso de instalación del piso deportivo',
      },
    ],
  },
  
  {
    id: '2',
    slug: 'club-gei',
    title: 'Club GEI',
    subtitle: 'Renovación con tecnología de punta',
    badge: 'Innovación Deportiva',
    heroImage: '/stadium-deportes/assets/estadios/club-gei.jpg',
    description: 'Proyecto de renovación integral de la cancha principal del Club GEI, implementando tecnología de última generación en pisos deportivos. La intervención incluyó la remoción completa del piso anterior, reestructuración del sustrato y la instalación de un sistema modular de alto rendimiento. Este nuevo piso ofrece características excepcionales de juego, durabilidad y estética, posicionando al Club GEI como referente en infraestructura deportiva moderna.',
    
    location: 'Córdoba, Argentina',
    client: 'Club GEI',
    completionDate: 'Enero 2024',
    area: '900 m²',
    duration: '2 meses',
    
    categories: ['Baloncesto', 'Fútbol Sala', 'Handball'],
    
    specifications: [
      { label: 'Material Principal', value: 'Sistema Modular de PVC' },
      { label: 'Certificación', value: 'FIBA Level 2 / EN 14904' },
      { label: 'Espesor Total', value: '7.0 mm' },
      { label: 'Absorción de Impactos', value: '42% - EN 14808' },
      { label: 'Coeficiente de Fricción', value: '0.65 - EN 13036-4' },
      { label: 'Resistencia al Desgaste', value: 'Clase T (Tráfico Intenso)' },
      { label: 'Deformación Vertical', value: '2.5 mm' },
      { label: 'Rebote de Balón', value: '93%' },
      { label: 'Color', value: 'Verde/Amarillo con líneas múltiples' },
      { label: 'Garantía', value: '8 años' },
      { label: 'Instalación', value: 'Sistema de click sin adhesivos' },
      { label: 'Tiempo de Curado', value: 'Inmediato - Uso inmediato' },
    ],
    
    features: [
      {
        icon: 'layers',
        title: 'Sistema Modular',
        description: 'Instalación rápida sin adhesivos, permitiendo reemplazo fácil de secciones dañadas.',
      },
      {
        icon: 'recycle',
        title: 'Ecológico',
        description: '100% reciclable y libre de sustancias nocivas. Certificado con sello verde.',
      },
      {
        icon: 'trending-up',
        title: 'Resistencia Extrema',
        description: 'Diseñado para soportar tráfico intenso y uso continuo sin degradación.',
      },
      {
        icon: 'volume-2',
        title: 'Reducción de Ruido',
        description: 'Sistema de atenuación acústica que reduce el ruido en un 19 dB.',
      },
      {
        icon: 'award',
        title: 'Multi-certificado',
        description: 'Cumple con FIBA, BWF, IHF y otras federaciones deportivas internacionales.',
      },
      {
        icon: 'clock',
        title: 'Instalación Rápida',
        description: 'Sistema de montaje rápido que reduce tiempos de instalación en 40%.',
      },
    ],
    
    gallery: [
      {
        id: '1',
        url: '/stadium-deportes/assets/estadios/club-gei.jpg',
        alt: 'Vista general Club GEI',
        caption: 'Nueva superficie modular instalada',
      },
      {
        id: '2',
        url: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
        alt: 'Detalle de instalación modular',
        caption: 'Sistema de ensamblaje sin adhesivos',
      },
      {
        id: '3',
        url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
        alt: 'Marcaciones deportivas',
        caption: 'Marcaciones para múltiples deportes',
      },
      {
        id: '4',
        url: '/stadium-deportes/assets/estadios/club-gei.jpg',
        alt: 'Cancha en uso',
        caption: 'Cancha en pleno uso durante competencia',
      },
    ],
  },
  
  {
    id: '3',
    slug: 'gimnasia-ituzaingo',
    title: 'Gimnasia Ituzaingó',
    subtitle: 'Alta performance con certificación internacional',
    badge: 'Alta Performance',
    heroImage: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
    description: 'Instalación de piso deportivo de alta performance en el estadio de Gimnasia Ituzaingó, diseñado para satisfacer las demandas de entrenamientos intensivos y competencias oficiales de nivel profesional. El proyecto incorporó tecnología de punta en absorción de impactos, tracción y durabilidad, logrando certificaciones internacionales que permiten albergar eventos de máximo nivel. La superficie multicapa garantiza el mejor rendimiento deportivo mientras protege la salud de los atletas.',
    
    location: 'Ituzaingó, Buenos Aires, Argentina',
    client: 'Club Gimnasia y Esgrima de Ituzaingó',
    completionDate: 'Noviembre 2023',
    area: '1,050 m²',
    duration: '2.5 meses',
    
    categories: ['Baloncesto', 'Voleibol', 'Futsal', 'Handball'],
    
    specifications: [
      { label: 'Material Principal', value: 'Piso Vinílico Deportivo Premium' },
      { label: 'Certificación', value: 'FIBA Approved / BWF Certified' },
      { label: 'Espesor Total', value: '8.0 mm' },
      { label: 'Absorción de Impactos', value: '48% - EN 14808' },
      { label: 'Coeficiente de Fricción', value: '0.58 - EN 13036-4' },
      { label: 'Resistencia a Rodillos', value: '>2,500 ciclos sin deformación' },
      { label: 'Deformación Vertical', value: '2.8 mm (Área 3)' },
      { label: 'Rebote de Balón', value: '96%' },
      { label: 'Color', value: 'Naranja/Azul con señalización LED' },
      { label: 'Garantía', value: '12 años' },
      { label: 'Clasificación al Fuego', value: 'Bfl-s1 (Mínima propagación)' },
      { label: 'Tratamiento Superficial', value: 'PUR - Poliuretano reforzado' },
    ],
    
    features: [
      {
        icon: 'target',
        title: 'Máxima Performance',
        description: 'Certificado para competencias de nivel olímpico y campeonatos mundiales.',
      },
      {
        icon: 'heart',
        title: 'Protección Deportiva',
        description: 'Sistema de 3 capas que reduce lesiones en articulaciones hasta un 35%.',
      },
      {
        icon: 'thermometer',
        title: 'Estabilidad Dimensional',
        description: 'Mantiene sus propiedades en rangos de temperatura de -10°C a 50°C.',
      },
      {
        icon: 'eye',
        title: 'Visibilidad Óptima',
        description: 'Acabado mate que elimina reflejos y mejora la visibilidad durante el juego.',
      },
      {
        icon: 'shield',
        title: 'Antibacteriano',
        description: 'Tratamiento antimicrobiano que previene el crecimiento de bacterias y hongos.',
      },
      {
        icon: 'battery-charging',
        title: 'Retorno de Energía',
        description: 'Sistema que devuelve el 96% de la energía para mejor rendimiento atlético.',
      },
    ],
    
    gallery: [
      {
        id: '1',
        url: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
        alt: 'Vista del estadio Gimnasia Ituzaingó',
        caption: 'Cancha principal con nuevo piso de alta performance',
      },
      {
        id: '2',
        url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
        alt: 'Sistema multicapa',
        caption: 'Detalle del sistema de 3 capas de absorción',
      },
      {
        id: '3',
        url: '/stadium-deportes/assets/estadios/club-gei.jpg',
        alt: 'Competencia oficial',
        caption: 'Partido oficial de baloncesto',
      },
      {
        id: '4',
        url: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
        alt: 'Iluminación LED',
        caption: 'Sistema de señalización LED integrado',
      },
    ],
  },
];
