/**
 * Hook para MercadoPago
 * Stadium Deportes - Maneja la creación de preferencias y estado del pago
 */

import { useState, useCallback } from 'react';
import { useMutation } from '@tanstack/react-query';
import { mercadoPagoService } from '../services/mercadoPagoService';
import { useCarrito } from './useCarrito';
import type { MercadoPagoItem, MercadoPagoPagador, MercadoPagoEnvio, MercadoPagoPreferenciasCheckout } from '../types/mercadoPago';
import type { DatosContacto, DatosDireccion, OpcionEnvio } from '../types/checkout';

export const useMercadoPago = () => {
    const { items } = useCarrito();
    const [preferenceId, setPreferenceId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Mutation para crear preferencia
    const createPreferenceMutation = useMutation({
        mutationFn: mercadoPagoService.crearPreferencia,
        onSuccess: (data) => {
            const prefId = data.idPreferencia;
            console.log('[useMercadoPago] Preferencia creada:', prefId);
            setPreferenceId(prefId || null);
            setError(null);

            // Redirección automática según configuración - DESACTIVADA
            // const useSandbox = import.meta.env.VITE_MP_USE_SANDBOX === 'true';
            // const redirectUrl = useSandbox ? data.urlInicioSandbox : data.urlInicio;

            // if (redirectUrl) {
            //     console.log(`[useMercadoPago] Redirigiendo a ${useSandbox ? 'sandbox' : 'production'}:`, redirectUrl);
            //     window.location.href = redirectUrl;
            // }
        },
        onError: (err) => {
            console.error('[useMercadoPago] Error al crear preferencia:', err);
            setError(err instanceof Error ? err.message : 'Error al crear la preferencia de pago');
        },
    });

    /**
     * Crea una preferencia de pago con los items del carrito
     */
    const crearPreferencia = useCallback(
        async (datosContacto: DatosContacto, datosDireccion: DatosDireccion, opcionEnvio?: OpcionEnvio) => {
            if (items.length === 0) {
                setError('El carrito está vacío');
                return;
            }

            // Construir items individuales del carrito
            const mpItems: MercadoPagoItem[] = items.map((item) => {
                const precio = item.precioDeDescuento || item.precioUnitario;
                const imagenUrl = item.variante?.imagenes?.[0]?.url || item.producto.imagenes?.[0]?.url;
                
                // Construir título con variante si existe
                let titulo = item.producto.nombre;
                if (item.variante) {
                    const varianteInfo = item.variante.opciones
                        .map(op => `${op.nombre}: ${op.valor}`)
                        .join(', ');
                    titulo = `${titulo} (${varianteInfo})`;
                }

                return {
                    id: String(item.productoId),
                    titulo: titulo,
                    cantidad: item.cantidad,
                    precioUnitario: precio,
                    imagenUrl: imagenUrl,
                    descripcion: item.producto.descripcion || item.producto.nombre,
                    moneda: 'ARS'
                };
            });

            // Información del envío
            const infoEnvio: MercadoPagoEnvio | undefined = opcionEnvio ? {
                tipo: opcionEnvio.tipo,
                nombre: opcionEnvio.nombre,
                costo: opcionEnvio.precio
            } : undefined;

            // Preferencias del checkout
            const prefsCheckout: MercadoPagoPreferenciasCheckout = {
                recibirOfertas: datosContacto.recibirOfertas,
                recibirWhatsApp: datosContacto.recibirWhatsApp,
                crearCuenta: datosContacto.crearCuenta
            };

            // Construir datos del pagador
            const datosPagador: MercadoPagoPagador = {
                email: datosContacto.email,
                nombre: datosDireccion.datosEntrega.nombre || '',
                apellido: datosDireccion.datosEntrega.apellido || '',
                telefono: {
                    codigoArea: 11,
                    numero: datosDireccion.datosEntrega.telefono || ''
                },
                identificacion: {
                    tipo: "DNI",
                    numero: datosDireccion.dni || ''
                },
                direccion: {
                    calle: `${datosDireccion.datosEntrega.calle} ${datosDireccion.datosEntrega.numero}, ${datosDireccion.datosEntrega.ciudad}`,
                    numero: Number(datosDireccion.datosEntrega.numero) || undefined,
                    codigoPostal: datosDireccion.datosEntrega.codigoPostal
                }
            };

            // URLs de retorno
            const urlsRetorno = {
                exito: `${window.location.origin}/checkout/success`,
                fallo: `${window.location.origin}/checkout/failure`,
                pendiente: `${window.location.origin}/checkout/pending`
            };

            const useSandbox = import.meta.env.VITE_MP_USE_SANDBOX === 'true';

            await createPreferenceMutation.mutateAsync({
                modo: useSandbox ? 'sandbox' : 'production',
                items: mpItems,
                pagador: datosPagador,
                urlsRetorno: urlsRetorno,
                envio: infoEnvio,
                preferenciasCheckout: prefsCheckout,
                retornoAutomatico: 'approved'
            });
        },
        [items, createPreferenceMutation]
    );

    /**
     * Resetea el estado para una nueva compra
     */
    const resetPreference = useCallback(() => {
        setPreferenceId(null);
        setError(null);
    }, []);

    return {
        preferenceId,
        crearPreferencia,
        resetPreference,
        isLoading: createPreferenceMutation.isPending,
        isError: createPreferenceMutation.isError,
        error,
    };
};

export default useMercadoPago;
