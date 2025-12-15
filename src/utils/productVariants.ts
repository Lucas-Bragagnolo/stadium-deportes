import type { Producto, Variante, Imagen } from '../types/producto';

/**
 * Representa un producto "aplanado" donde cada variante se muestra como un producto individual
 * pero mantiene referencia al producto padre y la variante específica
 */
export interface ProductoAplanado extends Omit<Producto, 'id'> {
  /** ID único para el producto aplanado (combina producto + variante) */
  id: string;
  /** ID del producto padre original */
  productoId: string | number;
  /** La variante específica que representa este producto aplanado */
  variante?: Variante;
  /** ID de la variante para navegación */
  varianteId?: string;
  /** Nombre de la variante para mostrar en el título */
  nombreVariante?: string;
  /** Precio base del producto padre (para calcular descuentos) */
  precioBaseProductoPadre: number;
}

/**
 * Genera un nombre descriptivo para una variante basado en sus opciones
 */
function getNombreVariante(variante: Variante): string {
  return variante.opciones.map(op => op.valor).join(' / ');
}

/**
 * Convierte un array de productos en un array aplanado donde cada variante
 * se representa como un producto individual.
 * 
 * Si un producto tiene variantes, genera un ProductoAplanado por cada variante.
 * Si un producto no tiene variantes, lo devuelve como un único ProductoAplanado.
 * 
 * @param productos - Array de productos originales
 * @returns Array de productos aplanados
 */
export function flattenProductsWithVariants(productos: Producto[]): ProductoAplanado[] {
  const productosAplanados: ProductoAplanado[] = [];

  for (const producto of productos) {
    // Si el producto tiene variantes, crear un producto aplanado por cada una
    if (producto.variantes && producto.variantes.length > 0) {
      for (const variante of producto.variantes) {
        const nombreVariante = getNombreVariante(variante);
        
        // Determinar las imágenes: usar las de la variante si existen, sino las del producto
        const imagenes: Imagen[] = variante.imagenes && variante.imagenes.length > 0
          ? variante.imagenes
          : producto.imagenes;

        // Determinar el precio: usar el de la variante si existe, sino el del producto
        const precio = variante.precio ?? producto.precio;
        const precioDeDescuento = variante.precioDeDescuento ?? producto.precioDeDescuento;

        // Determinar el stock de esta variante específica
        const stock = variante.stock;

        const productoAplanado: ProductoAplanado = {
          ...producto,
          id: `${producto.id}-${variante.id}`, // ID único combinando producto y variante
          productoId: producto.id,
          variante,
          varianteId: variante.id,
          nombreVariante,
          nombre: `${producto.nombre} - ${nombreVariante}`,
          imagenes,
          precio,
          precioDeDescuento,
          stock,
          sku: variante.sku,
          precioBaseProductoPadre: producto.precio, // Guardar precio base para calcular descuentos
        };

        productosAplanados.push(productoAplanado);
      }
    } else {
      // Si no tiene variantes, agregarlo como un producto aplanado simple
      const productoAplanado: ProductoAplanado = {
        ...producto,
        id: producto.id.toString(),
        productoId: producto.id,
        precioBaseProductoPadre: producto.precio, // El mismo precio base
      };

      productosAplanados.push(productoAplanado);
    }
  }

  return productosAplanados;
}

/**
 * Encuentra el producto padre original dado un producto aplanado
 */
export function getProductoPadre(
  productoAplanado: ProductoAplanado, 
  productos: Producto[]
): Producto | undefined {
  return productos.find(p => p.id === productoAplanado.productoId);
}
