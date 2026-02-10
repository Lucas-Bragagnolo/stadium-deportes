/**
 * Tipos para MercadoPago SDK Integration
 * Stadium Deportes
 */

// Item para crear preferencia
export interface MercadoPagoItem {
    id?: string;
    titulo: string;
    cantidad: number;
    precioUnitario: number;
    imagenUrl?: string;
    descripcion?: string;
    moneda?: string;
}

// Sub-tipos para Pagador
export interface MercadoPagoTelefono {
    codigoArea: number;
    numero: string;
}

export interface MercadoPagoIdentificacion {
    tipo: string;
    numero: string;
}

export interface MercadoPagoDireccion {
    calle: string;
    numero?: number;
    codigoPostal?: string;
}

// Datos del pagador
export interface MercadoPagoPagador {
    email: string;
    nombre: string;
    apellido: string;
    telefono: MercadoPagoTelefono;
    identificacion: MercadoPagoIdentificacion;
    direccion: MercadoPagoDireccion;
}

// URLs de retorno
export interface MercadoPagoUrlsRetorno {
    exito: string;
    fallo: string;
    pendiente: string;
}

// Información adicional del checkout
export interface MercadoPagoEnvio {
    tipo: 'retiro' | 'domicilio';
    nombre: string;
    costo: number;
}

export interface MercadoPagoPreferenciasCheckout {
    recibirOfertas: boolean;
    recibirWhatsApp: boolean;
    crearCuenta: boolean;
}

// Request para crear preferencia
export interface MercadoPagoSolicitudPreferencia {
    modo: 'sandbox' | 'production';
    items: MercadoPagoItem[];
    pagador: MercadoPagoPagador;
    urlsRetorno: MercadoPagoUrlsRetorno;
    envio?: MercadoPagoEnvio;
    preferenciasCheckout?: MercadoPagoPreferenciasCheckout;
    referenciaExterna?: string;
    retornoAutomatico?: 'approved' | 'all';
}

// Response del backend al crear preferencia
export interface MercadoPagoRespuestaPreferencia {
    exito: boolean;
    modo: 'sandbox' | 'production';
    urlInicio: string;
    urlInicioSandbox: string;
    idPreferencia: string;
}

// Estado del pago (para callbacks)
export type MercadoPagoEstadoPago = 'approved' | 'pending' | 'rejected' | 'in_process';

// Datos que MercadoPago retorna en las URLs de callback
export interface MercadoPagoParamsCallback {
    idColeccion?: string;
    estadoColeccion?: MercadoPagoEstadoPago;
    idPago?: string;
    estado?: MercadoPagoEstadoPago;
    referenciaExterna?: string;
    tipoPago?: string;
    idOrdenMerchant?: string;
    idPreferencia?: string;
    idSitio?: string;
    modoProcesamiento?: string;
    idCuentaMerchant?: string;
}
