/**
 * Servicio de MercadoPago
 * Stadium Deportes - Integración con Checkout Pro
 */

import { apiClient } from './apiClient';
import type {
    MercadoPagoSolicitudPreferencia,
    MercadoPagoRespuestaPreferencia,
} from '../types/mercadoPago';

// Endpoints del backend para MercadoPago
const MP_ENDPOINTS = {
    crearPreferencia: '/mercadopago/index.php',
};

export const mercadoPagoService = {
    /**
     * Crea una preferencia de pago en MercadoPago
     * El backend usa el Access Token para crear la preferencia
     * y retorna el idPreferencia para usar con el SDK
     */
    async crearPreferencia(
        data: MercadoPagoSolicitudPreferencia
    ): Promise<MercadoPagoRespuestaPreferencia> {
        console.log('[MercadoPago] Creando preferencia con datos:', data);

        const response = await apiClient.post<MercadoPagoRespuestaPreferencia>(
            MP_ENDPOINTS.crearPreferencia,
            data
        );

        console.log('[MercadoPago] Preferencia creada:', response);
        return response;
    },
};

export default mercadoPagoService;
