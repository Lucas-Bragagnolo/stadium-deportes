import type { Novedad } from '../types/novedades';

export const novedadesMock: Novedad[] = [
  {
    id: '1',
    tipo: 'evento',
    titulo: 'Stadium Deportes presente en el Juego de las Estrellas 2025',
    subtitulo: 'Una noche inolvidable de básquet profesional',
    descripcion: 'Fuimos patrocinadores oficiales del evento más esperado del año, donde las mejores estrellas del básquet argentino se reunieron para una noche espectacular.',
    contenido: `
      <p>El pasado fin de semana, Stadium Deportes tuvo el honor de ser uno de los patrocinadores oficiales del Juego de las Estrellas 2025, el evento más importante del calendario del básquet nacional.</p>
      <p>El estadio Luna Park fue el escenario perfecto para una noche que quedará grabada en la memoria de todos los fanáticos del deporte. Con más de 10,000 espectadores presentes, el ambiente fue electrizante desde el primer momento.</p>
      <h3>Nuestra participación</h3>
      <p>Como parte de nuestro compromiso con el desarrollo del básquet en Argentina, instalamos una cancha demostrativa con nuestros productos premium, donde los asistentes pudieron experimentar la calidad de nuestros pisos deportivos.</p>
    `,
    imagen: '/assets/novedades/all-star-2025.jpg',
    imagenes: [
      '/assets/novedades/all-star-2025-1.jpg',
      '/assets/novedades/all-star-2025-2.jpg',
      '/assets/novedades/all-star-2025-3.jpg'
    ],
    fecha: '2025-12-01',
    autor: 'Stadium Deportes',
    ubicacion: 'Luna Park, Buenos Aires',
    destacado: true,
    etiquetas: ['básquet', 'evento', 'patrocinio', 'all-star'],
    slug: 'juego-estrellas-2025'
  },
  {
    id: '2',
    tipo: 'evento',
    titulo: 'Torneo de Básquet Callejero 3x3 Stadium',
    subtitulo: 'El básquet vuelve a las calles',
    descripcion: 'Organizamos el torneo más grande de básquet 3x3 de la ciudad, reuniendo a más de 200 equipos en una competencia épica durante todo el fin de semana.',
    contenido: `
      <p>El básquet callejero está más vivo que nunca. Este mes organizamos la primera edición del Torneo Stadium 3x3, que reunió a jugadores de todos los niveles en una celebración del deporte urbano.</p>
      <p>Durante dos días, las canchas ubicadas en el Parque Centenario fueron el escenario de partidos intensos, música y la mejor energía del básquet callejero.</p>
    `,
    imagen: '/assets/novedades/torneo-3x3.jpg',
    fecha: '2025-11-15',
    autor: 'Stadium Deportes',
    ubicacion: 'Parque Centenario, Buenos Aires',
    destacado: true,
    etiquetas: ['básquet', '3x3', 'torneo', 'callejero'],
    slug: 'torneo-basquet-callejero-3x3'
  },
  {
    id: '3',
    tipo: 'logro',
    titulo: 'Nuevo récord: 500 canchas instaladas en Argentina',
    subtitulo: 'Un hito histórico para Stadium Deportes',
    descripcion: 'Celebramos haber alcanzado la instalación de nuestra cancha número 500 en todo el país, consolidándonos como líderes en equipamiento deportivo profesional.',
    imagen: '/assets/novedades/500-canchas.jpg',
    fecha: '2025-11-08',
    destacado: false,
    etiquetas: ['logro', 'instalaciones', 'crecimiento'],
    slug: '500-canchas-instaladas'
  },
  {
    id: '4',
    tipo: 'proyecto',
    titulo: 'Renovación del Polideportivo Municipal de Córdoba',
    subtitulo: 'Transformando espacios deportivos',
    descripcion: 'Completamos la renovación integral del polideportivo más grande de Córdoba, incluyendo 3 canchas de básquet profesional y nuevos tableros LED.',
    imagen: '/assets/novedades/polideportivo-cordoba.jpg',
    fecha: '2025-10-25',
    ubicacion: 'Córdoba, Argentina',
    destacado: false,
    etiquetas: ['proyecto', 'instalación', 'córdoba', 'polideportivo'],
    slug: 'renovacion-polideportivo-cordoba'
  },
  {
    id: '5',
    tipo: 'noticia',
    titulo: 'Stadium Deportes firma alianza con la Liga Nacional de Básquet',
    subtitulo: 'Proveedor oficial de equipamiento',
    descripcion: 'Nos convertimos en el proveedor oficial de equipamiento deportivo de la Liga Nacional de Básquet para las próximas tres temporadas.',
    imagen: '/assets/novedades/alianza-lnb.jpg',
    fecha: '2025-10-15',
    destacado: true,
    etiquetas: ['alianza', 'liga nacional', 'básquet', 'patrocinio'],
    slug: 'alianza-liga-nacional-basquet'
  },
  {
    id: '6',
    tipo: 'evento',
    titulo: 'Campus de Verano Stadium 2025',
    subtitulo: 'Entrenamiento de élite para jóvenes talentos',
    descripcion: 'Anunciamos la tercera edición de nuestro campus de verano, donde jóvenes promesas del básquet entrenarán con ex jugadores profesionales.',
    imagen: '/assets/novedades/campus-verano.jpg',
    fecha: '2025-10-01',
    ubicacion: 'Club Obras Sanitarias, Buenos Aires',
    destacado: false,
    etiquetas: ['campus', 'entrenamiento', 'juveniles', 'verano'],
    slug: 'campus-verano-2025'
  },
  {
    id: '7',
    tipo: 'promocion',
    titulo: 'Black Friday Stadium: Hasta 40% OFF en equipamiento',
    subtitulo: 'Los mejores descuentos del año',
    descripcion: 'Aprovechá los descuentos exclusivos de Black Friday en toda nuestra línea de productos. Pelotas, tableros, equipamiento y más con hasta 40% de descuento.',
    imagen: '/assets/novedades/black-friday.jpg',
    fecha: '2025-11-20',
    destacado: false,
    etiquetas: ['promoción', 'descuentos', 'black friday'],
    slug: 'black-friday-2025'
  },
  {
    id: '8',
    tipo: 'proyecto',
    titulo: 'Nueva cancha para el Club Atlético San Lorenzo',
    subtitulo: 'Equipamiento de última generación',
    descripcion: 'Finalizamos la instalación de una nueva cancha de básquet profesional para el Club Atlético San Lorenzo, con tecnología de punta y sistemas de iluminación LED.',
    imagen: '/assets/novedades/san-lorenzo-cancha.jpg',
    fecha: '2025-09-28',
    ubicacion: 'Boedo, Buenos Aires',
    destacado: false,
    etiquetas: ['proyecto', 'san lorenzo', 'instalación', 'básquet'],
    slug: 'cancha-san-lorenzo'
  },
  {
    id: '9',
    tipo: 'noticia',
    titulo: 'Nuevos tableros LED inteligentes en nuestro catálogo',
    subtitulo: 'Tecnología de vanguardia',
    descripcion: 'Incorporamos a nuestro catálogo los nuevos tableros LED con tecnología inteligente, que incluyen estadísticas en tiempo real y conectividad Bluetooth.',
    imagen: '/assets/novedades/tableros-led.jpg',
    fecha: '2025-09-15',
    destacado: false,
    etiquetas: ['productos', 'tableros', 'tecnología', 'LED'],
    slug: 'tableros-led-inteligentes'
  },
  {
    id: '10',
    tipo: 'evento',
    titulo: 'Clinic de Básquet con Manu Ginóbili',
    subtitulo: 'Una experiencia única con la leyenda',
    descripcion: 'Organizamos un clinic exclusivo con Manu Ginóbili para jóvenes jugadores, donde compartió su experiencia y técnicas que lo llevaron a la NBA.',
    imagen: '/assets/novedades/clinic-manu.jpg',
    fecha: '2025-09-01',
    ubicacion: 'Bahía Blanca, Argentina',
    destacado: true,
    etiquetas: ['clinic', 'manu ginóbili', 'básquet', 'leyenda'],
    slug: 'clinic-manu-ginobili'
  }
];

// Función helper para obtener novedades destacadas
export const getNovedadesDestacadas = (): Novedad[] => {
  return novedadesMock.filter(n => n.destacado).slice(0, 4);
};

// Función helper para obtener novedades por tipo
export const getNovedadesPorTipo = (tipo: string): Novedad[] => {
  if (tipo === 'todos') return novedadesMock;
  return novedadesMock.filter(n => n.tipo === tipo);
};

// Función helper para obtener una novedad por slug
export const getNovedadPorSlug = (slug: string): Novedad | undefined => {
  return novedadesMock.find(n => n.slug === slug);
};
