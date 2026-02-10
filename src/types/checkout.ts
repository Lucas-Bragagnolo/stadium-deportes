// Interfaces para el sistema de checkout

export interface DatosContacto {
  email: string;
  telefono?: string;
  recibirOfertas: boolean;
  recibirWhatsApp: boolean;
  crearCuenta: boolean;
}

export interface DatosDireccionEntrega {
  nombre: string;
  apellido: string;
  calle: string;
  numero: string;
  piso?: string;
  departamento?: string;
  codigoPostal: string;
  provincia: string;
  ciudad: string;
  telefono: string;
}

// Estructura usada por el hook useCheckout (versión simplificada)
export interface DatosDireccionSimple {
  nombreCompleto: string;
  dni: string;
  provincia: string;
  ciudad: string;
  codigoPostal: string;
  direccion: string;
  piso: string;
  entreCalles: string;
  instrucciones: string;
  esRetiroSucursal: boolean;
  sucursalSeleccionada: string;
}

// Estructura usada por Checkout.tsx (versión con datosEntrega)
export interface DatosDireccion {
  datosEntrega: DatosDireccionEntrega;
  dni: string;
  mismaDireccionFacturacion: boolean;
  datosFacturacion?: DatosDireccionEntrega;
}

export interface OpcionEnvio {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  tiempoEntrega: string;
  icono?: React.ReactNode;
  disponible: boolean;
  tipo: 'retiro' | 'domicilio';
}

export interface DatosPago {
  tipo: 'tarjeta' | 'transferencia' | 'mercadopago' | 'efectivo';
  // Para tarjeta
  numeroTarjeta?: string;
  nombreTarjeta?: string;
  vencimiento?: string;
  cvv?: string;
  cuotas?: number;
  tipoTarjeta?: 'visa' | 'mastercard' | 'amex' | 'unknown';
}

export interface CheckoutFormData {
  contacto: DatosContacto;
  direccion: DatosDireccion;
  envio: string;
  pago: DatosPago;
}

export interface Step {
  id: number;
  titulo: string;
  descripcion?: string;
  icono?: React.ReactNode;
  completado: boolean;
  valido: boolean;
}

export interface ValidationErrors {
  [field: string]: string;
}

export interface StepValidationErrors {
  contacto: ValidationErrors;
  direccion: ValidationErrors;
  envio: ValidationErrors;
  pago: ValidationErrors;
}

export interface Sucursal {
  id: string;
  nombre: string;
  direccion: string;
  ciudad: string;
  horario: string;
  telefono?: string;
  coordenadas?: {
    lat: number;
    lng: number;
  };
}

export interface DatosBancarios {
  titular: string;
  banco: string;
  cbu: string;
  alias: string;
  cuit: string;
}

export interface PedidoConfirmado {
  numeroPedido: string;
  fecha: Date;
  total: number;
  metodoPago: string;
  direccionEnvio?: string;
  sucursalRetiro?: Sucursal;
  tiempoEstimado: string;
  email: string;
}

// Props para componentes de formulario
export interface FormularioContactoProps {
  datos: DatosContacto;
  onChange: (datos: DatosContacto) => void;
  errores: ValidationErrors;
  onValidate: () => boolean;
}

export interface FormularioDireccionProps {
  datos: DatosDireccion;
  onChange: (datos: DatosDireccion) => void;
  errores: ValidationErrors;
  onValidate: () => boolean;
}

export interface SelectorEnvioProps {
  opciones: OpcionEnvio[];
  seleccionado: string;
  onSelect: (id: string) => void;
  disabled?: boolean;
}

export interface SelectorPagoProps {
  metodoSeleccionado: string;
  onSelectMetodo: (metodo: string) => void;
  datosPago: DatosPago;
  onChangeDatosPago: (datos: DatosPago) => void;
  errores: ValidationErrors;
  onValidate: () => boolean;
}

export interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  variant?: 'horizontal' | 'vertical' | 'compact';
}

export interface ResumenCheckoutProps {
  envioSeleccionado?: OpcionEnvio;
  cuponAplicado?: {
    codigo: string;
    descuento: number;
  };
  onAplicarCupon?: (codigo: string) => boolean;
  onEditarCarrito: () => void;
  onProcederPago?: () => void;
  formularioCompleto?: boolean;
  datosContacto?: DatosContacto;
  datosDireccion?: DatosDireccion;
}

// Tipos para cuotas de tarjeta
export interface CuotaInfo {
  numero: number;
  recargo: number;
  valorCuota: number;
}