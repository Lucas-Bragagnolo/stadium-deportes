import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { Producto, Variante } from '../types/producto';
import { useToastStore } from '../components/ui/Toast';

// Interfaz para items del carrito
export interface ItemCarrito {
  productoId: string | number;
  varianteId?: string;
  cantidad: number;
  precioUnitario: number;
  precioDeDescuento?: number;
  producto: Producto;
  variante?: Variante;
  fechaAgregado: Date;
}

// Interfaz para cupones de descuento
export interface Cupon {
  codigo: string;
  tipo: 'porcentaje' | 'fijo';
  valor: number;
  descripcion: string;
  minimoCompra?: number;
}

// Estado del carrito
interface EstadoCarrito {
  items: ItemCarrito[];
  cuponAplicado?: Cupon;
  isLoading: boolean;
}

// Acciones del reducer
type AccionCarrito =
  | { type: 'CARGAR_CARRITO'; payload: ItemCarrito[] }
  | { type: 'AGREGAR_ITEM'; payload: ItemCarrito }
  | { type: 'ACTUALIZAR_CANTIDAD'; payload: { productoId: string | number; varianteId?: string; cantidad: number } }
  | { type: 'ELIMINAR_ITEM'; payload: { productoId: string | number; varianteId?: string } }
  | { type: 'VACIAR_CARRITO' }
  | { type: 'APLICAR_CUPON'; payload: Cupon }
  | { type: 'REMOVER_CUPON' }
  | { type: 'SET_LOADING'; payload: boolean };

// Cupones mock disponibles
const CUPONES_DISPONIBLES: Record<string, Cupon> = {
  'PRIMERACOMPRA': {
    codigo: 'PRIMERACOMPRA',
    tipo: 'porcentaje',
    valor: 10,
    descripcion: '10% de descuento en tu primera compra',
    minimoCompra: 20000
  },
  'DEPORTES20': {
    codigo: 'DEPORTES20',
    tipo: 'porcentaje',
    valor: 20,
    descripcion: '20% de descuento en productos deportivos'
  },
  'ENVIOGRATIS': {
    codigo: 'ENVIOGRATIS',
    tipo: 'fijo',
    valor: 5000, // Valor típico de envío
    descripcion: 'Envío gratis en tu pedido'
  }
};

// Reducer del carrito
const carritoReducer = (state: EstadoCarrito, action: AccionCarrito): EstadoCarrito => {
  switch (action.type) {
    case 'CARGAR_CARRITO':
      return {
        ...state,
        items: action.payload,
        isLoading: false
      };

    case 'AGREGAR_ITEM': {
      const itemExistente = state.items.find(item => 
        item.productoId === action.payload.productoId && 
        item.varianteId === action.payload.varianteId
      );

      if (itemExistente) {
        // Si existe, incrementar cantidad
        const nuevaCantidad = itemExistente.cantidad + action.payload.cantidad;
        return {
          ...state,
          items: state.items.map(item =>
            item.productoId === action.payload.productoId && 
            item.varianteId === action.payload.varianteId
              ? { ...item, cantidad: nuevaCantidad }
              : item
          )
        };
      }

      // Si no existe, agregar nuevo item
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    }

    case 'ACTUALIZAR_CANTIDAD': {
      const { productoId, varianteId, cantidad } = action.payload;
      
      if (cantidad <= 0) {
        return {
          ...state,
          items: state.items.filter(item => 
            !(item.productoId === productoId && item.varianteId === varianteId)
          )
        };
      }

      return {
        ...state,
        items: state.items.map(item =>
          item.productoId === productoId && item.varianteId === varianteId
            ? { ...item, cantidad }
            : item
        )
      };
    }

    case 'ELIMINAR_ITEM':
      return {
        ...state,
        items: state.items.filter(item => 
          !(item.productoId === action.payload.productoId && 
            item.varianteId === action.payload.varianteId)
        )
      };

    case 'VACIAR_CARRITO':
      return {
        ...state,
        items: [],
        cuponAplicado: undefined
      };

    case 'APLICAR_CUPON':
      return {
        ...state,
        cuponAplicado: action.payload
      };

    case 'REMOVER_CUPON':
      return {
        ...state,
        cuponAplicado: undefined
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };

    default:
      return state;
  }
};

// Contexto del carrito
interface CarritoContextType {
  // Estado
  items: ItemCarrito[];
  cuponAplicado?: Cupon;
  isLoading: boolean;

  // Acciones
  agregarAlCarrito: (producto: Producto, variante?: Variante, cantidad?: number) => void;
  eliminarDelCarrito: (productoId: string | number, varianteId?: string) => void;
  actualizarCantidad: (productoId: string | number, varianteId: string | undefined, cantidad: number) => void;
  vaciarCarrito: () => void;
  aplicarCupon: (codigo: string) => boolean;
  removerCupon: () => void;

  // Calculadores
  obtenerTotal: () => number;
  obtenerSubtotal: () => number;
  obtenerDescuentoTotal: () => number;
  obtenerDescuentoCupon: () => number;
  obtenerCantidadItems: () => number;
  existeEnCarrito: (productoId: string | number, varianteId?: string) => boolean;
  obtenerItemCarrito: (productoId: string | number, varianteId?: string) => ItemCarrito | undefined;
}

const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

// Clave para localStorage
const CARRITO_STORAGE_KEY = 'stadium-deportes-carrito';
const CUPON_STORAGE_KEY = 'stadium-deportes-cupon';

// Provider del carrito
export const CarritoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(carritoReducer, {
    items: [],
    cuponAplicado: undefined,
    isLoading: true
  });

  const { addToast } = useToastStore();

  // Cargar carrito desde localStorage al inicializar
  useEffect(() => {
    try {
      const carritoGuardado = localStorage.getItem(CARRITO_STORAGE_KEY);
      const cuponGuardado = localStorage.getItem(CUPON_STORAGE_KEY);
      
      if (carritoGuardado) {
        const items: ItemCarrito[] = JSON.parse(carritoGuardado).map((item: any) => ({
          ...item,
          fechaAgregado: new Date(item.fechaAgregado)
        }));
        dispatch({ type: 'CARGAR_CARRITO', payload: items });
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }

      if (cuponGuardado) {
        const cupon: Cupon = JSON.parse(cuponGuardado);
        dispatch({ type: 'APLICAR_CUPON', payload: cupon });
      }
    } catch (error) {
      console.error('Error al cargar carrito desde localStorage:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    if (!state.isLoading) {
      try {
        localStorage.setItem(CARRITO_STORAGE_KEY, JSON.stringify(state.items));
      } catch (error) {
        console.error('Error al guardar carrito en localStorage:', error);
      }
    }
  }, [state.items, state.isLoading]);

  // Guardar cupón en localStorage cuando cambie
  useEffect(() => {
    try {
      if (state.cuponAplicado) {
        localStorage.setItem(CUPON_STORAGE_KEY, JSON.stringify(state.cuponAplicado));
      } else {
        localStorage.removeItem(CUPON_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Error al guardar cupón en localStorage:', error);
    }
  }, [state.cuponAplicado]);

  // Funciones del contexto
  const agregarAlCarrito = (producto: Producto, variante?: Variante, cantidad: number = 1) => {
    // Validaciones
    if (!producto.estaActivo) {
      addToast({ type: 'error', message: 'Este producto no está disponible' });
      return;
    }

    const stockDisponible = variante?.stock || producto.stock;
    if (stockDisponible <= 0) {
      addToast({ type: 'error', message: 'Producto sin stock' });
      return;
    }

    if (cantidad > stockDisponible) {
      addToast({ type: 'error', message: `Solo hay ${stockDisponible} unidades disponibles` });
      return;
    }

    // Crear item del carrito
    const precioUnitario = variante?.precio || producto.precio;
    const precioDeDescuento = variante?.precioDeDescuento || producto.precioDeDescuento;

    const nuevoItem: ItemCarrito = {
      productoId: producto.id,
      varianteId: variante?.id,
      cantidad,
      precioUnitario,
      precioDeDescuento,
      producto,
      variante,
      fechaAgregado: new Date()
    };

    dispatch({ type: 'AGREGAR_ITEM', payload: nuevoItem });
    
    const nombreCompleto = variante 
      ? `${producto.nombre} - ${variante.opciones.map(o => o.valor).join(', ')}`
      : producto.nombre;
    
    addToast({ type: 'success', message: `${nombreCompleto} agregado al carrito` });
  };

  const eliminarDelCarrito = (productoId: string | number, varianteId?: string) => {
    dispatch({ type: 'ELIMINAR_ITEM', payload: { productoId, varianteId } });
    addToast({ type: 'success', message: 'Producto eliminado del carrito' });
  };

  const actualizarCantidad = (productoId: string | number, varianteId: string | undefined, cantidad: number) => {
    // Validar stock antes de actualizar
    const item = state.items.find(item => 
      item.productoId === productoId && item.varianteId === varianteId
    );

    if (item && cantidad > 0) {
      const stockDisponible = item.variante?.stock || item.producto.stock;
      if (cantidad > stockDisponible) {
        addToast({ type: 'error', message: `Solo hay ${stockDisponible} unidades disponibles` });
        return;
      }
    }

    dispatch({ type: 'ACTUALIZAR_CANTIDAD', payload: { productoId, varianteId, cantidad } });
  };

  const vaciarCarrito = () => {
    dispatch({ type: 'VACIAR_CARRITO' });
    addToast({ type: 'success', message: 'Carrito vaciado' });
  };

  const aplicarCupon = (codigo: string): boolean => {
    const cupon = CUPONES_DISPONIBLES[codigo.toUpperCase()];
    
    if (!cupon) {
      addToast({ type: 'error', message: 'Código de descuento inválido' });
      return false;
    }

    const subtotal = obtenerSubtotal();
    if (cupon.minimoCompra && subtotal < cupon.minimoCompra) {
      addToast({ type: 'error', message: `Compra mínima requerida: $${cupon.minimoCompra.toLocaleString()}` });
      return false;
    }

    dispatch({ type: 'APLICAR_CUPON', payload: cupon });
    addToast({ type: 'success', message: `Cupón "${cupon.codigo}" aplicado: ${cupon.descripcion}` });
    return true;
  };

  const removerCupon = () => {
    dispatch({ type: 'REMOVER_CUPON' });
    addToast({ type: 'success', message: 'Cupón removido' });
  };

  // Calculadores
  const obtenerSubtotal = (): number => {
    return state.items.reduce((total, item) => {
      const precio = item.precioDeDescuento || item.precioUnitario;
      return total + (precio * item.cantidad);
    }, 0);
  };

  const obtenerDescuentoTotal = (): number => {
    return state.items.reduce((total, item) => {
      if (item.precioDeDescuento && item.precioUnitario > item.precioDeDescuento) {
        const descuentoPorItem = (item.precioUnitario - item.precioDeDescuento) * item.cantidad;
        return total + descuentoPorItem;
      }
      return total;
    }, 0);
  };

  const obtenerDescuentoCupon = (): number => {
    if (!state.cuponAplicado) return 0;

    const subtotal = obtenerSubtotal();
    const cupon = state.cuponAplicado;

    if (cupon.tipo === 'porcentaje') {
      return Math.round(subtotal * (cupon.valor / 100));
    } else {
      return Math.min(cupon.valor, subtotal);
    }
  };

  const obtenerTotal = (): number => {
    const subtotal = obtenerSubtotal();
    const descuentoCupon = obtenerDescuentoCupon();
    return Math.max(0, subtotal - descuentoCupon);
  };

  const obtenerCantidadItems = (): number => {
    return state.items.reduce((total, item) => total + item.cantidad, 0);
  };

  const existeEnCarrito = (productoId: string | number, varianteId?: string): boolean => {
    return state.items.some(item => 
      item.productoId === productoId && item.varianteId === varianteId
    );
  };

  const obtenerItemCarrito = (productoId: string | number, varianteId?: string): ItemCarrito | undefined => {
    return state.items.find(item => 
      item.productoId === productoId && item.varianteId === varianteId
    );
  };

  const contextValue: CarritoContextType = {
    // Estado
    items: state.items,
    cuponAplicado: state.cuponAplicado,
    isLoading: state.isLoading,

    // Acciones
    agregarAlCarrito,
    eliminarDelCarrito,
    actualizarCantidad,
    vaciarCarrito,
    aplicarCupon,
    removerCupon,

    // Calculadores
    obtenerTotal,
    obtenerSubtotal,
    obtenerDescuentoTotal,
    obtenerDescuentoCupon,
    obtenerCantidadItems,
    existeEnCarrito,
    obtenerItemCarrito
  };

  return (
    <CarritoContext.Provider value={contextValue}>
      {children}
    </CarritoContext.Provider>
  );
};

// Hook para usar el contexto del carrito
export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error('useCarrito debe usarse dentro de CarritoProvider');
  }
  return context;
};