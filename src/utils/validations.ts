/**
 * Utilidades de validación para el sistema de checkout
 * Incluye validaciones para datos argentinos y internacionales
 */

// Constantes para validaciones
export const PROVINCIAS_ARGENTINA = [
  'Buenos Aires', 'CABA', 'Catamarca', 'Chaco', 'Chubut',
  'Córdoba', 'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy',
  'La Pampa', 'La Rioja', 'Mendoza', 'Misiones', 'Neuquén',
  'Río Negro', 'Salta', 'San Juan', 'San Luis', 'Santa Cruz',
  'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 'Tucumán'
];

export const SUCURSALES_MOCK = [
  { 
    id: '1', 
    nombre: 'Sucursal Palermo', 
    direccion: 'Av. Santa Fe 3000', 
    ciudad: 'CABA', 
    horario: 'Lun-Sab 10-20hs',
    telefono: '011-1234-5678'
  },
  { 
    id: '2', 
    nombre: 'Sucursal Belgrano', 
    direccion: 'Cabildo 2500', 
    ciudad: 'CABA', 
    horario: 'Lun-Sab 10-20hs',
    telefono: '011-2345-6789'
  },
  { 
    id: '3', 
    nombre: 'Sucursal Microcentro', 
    direccion: 'Florida 500', 
    ciudad: 'CABA', 
    horario: 'Lun-Vie 9-19hs',
    telefono: '011-3456-7890'
  },
  {
    id: '4',
    nombre: 'Sucursal San Isidro',
    direccion: 'Av. Libertador 1000',
    ciudad: 'San Isidro',
    horario: 'Lun-Sab 10-19hs',
    telefono: '011-4567-8901'
  }
];

export const DATOS_BANCARIOS_MOCK = {
  titular: 'Stadium Deportes S.A.',
  banco: 'Banco Galicia',
  cbu: '0070999930000012345678',
  alias: 'stadium.deportes.pago',
  cuit: '30-12345678-9'
};

/**
 * Validar formato de email
 */
export const validarEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validar teléfono argentino
 * Acepta formatos: +54 11 1234-5678, 011-1234-5678, 11-1234-5678, 1112345678
 */
export const validarTelefono = (telefono: string): boolean => {
  const telefonoLimpio = telefono.replace(/[\s\-\(\)]/g, '');
  
  // Remover +54 si está presente
  const sinCodigo = telefonoLimpio.replace(/^\+?54/, '');
  
  // Debe tener entre 10 y 11 dígitos (área + número)
  if (sinCodigo.length < 10 || sinCodigo.length > 11) return false;
  
  // Solo debe contener números
  return /^\d+$/.test(sinCodigo);
};

/**
 * Formatear teléfono argentino para mostrar
 */
export const formatearTelefono = (telefono: string): string => {
  const limpio = telefono.replace(/[\s\-\(\)]/g, '').replace(/^\+?54/, '');
  
  if (limpio.length === 10) {
    // 11 1234 5678
    return `${limpio.slice(0, 2)} ${limpio.slice(2, 6)}-${limpio.slice(6)}`;
  } else if (limpio.length === 11) {
    // 011 1234 5678
    return `${limpio.slice(0, 3)} ${limpio.slice(3, 7)}-${limpio.slice(7)}`;
  }
  
  return telefono;
};

/**
 * Validar DNI argentino
 * Acepta 7-8 dígitos sin puntos ni espacios
 */
export const validarDNI = (dni: string): boolean => {
  const dniLimpio = dni.replace(/[\.\s]/g, '');
  return /^\d{7,8}$/.test(dniLimpio);
};

/**
 * Formatear DNI con puntos
 */
export const formatearDNI = (dni: string): string => {
  const limpio = dni.replace(/[\.\s]/g, '');
  if (limpio.length <= 3) return limpio;
  if (limpio.length <= 6) return `${limpio.slice(0, -3)}.${limpio.slice(-3)}`;
  return `${limpio.slice(0, -6)}.${limpio.slice(-6, -3)}.${limpio.slice(-3)}`;
};

/**
 * Validar código postal argentino (4 dígitos)
 */
export const validarCodigoPostal = (cp: string): boolean => {
  return /^\d{4}$/.test(cp.trim());
};

/**
 * Algoritmo de Luhn para validar números de tarjeta
 */
export const validarNumeroTarjeta = (numero: string): boolean => {
  const numeroLimpio = numero.replace(/\s/g, '');
  
  if (!/^\d+$/.test(numeroLimpio) || numeroLimpio.length < 13 || numeroLimpio.length > 19) {
    return false;
  }
  
  let suma = 0;
  let alternar = false;
  
  // Algoritmo de Luhn
  for (let i = numeroLimpio.length - 1; i >= 0; i--) {
    let digito = parseInt(numeroLimpio.charAt(i), 10);
    
    if (alternar) {
      digito *= 2;
      if (digito > 9) {
        digito = (digito % 10) + 1;
      }
    }
    
    suma += digito;
    alternar = !alternar;
  }
  
  return suma % 10 === 0;
};

/**
 * Detectar tipo de tarjeta basado en el número
 */
export const detectarTipoTarjeta = (numero: string): 'visa' | 'mastercard' | 'amex' | 'unknown' => {
  const numeroLimpio = numero.replace(/\s/g, '');
  
  // Visa: empieza con 4
  if (/^4/.test(numeroLimpio)) return 'visa';
  
  // Mastercard: 51-55, 2221-2720
  if (/^5[1-5]/.test(numeroLimpio) || /^2(22[1-9]|2[3-9]\d|[3-6]\d{2}|7[01]\d|720)/.test(numeroLimpio)) {
    return 'mastercard';
  }
  
  // American Express: 34, 37
  if (/^3[47]/.test(numeroLimpio)) return 'amex';
  
  return 'unknown';
};

/**
 * Formatear número de tarjeta con espacios
 */
export const formatearNumeroTarjeta = (numero: string): string => {
  const numeroLimpio = numero.replace(/\s/g, '');
  const tipo = detectarTipoTarjeta(numeroLimpio);
  
  if (tipo === 'amex') {
    // American Express: XXXX XXXXXX XXXXX
    return numeroLimpio.replace(/(\d{4})(\d{6})(\d{5})/, '$1 $2 $3');
  } else {
    // Visa/Mastercard: XXXX XXXX XXXX XXXX
    return numeroLimpio.replace(/(\d{4})(?=\d)/g, '$1 ');
  }
};

/**
 * Validar CVV según el tipo de tarjeta
 */
export const validarCVV = (cvv: string, tipoTarjeta: string): boolean => {
  if (tipoTarjeta === 'amex') {
    return /^\d{4}$/.test(cvv);
  } else {
    return /^\d{3}$/.test(cvv);
  }
};

/**
 * Validar fecha de vencimiento (MM/YY)
 */
export const validarVencimiento = (fecha: string): boolean => {
  if (!/^\d{2}\/\d{2}$/.test(fecha)) return false;
  
  const [mes, año] = fecha.split('/');
  const mesNum = parseInt(mes, 10);
  const añoNum = parseInt(año, 10) + 2000; // Convertir YY a YYYY
  
  // Validar mes
  if (mesNum < 1 || mesNum > 12) return false;
  
  // Validar que no esté vencida
  const hoy = new Date();
  const fechaVencimiento = new Date(añoNum, mesNum - 1); // mes - 1 porque Date usa índice 0
  
  return fechaVencimiento >= hoy;
};

/**
 * Formatear fecha de vencimiento automáticamente
 */
export const formatearVencimiento = (input: string): string => {
  const numero = input.replace(/\D/g, '');
  if (numero.length >= 2) {
    return `${numero.slice(0, 2)}/${numero.slice(2, 4)}`;
  }
  return numero;
};

/**
 * Validar nombre completo
 */
export const validarNombreCompleto = (nombre: string): boolean => {
  const nombreTrimmed = nombre.trim();
  // Al menos 6 caracteres, al menos 2 palabras
  return nombreTrimmed.length >= 6 && nombreTrimmed.split(' ').length >= 2;
};

/**
 * Validar dirección
 */
export const validarDireccion = (direccion: string): boolean => {
  return direccion.trim().length >= 10;
};

/**
 * Validar campo requerido
 */
export const validarRequerido = (valor: string): boolean => {
  return valor.trim().length > 0;
};

/**
 * Generar mensajes de error específicos
 */
export const obtenerMensajeError = (campo: string, valor: string): string => {
  switch (campo) {
    case 'email':
      if (!valor) return 'El email es requerido';
      if (!validarEmail(valor)) return 'Ingresa un email válido';
      break;
    
    case 'telefono':
      if (!valor) return 'El teléfono es requerido';
      if (!validarTelefono(valor)) return 'Ingresa un teléfono argentino válido';
      break;
    
    case 'nombreCompleto':
      if (!valor) return 'El nombre completo es requerido';
      if (!validarNombreCompleto(valor)) return 'Ingresa nombre y apellido (mín. 6 caracteres)';
      break;
    
    case 'dni':
      if (!valor) return 'El DNI es requerido';
      if (!validarDNI(valor)) return 'Ingresa un DNI válido (7-8 dígitos)';
      break;
    
    case 'direccion':
      if (!valor) return 'La dirección es requerida';
      if (!validarDireccion(valor)) return 'Ingresa una dirección completa (mín. 10 caracteres)';
      break;
    
    case 'codigoPostal':
      if (!valor) return 'El código postal es requerido';
      if (!validarCodigoPostal(valor)) return 'Ingresa un código postal válido (4 dígitos)';
      break;
    
    case 'numeroTarjeta':
      if (!valor) return 'El número de tarjeta es requerido';
      if (!validarNumeroTarjeta(valor)) return 'Número de tarjeta inválido';
      break;
    
    case 'nombreTarjeta':
      if (!valor) return 'El nombre en la tarjeta es requerido';
      if (valor.length < 3) return 'Ingresa el nombre completo';
      break;
    
    case 'vencimiento':
      if (!valor) return 'La fecha de vencimiento es requerida';
      if (!validarVencimiento(valor)) return 'Fecha inválida o vencida (MM/YY)';
      break;
    
    case 'cvv':
      if (!valor) return 'El CVV es requerido';
      if (!/^\d{3,4}$/.test(valor)) return 'CVV inválido (3-4 dígitos)';
      break;
    
    default:
      if (!valor) return 'Este campo es requerido';
  }
  
  return '';
};

/**
 * Calcular información de cuotas (mock)
 */
export const calcularCuotas = (monto: number, numeroCuotas: number) => {
  const recargos = {
    1: 0,
    3: 0.05,
    6: 0.12,
    9: 0.18,
    12: 0.25
  };
  
  const recargo = recargos[numeroCuotas as keyof typeof recargos] || 0.30;
  const montoConRecargo = monto * (1 + recargo);
  const valorCuota = montoConRecargo / numeroCuotas;
  
  return {
    numero: numeroCuotas,
    recargo: recargo * 100,
    valorCuota: Math.round(valorCuota),
    montoTotal: Math.round(montoConRecargo)
  };
};

/**
 * Generar número de pedido aleatorio
 */
export const generarNumeroPedido = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `STD${timestamp}${random}`;
};

/**
 * Validar formulario completo de contacto (simplificado)
 */
export const validarFormularioContacto = (datos: { email: string; recibirOfertas?: boolean; recibirWhatsApp?: boolean }) => {
  const errores: Record<string, string> = {};
  
  if (!validarEmail(datos.email)) {
    errores.email = obtenerMensajeError('email', datos.email);
  }
  
  return {
    valido: Object.keys(errores).length === 0,
    errores
  };
};

/**
 * Validar datos de dirección (reutilizable para entrega y facturación)
 */
export const validarDatosDireccion = (datos: any, prefijo: string = '') => {
  const errores: Record<string, string> = {};
  const prefix = prefijo ? `${prefijo}.` : '';
  
  if (!validarRequerido(datos.nombre)) {
    errores[`${prefix}nombre`] = 'El nombre es requerido';
  }
  
  if (!validarRequerido(datos.apellido)) {
    errores[`${prefix}apellido`] = 'El apellido es requerido';
  }
  
  if (!validarRequerido(datos.calle)) {
    errores[`${prefix}calle`] = 'La calle es requerida';
  }
  
  if (!validarRequerido(datos.numero)) {
    errores[`${prefix}numero`] = 'El número es requerido';
  }
  
  if (!validarCodigoPostal(datos.codigoPostal)) {
    errores[`${prefix}codigoPostal`] = obtenerMensajeError('codigoPostal', datos.codigoPostal);
  }
  
  if (!validarRequerido(datos.provincia)) {
    errores[`${prefix}provincia`] = 'Selecciona una provincia';
  }
  
  if (!validarRequerido(datos.ciudad)) {
    errores[`${prefix}ciudad`] = 'Selecciona una ciudad';
  }
  
  if (!validarTelefono(datos.telefono)) {
    errores[`${prefix}telefono`] = obtenerMensajeError('telefono', datos.telefono);
  }
  
  return errores;
};

/**
 * Validar formulario completo de dirección (nueva estructura)
 */
export const validarFormularioDireccion = (datos: any) => {
  const errores: Record<string, string> = {};
  
  // Validar DNI
  if (!validarDNI(datos.dni)) {
    errores.dni = obtenerMensajeError('dni', datos.dni);
  }
  
  // Validar datos de entrega
  const erroresEntrega = validarDatosDireccion(datos.datosEntrega, 'datosEntrega');
  Object.assign(errores, erroresEntrega);
  
  // Validar datos de facturación si son diferentes
  if (!datos.mismaDireccionFacturacion && datos.datosFacturacion) {
    const erroresFacturacion = validarDatosDireccion(datos.datosFacturacion, 'datosFacturacion');
    Object.assign(errores, erroresFacturacion);
  }
  
  return {
    valido: Object.keys(errores).length === 0,
    errores
  };
};

/**
 * Validar formulario de pago con tarjeta
 */
export const validarFormularioPago = (datos: any) => {
  const errores: Record<string, string> = {};
  
  if (datos.tipo === 'tarjeta') {
    if (!validarNumeroTarjeta(datos.numeroTarjeta)) {
      errores.numeroTarjeta = obtenerMensajeError('numeroTarjeta', datos.numeroTarjeta);
    }
    
    if (!validarRequerido(datos.nombreTarjeta)) {
      errores.nombreTarjeta = obtenerMensajeError('nombreTarjeta', datos.nombreTarjeta);
    }
    
    if (!validarVencimiento(datos.vencimiento)) {
      errores.vencimiento = obtenerMensajeError('vencimiento', datos.vencimiento);
    }
    
    const tipoTarjeta = detectarTipoTarjeta(datos.numeroTarjeta || '');
    if (!validarCVV(datos.cvv, tipoTarjeta)) {
      errores.cvv = obtenerMensajeError('cvv', datos.cvv);
    }
    
    if (!datos.cuotas || datos.cuotas < 1) {
      errores.cuotas = 'Selecciona la cantidad de cuotas';
    }
  }
  
  return {
    valido: Object.keys(errores).length === 0,
    errores
  };
};