/**
 * Utilidades para cálculos de precios y descuentos
 * Maneja productos con variantes y sus descuentos de forma robusta
 */

import type { Producto } from '../types/producto';
import type { ProductoAplanado } from './productVariants';

/**
 * Información de precios calculada para un producto
 */
export interface PriceInfo {
  /** Precio original (sin descuento) */
  precioOriginal: number;
  /** Precio final (con descuento si aplica) */
  precioFinal: number;
  /** Si tiene descuento activo */
  tieneDescuento: boolean;
  /** Porcentaje de descuento (0-100) */
  porcentajeDescuento: number;
  /** Monto ahorrado */
  ahorro: number;
  /** Moneda */
  moneda: string;
}

/**
 * Calcula el precio original de referencia para un producto
 * Para variantes: usa el precio del producto padre como referencia
 * Para productos normales: usa su precio base
 */
export function getPrecioOriginalReferencia(
  producto: Producto | ProductoAplanado,
  productoPadre?: Producto
): number {
  // Si es un producto aplanado (variante), usar el precio del producto padre
  if (isProductoAplanado(producto) && productoPadre) {
    return productoPadre.precio;
  }
  
  // Si es un producto normal, usar su precio
  return producto.precio;
}

/**
 * Calcula información completa de precios para un producto o variante
 * 
 * @param producto - El producto o producto aplanado
 * @param productoPadre - El producto padre (opcional, para variantes)
 * @returns Información de precios calculada
 */
export function calcularPriceInfo(
  producto: Producto | ProductoAplanado,
  productoPadre?: Producto
): PriceInfo {
  const moneda = 'ARS';
  
  // Obtener precio original de referencia
  const precioOriginal = getPrecioOriginalReferencia(producto, productoPadre);
  
  // El precio actual del producto/variante
  const precioActual = producto.precio;
  
  // Precio de descuento explícito (si existe)
  const precioDeDescuentoExplicito = producto.precioDeDescuento;
  
  // Determinar el precio final y si hay descuento
  let precioFinal: number;
  let tieneDescuento = false;
  
  // Caso 1: Tiene precioDeDescuento explícito
  if (precioDeDescuentoExplicito && precioDeDescuentoExplicito > 0 && precioDeDescuentoExplicito < precioActual) {
    precioFinal = precioDeDescuentoExplicito;
    tieneDescuento = true;
  }
  // Caso 2: Es una variante con precio menor al producto padre
  else if (isProductoAplanado(producto) && productoPadre && precioActual < productoPadre.precio) {
    precioFinal = precioActual;
    tieneDescuento = true;
  }
  // Caso 3: El precio actual es menor al precio original (para productos normales)
  else if (precioActual < precioOriginal) {
    precioFinal = precioActual;
    tieneDescuento = true;
  }
  // Caso 4: No hay descuento
  else {
    precioFinal = precioActual;
    tieneDescuento = false;
  }
  
  // Calcular porcentaje de descuento
  const ahorro = tieneDescuento ? precioOriginal - precioFinal : 0;
  const porcentajeDescuento = tieneDescuento && precioOriginal > 0
    ? Math.round((ahorro / precioOriginal) * 100)
    : 0;
  
  return {
    precioOriginal,
    precioFinal,
    tieneDescuento,
    porcentajeDescuento,
    ahorro,
    moneda,
  };
}

/**
 * Calcula información de precios para un ProductoAplanado
 * Automáticamente determina el descuento comparando con el precio base
 */
export function calcularPriceInfoAplanado(
  productoAplanado: ProductoAplanado,
  precioBaseProductoPadre: number
): PriceInfo {
  const moneda = 'ARS';
  const precioOriginal = precioBaseProductoPadre;
  
  // El precio de esta variante específica
  const precioVariante = productoAplanado.precio;
  const precioDeDescuentoExplicito = productoAplanado.precioDeDescuento;
  
  let precioFinal: number;
  let tieneDescuento = false;
  
  // Caso 1: Tiene precioDeDescuento explícito
  if (precioDeDescuentoExplicito && precioDeDescuentoExplicito > 0 && precioDeDescuentoExplicito < precioVariante) {
    precioFinal = precioDeDescuentoExplicito;
    tieneDescuento = true;
  }
  // Caso 2: El precio de la variante es menor al precio base del producto padre
  else if (precioVariante < precioBaseProductoPadre) {
    precioFinal = precioVariante;
    tieneDescuento = true;
  }
  // Caso 3: No hay descuento
  else {
    precioFinal = precioVariante;
    tieneDescuento = false;
  }
  
  // Calcular usando el precio original del producto padre como referencia
  const ahorro = tieneDescuento ? precioOriginal - precioFinal : 0;
  const porcentajeDescuento = tieneDescuento && precioOriginal > 0
    ? Math.round((ahorro / precioOriginal) * 100)
    : 0;
  
  return {
    precioOriginal,
    precioFinal,
    tieneDescuento,
    porcentajeDescuento,
    ahorro,
    moneda,
  };
}

/**
 * Encuentra el rango de precios de un producto con variantes
 */
export function getRangoPreciosVariantes(producto: Producto): {
  min: number;
  max: number;
  tieneVariacionPrecios: boolean;
} {
  if (!producto.variantes || producto.variantes.length === 0) {
    const precio = producto.precioDeDescuento || producto.precio;
    return { min: precio, max: precio, tieneVariacionPrecios: false };
  }
  
  const precios = producto.variantes.map(v => {
    // Usar precioDeDescuento de la variante, o precio de la variante, o precio del producto
    return v.precioDeDescuento || v.precio || producto.precioDeDescuento || producto.precio;
  });
  
  const min = Math.min(...precios);
  const max = Math.max(...precios);
  
  return {
    min,
    max,
    tieneVariacionPrecios: min !== max,
  };
}

/**
 * Verifica si alguna variante tiene descuento respecto al precio base
 */
export function tieneVarianteEnOferta(producto: Producto): boolean {
  if (!producto.variantes || producto.variantes.length === 0) {
    return !!producto.precioDeDescuento && producto.precioDeDescuento < producto.precio;
  }
  
  const precioBase = producto.precio;
  
  return producto.variantes.some(variante => {
    const precioVariante = variante.precioDeDescuento || variante.precio;
    return precioVariante && precioVariante < precioBase;
  });
}

/**
 * Obtiene el máximo descuento disponible en cualquier variante
 */
export function getMaximoDescuentoVariantes(producto: Producto): number {
  if (!producto.variantes || producto.variantes.length === 0) {
    if (producto.precioDeDescuento && producto.precioDeDescuento < producto.precio) {
      return Math.round(((producto.precio - producto.precioDeDescuento) / producto.precio) * 100);
    }
    return 0;
  }
  
  const precioBase = producto.precio;
  let maxDescuento = 0;
  
  // Verificar descuento del producto base
  if (producto.precioDeDescuento && producto.precioDeDescuento < precioBase) {
    maxDescuento = Math.round(((precioBase - producto.precioDeDescuento) / precioBase) * 100);
  }
  
  // Verificar cada variante
  for (const variante of producto.variantes) {
    const precioFinalVariante = variante.precioDeDescuento || variante.precio;
    if (precioFinalVariante && precioFinalVariante < precioBase) {
      const descuento = Math.round(((precioBase - precioFinalVariante) / precioBase) * 100);
      maxDescuento = Math.max(maxDescuento, descuento);
    }
  }
  
  return maxDescuento;
}

// Type guard para verificar si es un ProductoAplanado
function isProductoAplanado(product: Producto | ProductoAplanado): product is ProductoAplanado {
  return 'productoId' in product;
}
