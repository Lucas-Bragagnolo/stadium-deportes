/**
 * Utilidades para formateo de precios, moneda y cálculos del carrito
 */

// Formatear precio en formato argentino
export const formatearPrecio = (precio: number): string => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(precio);
};

// Formatear número simple con separadores de miles
export const formatearNumero = (numero: number): string => {
  return new Intl.NumberFormat('es-AR').format(numero);
};

// Calcular porcentaje de descuento
export const calcularPorcentajeDescuento = (precioOriginal: number, precioDescuento: number): number => {
  if (precioOriginal <= precioDescuento) return 0;
  return Math.round(((precioOriginal - precioDescuento) / precioOriginal) * 100);
};

// Redondear precio a 2 decimales
export const redondearPrecio = (precio: number): number => {
  return Math.round(precio * 100) / 100;
};

// Formatear fecha para mostrar cuándo se agregó un producto
export const formatearFechaRelativa = (fecha: Date): string => {
  const ahora = new Date();
  const diferencia = ahora.getTime() - fecha.getTime();
  
  const minutos = Math.floor(diferencia / 60000);
  const horas = Math.floor(diferencia / 3600000);
  const dias = Math.floor(diferencia / 86400000);
  
  if (minutos < 1) return 'Recién agregado';
  if (minutos < 60) return `Hace ${minutos} min`;
  if (horas < 24) return `Hace ${horas}h`;
  if (dias < 7) return `Hace ${dias} días`;
  
  return fecha.toLocaleDateString('es-AR');
};

// Generar ID único para elementos
export const generarId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Validar código postal argentino (formato básico)
export const validarCodigoPostal = (codigo: string): boolean => {
  // Formato básico argentino: 1 letra + 4 números + 3 letras (ej: C1425ABC)
  // O 4 números (formato anterior)
  const formatoNuevo = /^[A-Z]\d{4}[A-Z]{3}$/i;
  const formatoAnterior = /^\d{4}$/;
  
  return formatoNuevo.test(codigo) || formatoAnterior.test(codigo);
};

// Calcular envío basado en código postal (simulado)
export const calcularEnvio = (codigoPostal: string, subtotal: number) => {
  if (!validarCodigoPostal(codigoPostal)) {
    return null;
  }

  // Simulación de costos de envío por zona
  const primeraLetra = codigoPostal.charAt(0).toUpperCase();
  const esCapital = ['C', 'B'].includes(primeraLetra);
  const esGBA = ['B'].includes(primeraLetra);
  
  const opciones = [
    {
      tipo: 'standard',
      nombre: 'Envío Standard',
      precio: esCapital ? 3000 : esGBA ? 4000 : 6000,
      tiempoEntrega: esCapital ? '3-5 días hábiles' : esGBA ? '5-7 días hábiles' : '7-10 días hábiles',
      descripcion: 'Envío por correo'
    },
    {
      tipo: 'express',
      nombre: 'Envío Express',
      precio: esCapital ? 5000 : esGBA ? 6500 : 9000,
      tiempoEntrega: esCapital ? '24-48 hs' : esGBA ? '2-3 días hábiles' : '3-5 días hábiles',
      descripcion: 'Envío prioritario'
    },
    {
      tipo: 'retiro',
      nombre: 'Retiro en sucursal',
      precio: 0,
      tiempoEntrega: 'Disponible en 2 hs',
      descripcion: 'Retirar en nuestras sucursales'
    }
  ];

  // Envío gratis para compras superiores a $100.000
  if (subtotal >= 100000) {
    opciones[0].precio = 0;
    opciones[0].descripcion = 'Envío gratis por compra superior a $100.000';
  }

  return opciones;
};

// Truncar texto con puntos suspensivos
export const truncarTexto = (texto: string, maxLength: number): string => {
  if (texto.length <= maxLength) return texto;
  return texto.substring(0, maxLength) + '...';
};

// Capitalizar primera letra de cada palabra
export const capitalizar = (texto: string): string => {
  return texto.replace(/\w\S*/g, (txt) => 
    txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
};

// Obtener nombre de variante formateado
export const formatearVariante = (opciones: Array<{ nombre: string; valor: string }>): string => {
  return opciones.map(opcion => `${opcion.nombre}: ${opcion.valor}`).join(', ');
};

// Validar cantidad mínima y máxima
export const validarCantidad = (cantidad: number, min: number = 1, max: number = 99): boolean => {
  return cantidad >= min && cantidad <= max && Number.isInteger(cantidad);
};

// Debounce para funciones (útil para actualización de cantidades)
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Obtener imagen principal del producto o variante
export const obtenerImagenPrincipal = (producto: any, variante?: any): string => {
  // Priorizar imagen de variante si existe
  if (variante?.imagenes && variante.imagenes.length > 0) {
    return variante.imagenes[0].url;
  }
  
  // Usar imagen principal del producto
  if (producto.imagenes && producto.imagenes.length > 0) {
    return producto.imagenes[0].url;
  }
  
  // Imagen por defecto
  return '/stadium-deportes/assets/placeholder-product.jpg';
};

// Generar SKU completo (producto + variante)
export const generarSKUCompleto = (producto: any, variante?: any): string => {
  if (variante) {
    return `${producto.sku}-${variante.sku}`;
  }
  return producto.sku;
};

// Obtener stock disponible considerando variantes
export const obtenerStockDisponible = (producto: any, variante?: any): number => {
  if (variante) {
    return variante.stock;
  }
  
  // Si tiene variantes, sumar stock de todas
  if (producto.variantes && producto.variantes.length > 0) {
    return producto.variantes.reduce((total: number, v: any) => total + v.stock, 0);
  }
  
  return producto.stock;
};

// Verificar si es últimas unidades
export const esUltimasUnidades = (stock: number, limite: number = 5): boolean => {
  return stock > 0 && stock <= limite;
};

// Calcular tiempo de reserva del carrito (30 minutos por defecto)
export const calcularTiempoReserva = (fechaAgregado: Date, minutosReserva: number = 30): {
  expira: Date;
  minutosRestantes: number;
  yaExpiro: boolean;
} => {
  const expira = new Date(fechaAgregado.getTime() + (minutosReserva * 60 * 1000));
  const ahora = new Date();
  const minutosRestantes = Math.max(0, Math.floor((expira.getTime() - ahora.getTime()) / 60000));
  
  return {
    expira,
    minutosRestantes,
    yaExpiro: minutosRestantes <= 0
  };
};

// Formatear tiempo restante de reserva
export const formatearTiempoRestante = (minutos: number): string => {
  if (minutos <= 0) return 'Expirado';
  if (minutos < 60) return `${minutos} min`;
  
  const horas = Math.floor(minutos / 60);
  const minutosRestantes = minutos % 60;
  
  if (minutosRestantes === 0) return `${horas}h`;
  return `${horas}h ${minutosRestantes}min`;
};

// Obtener productos relacionados basados en categorías
export const obtenerProductosRelacionados = (
  producto: any, 
  todosLosProductos: any[], 
  limite: number = 4
): any[] => {
  if (!producto.categorias || producto.categorias.length === 0) {
    return todosLosProductos
      .filter(p => p.id !== producto.id && p.estaActivo)
      .slice(0, limite);
  }

  const categoriasIds = producto.categorias.map((c: any) => c.id);
  
  return todosLosProductos
    .filter(p => {
      if (p.id === producto.id || !p.estaActivo) return false;
      return p.categorias.some((c: any) => categoriasIds.includes(c.id));
    })
    .sort((a, b) => {
      // Priorizar productos destacados
      if (a.destacado && !b.destacado) return -1;
      if (!a.destacado && b.destacado) return 1;
      return 0;
    })
    .slice(0, limite);
};