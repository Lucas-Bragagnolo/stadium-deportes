// Interfaces de TypeScript para la estructura de datos de productos de Stadium-Deportes


export interface Imagen {
  id: string;
  url: string;
  textoAlternativo?: string;
}

export interface Categoria {
  id: string;
  nombre: string;
  slug: string;
}

export interface Marca {
  id: string;
  nombre: string;
  slug?: string;
}

export interface Coleccion {
  id: string;
  nombre: string;
  slug: string;
  descripcion?: string;
  imagenBanner?: string;
}

export interface OpcionDeVariante {
  nombre: string; // ej: "Talle"
  valor: string;  // ej: "M"
}

export interface Variante {
  id: string;
  sku: string;
  stock: number;
  opciones: OpcionDeVariante[];
  precio?: number; // opcional, para sobreescribir el precio principal
  imagenes?: Imagen[];
  precioDeDescuento?: number; // opcional, para sobreescribir el precio de descuento
}

export interface Atributo {
  nombre: string; // ej: "Material"
  valor: string;  // ej: "Algodón"
}

export interface Dimensiones {
  alto: number;        // en cm
  ancho: number;       // en cm
  profundidad: number; // en cm
  peso: number;        // en kg
}
 
export interface Producto {
  id: string | number;
  sku: string;
  nombre: string;
  descripcion: string;
  precio: number;
  precioDeDescuento?: number;
  stock: number;
  estaActivo: boolean;
  destacado?: boolean;
  imagenes: Imagen[];
  categorias: Categoria[];
  marca?: Marca;
  variantes?: Variante[];
  atributos: Atributo[];
  dimensiones: Dimensiones;
  colecciones?: Coleccion[];
  deporte?: string; // Nuevo campo opcional para el deporte asociado
  fechaDeCreacion: Date;
  fechaDeActualizacion: Date;
}