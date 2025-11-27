import { useCarrito as useCarritoContext } from '../context/CarritoContext';
import type { ItemCarrito } from '../context/CarritoContext';

// Re-exportar el hook desde el contexto para mantener compatibilidad
export const useCarrito = useCarritoContext;

/**
 * Hook para obtener estadísticas del carrito
 * Útil para componentes que solo necesitan información de estado sin modificar el carrito
 */
export const useCarritoStats = () => {
  const { items, obtenerTotal, obtenerCantidadItems, obtenerSubtotal, cuponAplicado } = useCarritoContext();
  
  return {
    cantidadItems: obtenerCantidadItems(),
    total: obtenerTotal(),
    subtotal: obtenerSubtotal(),
    tieneItems: items.length > 0,
    tieneCupon: !!cuponAplicado,
    items: items.length
  };
};

/**
 * Hook para validaciones relacionadas con el carrito
 */
export const useCarritoValidation = () => {
  const { items } = useCarritoContext();
  
  const validarStock = () => {
    const itemsSinStock = items.filter((item: ItemCarrito) => {
      const stockDisponible = item.variante?.stock || item.producto.stock;
      return stockDisponible < item.cantidad;
    });
    
    return {
      esValido: itemsSinStock.length === 0,
      itemsSinStock,
      cantidadItemsSinStock: itemsSinStock.length
    };
  };
  
  const validarProductosActivos = () => {
    const itemsInactivos = items.filter((item: ItemCarrito) => !item.producto.estaActivo);
    
    return {
      esValido: itemsInactivos.length === 0,
      itemsInactivos,
      cantidadItemsInactivos: itemsInactivos.length
    };
  };
  
  const validarCarritoCompleto = () => {
    const stockValidation = validarStock();
    const activeValidation = validarProductosActivos();
    
    return {
      esValido: stockValidation.esValido && activeValidation.esValido,
      errores: [
        ...(!stockValidation.esValido ? ['Algunos productos no tienen stock suficiente'] : []),
        ...(!activeValidation.esValido ? ['Algunos productos ya no están disponibles'] : [])
      ]
    };
  };
  
  return {
    validarStock,
    validarProductosActivos,
    validarCarritoCompleto
  };
};