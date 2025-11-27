import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCarrito } from '../context/CarritoContext';
import { FormularioContacto } from '../components/checkout/FormularioContacto';
import { FormularioDireccion } from '../components/checkout/FormularioDireccion';
import { SelectorEnvio } from '../components/checkout/SelectorEnvio';
import { ResumenCheckout } from '../components/checkout/ResumenCheckout';
import { ResumenColapsableMobile } from '../components/checkout/ResumenColapsableMobile';
import { CheckoutAccordion } from '../components/checkout/CheckoutAccordion';
import { ToastContainer } from '../components/ui/Toast';
import type { DatosContacto, DatosDireccion } from '../types/checkout';
import { validarFormularioContacto, validarFormularioDireccion } from '../utils/validations';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items } = useCarrito();
  
  const [datosContacto, setDatosContacto] = useState<DatosContacto>({
    email: '',
    recibirOfertas: true,
    recibirWhatsApp: true
  });

  const [datosDireccion, setDatosDireccion] = useState<DatosDireccion>({
    datosEntrega: {
      nombre: '',
      apellido: '',
      calle: '',
      numero: '',
      piso: '',
      departamento: '',
      codigoPostal: '',
      provincia: '',
      ciudad: '',
      telefono: ''
    },
    dni: '',
    mismaDireccionFacturacion: true,
    datosFacturacion: {
      nombre: '',
      apellido: '',
      calle: '',
      numero: '',
      piso: '',
      departamento: '',
      codigoPostal: '',
      provincia: '',
      ciudad: '',
      telefono: ''
    }
  });

  const [metodoEnvio, setMetodoEnvio] = useState('');
  const [errores, setErrores] = useState<{
    contacto: Record<string, string>;
    direccion: Record<string, string>;
  }>({
    contacto: {},
    direccion: {}
  });

  const [formularioContactoValido, setFormularioContactoValido] = useState(false);
  const [formularioDireccionValido, setFormularioDireccionValido] = useState(false);
  const [metodoEnvioValido, setMetodoEnvioValido] = useState(false);

  const [cuponAplicado, setCuponAplicado] = useState<{ codigo: string; descuento: number } | null>(null);

  // Estado para controlar el acordeón - qué paso está abierto
  const [pasoActivo, setPasoActivo] = useState<'contacto' | 'direccion' | 'envio'>('contacto');

  const handleChangeDireccion = (field: string, value: string | boolean) => {
    setDatosDireccion(prev => {
      if (field.startsWith('datosEntrega.')) {
        const subfield = field.replace('datosEntrega.', '');
        return {
          ...prev,
          datosEntrega: {
            ...prev.datosEntrega,
            [subfield]: value
          }
        };
      } else if (field.startsWith('datosFacturacion.')) {
        const subfield = field.replace('datosFacturacion.', '');
        const baseFacturacion = prev.datosFacturacion ?? {
          nombre: '',
          apellido: '',
          calle: '',
          numero: '',
          piso: '',
          departamento: '',
          codigoPostal: '',
          provincia: '',
          ciudad: '',
          telefono: ''
        };
        return {
          ...prev,
          datosFacturacion: {
            ...baseFacturacion,
            [subfield]: (typeof value === 'string' ? value : '')
          }
        };
      } else if (field === 'dni') {
        return { ...prev, dni: value as string };
      } else if (field === 'mismaDireccionFacturacion') {
        if (!value) {
          return {
            ...prev,
            mismaDireccionFacturacion: false,
            datosFacturacion: {
              nombre: '',
              apellido: '',
              calle: '',
              numero: '',
              piso: '',
              departamento: '',
              codigoPostal: '',
              provincia: '',
              ciudad: '',
              telefono: ''
            }
          };
        } else {
          return {
            ...prev,
            mismaDireccionFacturacion: true,
            datosFacturacion: {
              nombre: '',
              apellido: '',
              calle: '',
              numero: '',
              piso: '',
              departamento: '',
              codigoPostal: '',
              provincia: '',
              ciudad: '',
              telefono: ''
            }
          };
        }
      }
      return prev;
    });
  };

  useEffect(() => {
    const validacion = validarFormularioContacto(datosContacto);
    setFormularioContactoValido(validacion.valido);
    setErrores(prev => ({ ...prev, contacto: validacion.errores }));
  }, [datosContacto]);

  useEffect(() => {
    const validacion = validarFormularioDireccion(datosDireccion);
    setFormularioDireccionValido(validacion.valido);
    setErrores(prev => ({ ...prev, direccion: validacion.errores }));
  }, [datosDireccion]);

  useEffect(() => {
    setMetodoEnvioValido(!!metodoEnvio);
  }, [metodoEnvio]);

  const formularioCompleto = formularioContactoValido && formularioDireccionValido && metodoEnvioValido;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Carrito vacío</h2>
          <p className="text-gray-600 mb-6">Agregá productos para continuar con la compra.</p>
          <button
            onClick={() => navigate('/carrito')}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700"
          >
            Ir al carrito
          </button>
        </div>
      </div>
    );
  }

  const handleAplicarCupon = (codigo: string): boolean => {
    const cuponesValidos: Record<string, number> = {
      'DESCUENTO10': 10,
      'PRIMERACOMPRA': 15,
      'VERANO2024': 20
    };

    if (cuponesValidos[codigo]) {
      setCuponAplicado({
        codigo,
        descuento: cuponesValidos[codigo]
      });
      return true;
    }
    return false;
  };

  const handleProcederPago = () => {
    if (!formularioCompleto) {
      alert('Por favor, completá todos los campos requeridos antes de continuar.');
      return;
    }

    console.log('Procesando pedido...', {
      contacto: datosContacto,
      direccion: datosDireccion,
      envio: metodoEnvio,
      cupon: cuponAplicado,
      pago: 'mercadopago'
    });

    alert('La integración con MercadoPago estará disponible próximamente');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button
              onClick={() => navigate('/')}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <img 
                src="/stadium-deportes/assets/logo.jpg" 
                alt="Stadium Deportes" 
                className="h-10 lg:h-14 w-auto object-contain"
              />
            </button>
            <button
              onClick={() => navigate('/carrito')}
              className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ShoppingCart className="h-6 w-6 lg:h-7 lg:w-7" />
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="lg:hidden">
        <ResumenColapsableMobile
          envioSeleccionado={
            metodoEnvio === 'retiro' ? { precio: 0 } : metodoEnvio === 'domicilio' ? { precio: 2500 } : undefined
          }
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-7 space-y-4">
            {/* Paso 1: Datos de Contacto */}
            <CheckoutAccordion
              step={{
                id: 'contacto',
                numero: 1,
                titulo: 'Datos de Contacto',
                completado: formularioContactoValido && pasoActivo !== 'contacto',
                habilitado: true,
                resumen: formularioContactoValido ? datosContacto.email : undefined
              }}
              isOpen={pasoActivo === 'contacto'}
              onToggle={() => setPasoActivo('contacto')}
              onContinue={() => {
                if (formularioContactoValido) {
                  setPasoActivo('direccion');
                }
              }}
              continueDisabled={!formularioContactoValido}
              continueLabel="Continuar a Dirección"
            >
              <FormularioContacto
                datos={datosContacto}
                onChange={setDatosContacto}
                errores={errores.contacto || {}}
                onValidate={() => formularioContactoValido}
              />
            </CheckoutAccordion>

            {/* Paso 2: Dirección de Entrega */}
            <CheckoutAccordion
              step={{
                id: 'direccion',
                numero: 2,
                titulo: 'Dirección de Entrega',
                completado: formularioDireccionValido && pasoActivo !== 'direccion',
                habilitado: formularioContactoValido,
                resumen: formularioDireccionValido 
                  ? `${datosDireccion.datosEntrega.calle} ${datosDireccion.datosEntrega.numero}, ${datosDireccion.datosEntrega.ciudad}`
                  : undefined
              }}
              isOpen={pasoActivo === 'direccion'}
              onToggle={() => {
                if (formularioContactoValido) {
                  setPasoActivo('direccion');
                }
              }}
              onContinue={() => {
                if (formularioDireccionValido) {
                  setPasoActivo('envio');
                }
              }}
              continueDisabled={!formularioDireccionValido}
              continueLabel="Continuar a Envío"
            >
              <FormularioDireccion
                datos={datosDireccion}
                onChange={handleChangeDireccion}
                errores={errores.direccion || {}}
                onValidate={() => formularioDireccionValido}
              />
            </CheckoutAccordion>

            {/* Paso 3: Método de Envío */}
            <CheckoutAccordion
              step={{
                id: 'envio',
                numero: 3,
                titulo: 'Método de Envío',
                completado: metodoEnvioValido && pasoActivo !== 'envio',
                habilitado: formularioContactoValido && formularioDireccionValido,
                resumen: metodoEnvio === 'retiro' 
                  ? 'Retiro por el local - Gratis'
                  : metodoEnvio === 'domicilio'
                    ? 'Envío a domicilio - $2.500'
                    : undefined
              }}
              isOpen={pasoActivo === 'envio'}
              onToggle={() => {
                if (formularioContactoValido && formularioDireccionValido) {
                  setPasoActivo('envio');
                }
              }}
              showContinueButton={false}
            >
              <SelectorEnvio
                seleccionado={metodoEnvio}
                onSelect={setMetodoEnvio}
              />
            </CheckoutAccordion>
          </div>

          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-24">
              <ResumenCheckout
                envioSeleccionado={
                  metodoEnvio === 'retiro' ? {
                    id: 'retiro',
                    nombre: 'Retiro por el local',
                    descripcion: 'Gratis',
                    precio: 0,
                    tiempoEntrega: 'Inmediato',
                    disponible: true,
                    tipo: 'retiro' as const
                  } : metodoEnvio === 'domicilio' ? {
                    id: 'domicilio',
                    nombre: 'Envío a domicilio',
                    descripcion: 'Desde $2.500',
                    precio: 2500,
                    tiempoEntrega: '3-5 días hábiles',
                    disponible: true,
                    tipo: 'domicilio' as const
                  } : undefined
                }
                cuponAplicado={cuponAplicado || undefined}
                onAplicarCupon={handleAplicarCupon}
                onEditarCarrito={() => navigate('/carrito')}
                onProcederPago={handleProcederPago}
                formularioCompleto={formularioCompleto}
              />
            </div>
          </div>

          <div className="lg:hidden">
            <ResumenCheckout
              envioSeleccionado={
                metodoEnvio === 'retiro' ? {
                  id: 'retiro',
                  nombre: 'Retiro por el local',
                  descripcion: 'Gratis',
                  precio: 0,
                  tiempoEntrega: 'Inmediato',
                  disponible: true,
                  tipo: 'retiro' as const
                } : metodoEnvio === 'domicilio' ? {
                  id: 'domicilio',
                  nombre: 'Envío a domicilio',
                  descripcion: 'Desde 2.500',
                  precio: 2500,
                  tiempoEntrega: '3-5 días hábiles',
                  disponible: true,
                  tipo: 'domicilio' as const
                } : undefined
              }
              cuponAplicado={cuponAplicado || undefined}
              onAplicarCupon={handleAplicarCupon}
              onEditarCarrito={() => navigate('/carrito')}
              onProcederPago={handleProcederPago}
              formularioCompleto={formularioCompleto}
            />
          </div>
        </div>
      </div>
      
      {/* Sistema de notificaciones */}
      <ToastContainer />
    </div>
  );
};
