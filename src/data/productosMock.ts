import type { Producto } from '../types/producto';


export const productosMock: Producto[] = [
  // Pelota de básquet profesional
  {
    id: "pelota-molten-g7",
    sku: "MOLTEN-G7",
    nombre: "Pelota Molten G7 Fiba Oficial",
    descripcion: "Pelota de básquet profesional tamaño 7, aprobada por la FIBA. Ideal para partidos y entrenamientos de alto nivel.",
    precio: 57000,
    stock: 15,
    estaActivo: true,
    destacado: true,
    deporte: "Básquet",
    imagenes: [
      {
        id: "img-pelota-001",
        url: "/stadium-deportes/assets/productos-mock/pelota-molten.webp",
        textoAlternativo: "Pelota Molten G7 tamaño 7"
      },
      {
        id: "img-pelota-002",
        url: "/stadium-deportes/assets/productos-mock/pelota-molten2.webp",
        textoAlternativo: "Pelota Molten G7 detalle grip"
      }
    ],
    categorias: [
      {
        id: "cat-pelotas",
        nombre: "Pelotas",
        slug: "pelotas"
      }
    ],
    marca: {
      id: "marca-molten",
      nombre: "Molten",
      slug: "molten"
    },
    colecciones: [
      {
        id: "col_fiba",
        nombre: "FIBA Official",
        slug: "fiba-official"
      }
    ],
    atributos: [
      {
        nombre: "Material",
        valor: "Cuero sintético"
      },
      {
        nombre: "Tamaño",
        valor: "7"
      }
    ],
    dimensiones: {
      alto: 24.5,
      ancho: 24.5,
      profundidad: 24.5,
      peso: 0.62
    },
    fechaDeCreacion: new Date('2024-01-10T09:00:00Z'),
    fechaDeActualizacion: new Date('2024-09-20T14:45:00Z'),
    variantes: [
      {
        id: "var-monten-g7-original",
        sku: "BB-MOLTEN-001-7",
        stock: 8,
        precio: 57000,
        opciones: [
          { nombre: "Color", valor: "Original" }
        ],
        imagenes: [
          {
            id: "img-var-pelota-001-7-1",
            url: "/stadium-deportes/assets/productos-mock/pelota-molten.webp",
            textoAlternativo: "Pelota Molten G7 tamaño 7"
          },
          {
            id: "img-var-pelota-001-7-2",
            url: "/stadium-deportes/assets/productos-mock/pelota-molten2.webp",
            textoAlternativo: "Detalle grip tamaño 7"
          }
        ]
      },
      {
        id: "var-pelota-001-size6",
        sku: "BB-SPALDING-001-6",
        stock: 5,
        precio: 57000,
        opciones: [
          { nombre: "Color", valor: "Negra" }
        ],
        imagenes: [
          {
            id: "img-var-pelota-001-7-1",
            url: "/stadium-deportes/assets/productos-mock/pelota-negra.webp",
            textoAlternativo: "Pelota Spalding NBA tamaño 7"
          },
          {
            id: "img-var-pelota-001-7-2",
            url: "/stadium-deportes/assets/productos-mock/pelota-negra2.webp",
            textoAlternativo: "Detalle grip tamaño 7"
          }
        ]
      },
      {
        id: "var-pelota-001-size5",
        sku: "BB-SPALDING-001-5",
        stock: 10,
        precio: 57000,
        precioDeDescuento: 44000,
        opciones: [
          { nombre: "Color", valor: "Azul" }
          
        ],
        imagenes: [
          {
            id: "img-var-pelota-001-7-1",
            url: "/stadium-deportes/assets/productos-mock/pelota-azul.webp",
            textoAlternativo: "Pelota Spalding NBA tamaño 7"
          },
          {
            id: "img-var-pelota-001-7-2",
            url: "/stadium-deportes/assets/productos-mock/pelota-azul2.webp",
            textoAlternativo: "Detalle grip tamaño 7"
          }
        ]
      }
    ]
  },



];