import type { FlooringType, InstallationStep, FlooringBenefit, GalleryItem } from '../types/flooring';

export const flooringTypes: FlooringType[] = [
  {
    id: '1',
    name: 'Pisos de Madera Natural',
    slug: 'madera-natural',
    tagline: 'Elegancia y rendimiento clásico',
    description: 'Pisos de madera de arce duro, la opción preferida para gimnasios profesionales y competencias de alto nivel. Ofrecen la combinación perfecta entre estética tradicional, rendimiento deportivo y durabilidad excepcional.',
    image: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    icon: 'tree-pine',
    features: [
      'Madera de arce canadiense certificado',
      'Sistema de amortiguación profesional',
      'Acabado ultraresistente al desgaste',
      'Apariencia clásica y elegante',
      'Reparable y renovable',
      'Acústica natural superior'
    ],
    applications: ['Baloncesto profesional', 'Voleibol', 'Gimnasios multipropósito', 'Centros deportivos premium'],
    certifications: ['FIBA Level 1', 'BWF Approved', 'EN 14904 Class A1', 'MFMA Certified'],
    specifications: [
      { label: 'Material', value: 'Arce duro canadiense' },
      { label: 'Espesor', value: '22mm tablones + sistema base' },
      { label: 'Absorción de impactos', value: '45-55%' },
      { label: 'Acabado', value: 'Poliuretano deportivo mate' },
      { label: 'Garantía', value: '15 años estructural' },
      { label: 'Vida útil', value: '30+ años con mantenimiento' },
    ]
  },
  {
    id: '2',
    name: 'Pisos Modulares Encastrables',
    slug: 'modulares-encastrables',
    tagline: 'Versatilidad e instalación rápida',
    description: 'Sistema modular de alto rendimiento fabricado en polipropileno de grado deportivo. Instalación sin adhesivos mediante sistema de click, permitiendo desmontaje, reubicación y mantenimiento fácil. Ideal para instalaciones temporales y permanentes.',
    image: '/stadium-deportes/assets/estadios/club-gei.jpg',
    icon: 'grid-3x3',
    features: [
      'Instalación sin adhesivos (sistema click)',
      'Desmontable y reubicable',
      'Drenaje integrado para exteriores',
      'Múltiples colores y diseños',
      'Mantenimiento mínimo',
      'Resistente a condiciones climáticas extremas'
    ],
    applications: ['Canchas exteriores', 'Patios multiuso', 'Canchas de tenis', 'Fútbol sala', 'Baloncesto recreativo'],
    certifications: ['EN 14877', 'ISO 9001', 'UV Stable', 'Reciclable 100%'],
    specifications: [
      { label: 'Material', value: 'Polipropileno copolímero PP' },
      { label: 'Dimensión módulo', value: '30x30cm o 25x25cm' },
      { label: 'Espesor', value: '13-18mm según aplicación' },
      { label: 'Sistema', value: 'Click de encastre sin herramientas' },
      { label: 'Garantía', value: '8 años' },
      { label: 'Instalación', value: 'Inmediata - uso mismo día' },
    ]
  },
  {
    id: '3',
    name: 'Pisos Sintéticos de Poliuretano',
    slug: 'sinteticos-poliuretano',
    tagline: 'Tecnología de punta en rendimiento',
    description: 'Superficie sintética multicapa de poliuretano de última generación. Combina máxima absorción de impactos, tracción óptima y durabilidad extrema. Diseñado para competencias profesionales internacionales con certificaciones de todas las federaciones deportivas.',
    image: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
    icon: 'layers',
    features: [
      'Tecnología multicapa avanzada',
      'Absorción de impactos hasta 55%',
      'Tracción calibrada profesional',
      'Resistencia extrema al tráfico',
      'Colores vibrantes personalizables',
      'Superficie antibacteriana'
    ],
    applications: ['Baloncesto FIBA', 'Voleibol internacional', 'Handball profesional', 'Badminton BWF', 'Deportes indoor multifuncionales'],
    certifications: ['FIBA Level 1', 'BWF Approved', 'IHF Certified', 'EN 14904', 'ISO 24765'],
    specifications: [
      { label: 'Material', value: 'Poliuretano multicapa' },
      { label: 'Espesor total', value: '6.5-8.0mm' },
      { label: 'Absorción impactos', value: '45-55% EN 14808' },
      { label: 'Fricción', value: '0.5-0.7 EN 13036-4' },
      { label: 'Garantía', value: '10 años' },
      { label: 'Mantenimiento', value: 'Bajo - limpieza regular' },
    ]
  },
  {
    id: '4',
    name: 'Pisos de Caucho Reciclado',
    slug: 'caucho-reciclado',
    tagline: 'Sustentabilidad y alta performance',
    description: 'Superficie fabricada con caucho reciclado de neumáticos, ofreciendo una solución ecológica sin comprometer el rendimiento. Ideal para gimnasios, zonas de pesas, áreas de fitness funcional y espacios deportivos que priorizan la sostenibilidad.',
    image: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    icon: 'recycle',
    features: [
      '100% material reciclado post-consumo',
      'Excelente absorción de impactos',
      'Reducción de ruido hasta 25dB',
      'Antideslizante en seco y húmedo',
      'Certificación ecológica',
      'Resistente a aceites y químicos'
    ],
    applications: ['Gimnasios y fitness', 'Áreas de pesas', 'CrossFit boxes', 'Zonas de entrenamiento funcional', 'Pasillos deportivos'],
    certifications: ['ISO 14001 Ambiental', 'LEED Points', 'FloorScore Certified', 'REACH Compliant'],
    specifications: [
      { label: 'Material', value: 'Caucho reciclado + ligantes PU' },
      { label: 'Espesor', value: '6-15mm según uso' },
      { label: 'Densidad', value: '900-1100 kg/m³' },
      { label: 'Formato', value: 'Rollos o losetas' },
      { label: 'Garantía', value: '7 años' },
      { label: 'Reciclable', value: 'Sí - fin de vida útil' },
    ]
  },
  {
    id: '5',
    name: 'Pisos Deportivos para Exteriores',
    slug: 'exteriores',
    tagline: 'Resistencia climática extrema',
    description: 'Sistemas específicamente diseñados para soportar condiciones climáticas adversas. Resistentes a UV, lluvia, nieve, y cambios extremos de temperatura. Mantienen sus propiedades deportivas en cualquier clima, con drenaje eficiente y durabilidad prolongada.',
    image: '/stadium-deportes/assets/estadios/club-gei.jpg',
    icon: 'sun',
    features: [
      'Resistencia UV extrema',
      'Sistema de drenaje rápido',
      'Resistente a heladas y calor extremo',
      'No se decolora ni agrieta',
      'Tracción óptima incluso húmedo',
      'Bajo mantenimiento'
    ],
    applications: ['Canchas de tenis', 'Baloncesto 3x3', 'Patios escolares', 'Parques deportivos municipales', 'Áreas recreativas'],
    certifications: ['EN 14877 Outdoor', 'ITF Tennis', 'UV Stable 5000h', 'Weather Resistant'],
    specifications: [
      { label: 'Material', value: 'Acrílico modificado o PP' },
      { label: 'Base', value: 'Asfalto o concreto' },
      { label: 'Espesor', value: '3-5mm capa + sistema' },
      { label: 'Drenaje', value: 'Perforado o permeable' },
      { label: 'Garantía', value: '10 años UV' },
      { label: 'Rango temperatura', value: '-40°C a +80°C' },
    ]
  },
  {
    id: '6',
    name: 'Pisos de Vinilo Deportivo',
    slug: 'vinilo-deportivo',
    tagline: 'Equilibrio perfecto precio-calidad',
    description: 'Pisos de PVC heterogéneo compacto, ofreciendo excelente relación costo-beneficio sin sacrificar rendimiento. Superficie homogénea de alta densidad, fácil mantenimiento y gran variedad de diseños. Perfectos para instituciones educativas y centros deportivos.',
    image: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
    icon: 'square-stack',
    features: [
      'Excelente relación precio-calidad',
      'Instalación rápida',
      'Gran variedad de colores',
      'Fácil limpieza y mantenimiento',
      'Confort acústico',
      'Resistencia química'
    ],
    applications: ['Escuelas y colegios', 'Centros deportivos municipales', 'Gimnasios comunitarios', 'Salas multiuso', 'Espacios polideportivos'],
    certifications: ['FIBA Level 2', 'EN 14904 Class A2', 'FloorScore', 'Fire Rating Bfl-s1'],
    specifications: [
      { label: 'Material', value: 'PVC homogéneo compacto' },
      { label: 'Espesor', value: '5-7mm' },
      { label: 'Absorción', value: '35-42%' },
      { label: 'Formato', value: 'Rollos 1.5-2m ancho' },
      { label: 'Garantía', value: '8 años' },
      { label: 'Instalación', value: 'Adhesiva o flotante' },
    ]
  }
];

export const installationProcess: InstallationStep[] = [
  {
    number: 1,
    title: 'Evaluación y Diseño',
    description: 'Nuestro equipo técnico realiza una inspección completa del sitio, evalúa las condiciones del sustrato, toma medidas exactas y diseña la solución óptima según el uso y presupuesto.',
    icon: 'clipboard-check',
    duration: '1-2 días'
  },
  {
    number: 2,
    title: 'Preparación del Sustrato',
    description: 'Preparamos la base mediante nivelación láser, reparación de irregularidades, tratamiento de humedad y aplicación de imprimaciones. La preparación perfecta es clave para la durabilidad.',
    icon: 'wrench',
    duration: '2-5 días'
  },
  {
    number: 3,
    title: 'Sistema de Amortiguación',
    description: 'Instalamos el sistema de absorción de impactos seleccionado: pads elásticos, foam de alta densidad o sistemas de resortes, según las especificaciones técnicas requeridas.',
    icon: 'layers',
    duration: '1-3 días'
  },
  {
    number: 4,
    title: 'Instalación de Superficie',
    description: 'Colocamos la capa superficial deportiva utilizando técnicas especializadas: adhesivos específicos, sistemas flotantes o encastre. Control de expansión y contracción.',
    icon: 'hammer',
    duration: '3-7 días'
  },
  {
    number: 5,
    title: 'Marcación Deportiva',
    description: 'Aplicamos las líneas y marcaciones reglamentarias para cada deporte, utilizando pinturas de alta durabilidad. Precisión milimétrica según normativas internacionales.',
    icon: 'pencil-ruler',
    duration: '1-2 días'
  },
  {
    number: 6,
    title: 'Control de Calidad y Entrega',
    description: 'Realizamos pruebas exhaustivas de absorción, fricción, rebote y seguridad. Certificamos que todo cumple con las normativas. Capacitamos al personal en mantenimiento.',
    icon: 'check-circle',
    duration: '1 día'
  }
];

export const flooringBenefits: FlooringBenefit[] = [
  {
    icon: 'shield-check',
    title: 'Certificaciones Internacionales',
    description: 'Todos nuestros pisos cumplen con las certificaciones de FIBA, BWF, IHF y otras federaciones deportivas internacionales.'
  },
  {
    icon: 'heart-pulse',
    title: 'Reducción de Lesiones',
    description: 'Sistemas de absorción de impactos diseñados para minimizar el estrés en articulaciones y reducir lesiones deportivas hasta un 40%.'
  },
  {
    icon: 'clock',
    title: 'Durabilidad Comprobada',
    description: 'Materiales de primera calidad que garantizan 10-30 años de vida útil con el mantenimiento adecuado.'
  },
  {
    icon: 'leaf',
    title: 'Opciones Sustentables',
    description: 'Ofrecemos alternativas ecológicas con materiales reciclados y procesos de fabricación certificados ambientalmente.'
  },
  {
    icon: 'settings',
    title: 'Personalización Total',
    description: 'Diseños personalizados, logos integrados, combinaciones de colores y marcaciones específicas para tu identidad deportiva.'
  },
  {
    icon: 'headphones',
    title: 'Soporte Técnico Continuo',
    description: 'Asesoramiento permanente, planes de mantenimiento preventivo y servicio postventa con respuesta en 24 horas.'
  }
];

export const flooringGallery: GalleryItem[] = [
  {
    id: '1',
    url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    title: 'Polideportivo Islas Malvinas',
    category: 'Sintético',
    alt: 'Cancha de baloncesto profesional'
  },
  {
    id: '2',
    url: '/stadium-deportes/assets/estadios/club-gei.jpg',
    title: 'Club GEI - Renovación',
    category: 'Modular',
    alt: 'Sistema modular encastrable'
  },
  {
    id: '3',
    url: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
    title: 'Gimnasia Ituzaingó',
    category: 'Vinilo',
    alt: 'Piso vinílico deportivo'
  },
  {
    id: '4',
    url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    title: 'Centro Deportivo Municipal',
    category: 'Madera',
    alt: 'Piso de madera natural'
  },
  {
    id: '5',
    url: '/stadium-deportes/assets/estadios/club-gei.jpg',
    title: 'Gimnasio Funcional',
    category: 'Caucho',
    alt: 'Piso de caucho reciclado'
  },
  {
    id: '6',
    url: '/stadium-deportes/assets/estadios/estadio-gimnasia-ituzaingo.jpg',
    title: 'Cancha Exterior Tenis',
    category: 'Exterior',
    alt: 'Piso deportivo exterior'
  },
  {
    id: '7',
    url: '/stadium-deportes/assets/estadios/polideportivo-islas-malvinas.jpg',
    title: 'Complejo Polideportivo',
    category: 'Sintético',
    alt: 'Instalación compleja multicancha'
  },
  {
    id: '8',
    url: '/stadium-deportes/assets/estadios/club-gei.jpg',
    title: 'Escuela Deportiva',
    category: 'Vinilo',
    alt: 'Piso educativo multipropósito'
  }
];
