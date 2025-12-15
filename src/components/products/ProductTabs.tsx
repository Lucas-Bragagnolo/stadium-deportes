import { useState } from 'react';
import { Package, Info, Ruler, RotateCcw } from 'lucide-react';
import type { Producto } from '../../types/producto';

interface ProductTabsProps {
  product: Producto;
  className?: string;
}

type TabId = 'description' | 'specifications' | 'dimensions' | 'returns';

interface Tab {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}

export const ProductTabs = ({ product, className = '' }: ProductTabsProps) => {
  const [activeTab, setActiveTab] = useState<TabId>('description');

  const tabs: Tab[] = [
    {
      id: 'description',
      label: 'Descripción',
      icon: <Info size={16} />
    },
    {
      id: 'specifications',
      label: 'Especificaciones',
      icon: <Package size={16} />
    },
    {
      id: 'dimensions',
      label: 'Dimensiones',
      icon: <Ruler size={16} />
    },
    {
      id: 'returns',
      label: 'Devoluciones',
      icon: <RotateCcw size={16} />
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'description':
        return (
          <div className="prose prose-sm max-w-none">
            <div className="space-y-3">
              <div>
                <h3 className="text-base font-semibold text-secondary-900 mb-2">
                  Descripción del producto
                </h3>
                <p className="text-secondary-700 leading-relaxed text-sm">
                  {product.descripcion || 'No hay descripción disponible para este producto.'}
                </p>
              </div>

              {product.deporte && (
                <div>
                  <h4 className="font-medium text-secondary-800 mb-1 text-sm">Deporte:</h4>
                  <p className="text-secondary-600 text-sm">{product.deporte}</p>
                </div>
              )}

              {product.marca && (
                <div>
                  <h4 className="font-medium text-secondary-800 mb-1 text-sm">Marca:</h4>
                  <p className="text-secondary-600 text-sm">{product.marca.nombre}</p>
                </div>
              )}

              {product.colecciones && product.colecciones.length > 0 && (
                <div>
                  <h4 className="font-medium text-secondary-800 mb-2 text-sm">Colecciones:</h4>
                  <div className="space-y-1.5">
                    {product.colecciones.map((coleccion) => (
                      <div key={coleccion.id} className="border-l-4 border-primary-500 pl-3">
                        <h5 className="font-medium text-secondary-800 text-sm">{coleccion.nombre}</h5>
                        {coleccion.descripcion && (
                          <p className="text-xs text-secondary-600">{coleccion.descripcion}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'specifications':
        return (
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-secondary-900">
              Especificaciones técnicas
            </h3>
            
            {product.atributos && product.atributos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.atributos.map((atributo, index) => (
                  <div 
                    key={index} 
                    className="bg-secondary-50 p-3 rounded-lg border border-secondary-200"
                  >
                    <dt className="font-medium text-secondary-800 mb-1 text-sm">
                      {atributo.nombre}
                    </dt>
                    <dd className="text-secondary-700 text-sm">
                      {atributo.valor}
                    </dd>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-secondary-600 text-sm">
                No hay especificaciones técnicas disponibles para este producto.
              </p>
            )}

            {/* Información adicional del producto */}
            <div className="mt-5 space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                  <dt className="font-medium text-blue-800 mb-1 text-sm">SKU</dt>
                  <dd className="text-blue-700 text-sm">{product.sku}</dd>
                </div>

                <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                  <dt className="font-medium text-green-800 mb-1 text-sm">Estado</dt>
                  <dd className="text-green-700 text-sm">
                    {product.estaActivo ? 'Producto activo' : 'Producto inactivo'}
                  </dd>
                </div>
              </div>
            </div>
          </div>
        );

      case 'dimensions':
        // Verificar si hay dimensiones disponibles
        if (!product.dimensiones) {
          return (
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-secondary-900">
                Dimensiones y peso
              </h3>
              <p className="text-secondary-600 text-sm">
                No hay información de dimensiones disponible para este producto.
              </p>
            </div>
          );
        }

        return (
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-secondary-900">
              Dimensiones y peso
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Dimensiones */}
              <div className="space-y-3">
                <h4 className="font-medium text-secondary-800 text-sm">Dimensiones</h4>
                <div className="space-y-2">
                  {product.dimensiones.alto != null && (
                    <div className="flex justify-between items-center p-2.5 bg-secondary-50 rounded-lg">
                      <span className="text-secondary-700 text-sm">Alto:</span>
                      <span className="font-medium text-secondary-900 text-sm">
                        {product.dimensiones.alto} cm
                      </span>
                    </div>
                  )}
                  {product.dimensiones.ancho != null && (
                    <div className="flex justify-between items-center p-2.5 bg-secondary-50 rounded-lg">
                      <span className="text-secondary-700 text-sm">Ancho:</span>
                      <span className="font-medium text-secondary-900 text-sm">
                        {product.dimensiones.ancho} cm
                      </span>
                    </div>
                  )}
                  {product.dimensiones.profundidad != null && (
                    <div className="flex justify-between items-center p-2.5 bg-secondary-50 rounded-lg">
                      <span className="text-secondary-700 text-sm">Profundidad:</span>
                      <span className="font-medium text-secondary-900 text-sm">
                        {product.dimensiones.profundidad} cm
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Peso y volumen */}
              <div className="space-y-3">
                <h4 className="font-medium text-secondary-800 text-sm">Peso y volumen</h4>
                <div className="space-y-2">
                  {product.dimensiones.peso != null && (
                    <div className="flex justify-between items-center p-2.5 bg-secondary-50 rounded-lg">
                      <span className="text-secondary-700 text-sm">Peso:</span>
                      <span className="font-medium text-secondary-900 text-sm">
                        {product.dimensiones.peso} kg
                      </span>
                    </div>
                  )}
                  {product.dimensiones.alto != null && product.dimensiones.ancho != null && product.dimensiones.profundidad != null && (
                    <div className="flex justify-between items-center p-2.5 bg-secondary-50 rounded-lg">
                      <span className="text-secondary-700 text-sm">Volumen:</span>
                      <span className="font-medium text-secondary-900 text-sm">
                        {(
                          (product.dimensiones.alto * 
                           product.dimensiones.ancho * 
                           product.dimensiones.profundidad) / 1000
                        ).toFixed(2)} L
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Información de empaque */}
            <div className="mt-5 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-1.5 text-sm">Información de envío</h4>
              <p className="text-xs text-blue-700">
                Las dimensiones mostradas corresponden al producto sin empaque. 
                El empaque puede agregar dimensiones adicionales para el envío.
              </p>
            </div>
          </div>
        );

      case 'returns':
        return (
          <div className="space-y-5">
            <h3 className="text-base font-semibold text-secondary-900">
              Política de devoluciones y cambios
            </h3>
            
            <div className="space-y-3">
              {/* Términos de devolución */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <h4 className="font-medium text-green-800 mb-1.5 flex items-center text-sm">
                  <RotateCcw size={16} className="mr-2" />
                  30 días para cambios y devoluciones
                </h4>
                <p className="text-xs text-green-700">
                  Tienes 30 días corridos desde la recepción del producto para solicitar 
                  un cambio o devolución sin costo adicional.
                </p>
              </div>

              {/* Condiciones */}
              <div>
                <h4 className="font-medium text-secondary-800 mb-2.5 text-sm">Condiciones:</h4>
                <ul className="space-y-1.5 text-xs text-secondary-700">
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
                    El producto debe estar en su estado original, sin uso y con todas sus etiquetas.
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
                    Debe incluir todos los accesorios y documentación original.
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
                    El empaque original debe estar en buenas condiciones.
                  </li>
                  <li className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
                    Los productos personalizados no admiten cambios ni devoluciones.
                  </li>
                </ul>
              </div>

              {/* Proceso de devolución */}
              <div>
                <h4 className="font-medium text-secondary-800 mb-2.5 text-sm">¿Cómo devolver un producto?</h4>
                <ol className="space-y-2 text-xs text-secondary-700">
                  <li className="flex">
                    <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-2.5 mt-0.5 flex-shrink-0">1</span>
                    <span>Contacta a nuestro servicio al cliente a través del chat o email.</span>
                  </li>
                  <li className="flex">
                    <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-2.5 mt-0.5 flex-shrink-0">2</span>
                    <span>Recibirás una etiqueta de envío gratuita en tu email.</span>
                  </li>
                  <li className="flex">
                    <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-2.5 mt-0.5 flex-shrink-0">3</span>
                    <span>Empaca el producto en su caja original y pega la etiqueta.</span>
                  </li>
                  <li className="flex">
                    <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-2.5 mt-0.5 flex-shrink-0">4</span>
                    <span>Entrégalo en cualquier punto de correo autorizado.</span>
                  </li>
                  <li className="flex">
                    <span className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-2.5 mt-0.5 flex-shrink-0">5</span>
                    <span>Recibirás tu reembolso en 3-5 días hábiles una vez procesado.</span>
                  </li>
                </ol>
              </div>

              {/* Contacto */}
              <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-3">
                <h4 className="font-medium text-secondary-800 mb-1.5 text-sm">¿Necesitas ayuda?</h4>
                <p className="text-xs text-secondary-700 mb-2.5">
                  Nuestro equipo de atención al cliente está disponible para ayudarte.
                </p>
                <div className="space-y-1 text-xs">
                  <p className="text-secondary-600">
                    <span className="font-medium">Email:</span> soporte@stadium-deportes.com
                  </p>
                  <p className="text-secondary-600">
                    <span className="font-medium">Teléfono:</span> +54 11 1234-5678
                  </p>
                  <p className="text-secondary-600">
                    <span className="font-medium">Horarios:</span> Lunes a Viernes 9:00 - 18:00 hs
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`${className}`}>
      {/* Navegación de tabs */}
      <div className="border-b border-secondary-200">
        <nav className="flex space-x-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-1.5 py-3 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                transition-colors duration-200
                ${activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300'
                }
              `}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Contenido del tab activo */}
      <div className="py-5">
        {renderTabContent()}
      </div>
    </div>
  );
};