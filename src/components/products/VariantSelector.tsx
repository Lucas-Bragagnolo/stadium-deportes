import { useState, useEffect } from 'react';
import type { Variante } from '../../types/producto';

interface VariantSelectorProps {
  variants: Variante[];
  selectedVariant?: Variante;
  onVariantChange: (variant: Variante) => void;
  className?: string;
}

interface VariantOption {
  name: string;
  values: Array<{
    value: string;
    available: boolean;
    variants: Variante[];
  }>;
}

/**
 * Genera un nombre descriptivo para una variante
 * Usa las opciones si existen, sino usa el SKU o un nombre genérico
 */
function getVariantDisplayName(variant: Variante, index: number): string {
  // Si tiene opciones definidas, usarlas
  if (variant.opciones && variant.opciones.length > 0) {
    return variant.opciones.map(op => op.valor).join(' / ');
  }
  
  // Intentar extraer un nombre del SKU (después del último guión)
  if (variant.sku) {
    const skuParts = variant.sku.split('-');
    if (skuParts.length > 1) {
      const lastPart = skuParts[skuParts.length - 1];
      // Capitalizar primera letra
      return lastPart.charAt(0).toUpperCase() + lastPart.slice(1).toLowerCase();
    }
    return variant.sku;
  }
  
  // Fallback: usar índice
  return `Opción ${index + 1}`;
}

export const VariantSelector = ({ 
  variants, 
  selectedVariant, 
  onVariantChange, 
  className = '' 
}: VariantSelectorProps) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  // Verificar si las variantes tienen opciones definidas
  const hasDefinedOptions = variants.some(v => v.opciones && v.opciones.length > 0);

  // Organizar variantes por opciones (solo si tienen opciones definidas)
  const organizeVariantOptions = (): VariantOption[] => {
    const optionsMap = new Map<string, Set<string>>();
    
    // Recopilar todas las opciones disponibles
    variants.forEach(variant => {
      variant.opciones.forEach(option => {
        if (!optionsMap.has(option.nombre)) {
          optionsMap.set(option.nombre, new Set());
        }
        optionsMap.get(option.nombre)!.add(option.valor);
      });
    });

    // Crear estructura de opciones con disponibilidad
    const variantOptions: VariantOption[] = [];
    
    optionsMap.forEach((values, name) => {
      const option: VariantOption = {
        name,
        values: Array.from(values).map(value => {
          const variantsWithValue = variants.filter(variant =>
            variant.opciones.some(opt => opt.nombre === name && opt.valor === value)
          );
          
          const available = variantsWithValue.some(variant => variant.stock > 0);
          
          return {
            value,
            available,
            variants: variantsWithValue
          };
        })
      };
      
      variantOptions.push(option);
    });

    return variantOptions;
  };

  const variantOptions = organizeVariantOptions();

  // Inicializar opciones seleccionadas con la variante actual
  useEffect(() => {
    if (selectedVariant && selectedVariant.opciones) {
      const newSelectedOptions: Record<string, string> = {};
      selectedVariant.opciones.forEach(option => {
        newSelectedOptions[option.nombre] = option.valor;
      });
      setSelectedOptions(newSelectedOptions);
    }
  }, [selectedVariant]);

  const handleOptionChange = (optionName: string, optionValue: string) => {
    const newSelectedOptions = {
      ...selectedOptions,
      [optionName]: optionValue
    };
    
    setSelectedOptions(newSelectedOptions);

    // Buscar la variante que coincida con todas las opciones seleccionadas
    const matchingVariant = variants.find(variant => {
      return Object.entries(newSelectedOptions).every(([name, value]) => {
        return variant.opciones.some(opt => opt.nombre === name && opt.valor === value);
      });
    });

    if (matchingVariant) {
      onVariantChange(matchingVariant);
    }
  };

  // Verificar si una opción específica está disponible basada en las otras selecciones
  const isOptionAvailable = (optionName: string, optionValue: string): boolean => {
    const otherSelectedOptions = Object.entries(selectedOptions).filter(
      ([name]) => name !== optionName
    );

    if (otherSelectedOptions.length === 0) {
      // Si no hay otras opciones seleccionadas, verificar disponibilidad básica
      return variants.some(variant =>
        variant.opciones.some(opt => opt.nombre === optionName && opt.valor === optionValue) &&
        variant.stock > 0
      );
    }

    // Verificar si existe una variante con esta opción y las otras opciones seleccionadas
    return variants.some(variant => {
      const hasThisOption = variant.opciones.some(
        opt => opt.nombre === optionName && opt.valor === optionValue
      );
      
      const hasOtherOptions = otherSelectedOptions.every(([name, value]) =>
        variant.opciones.some(opt => opt.nombre === name && opt.valor === value)
      );

      return hasThisOption && hasOtherOptions && variant.stock > 0;
    });
  };

  // No mostrar si no hay variantes o solo hay una
  if (!variants || variants.length <= 1) {
    return null;
  }

  // ========================================
  // RENDER: Variantes SIN opciones definidas
  // ========================================
  if (!hasDefinedOptions) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="space-y-2.5">
          <h3 className="text-base font-medium text-secondary-900">
            Seleccionar variante
          </h3>

          <div className="flex flex-wrap gap-3">
            {variants.map((variant, index) => {
              const isSelected = selectedVariant?.id === variant.id;
              const isAvailable = variant.stock > 0;
              const displayName = getVariantDisplayName(variant, index);
              const hasImages = variant.imagenes && variant.imagenes.length > 0;

              if (hasImages) {
                // Renderizar con imagen miniatura
                return (
                  <button
                    key={variant.id}
                    onClick={() => onVariantChange(variant)}
                    disabled={!isAvailable}
                    className={`
                      group relative flex flex-col items-center space-y-1.5 transition-all duration-200
                      ${!isAvailable ? 'cursor-not-allowed opacity-60' : 'hover:scale-105'}
                    `}
                  >
                    {/* Contenedor de imagen miniatura */}
                    <div className={`
                      relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200
                      ${isSelected
                        ? 'border-primary-500 ring-2 ring-primary-200'
                        : isAvailable
                          ? 'border-secondary-300 group-hover:border-secondary-400'
                          : 'border-secondary-200'
                      }
                    `}>
                      <img 
                        src={variant.imagenes![0].url} 
                        alt={variant.imagenes![0].textoAlternativo || displayName}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Overlay cuando está seleccionado */}
                      {isSelected && (
                        <div className="absolute inset-0 bg-primary-500 bg-opacity-20" />
                      )}
                      
                      {/* Indicador visual de no disponible */}
                      {!isAvailable && (
                        <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center">
                          <div className="w-full h-0.5 bg-secondary-400 transform rotate-45"></div>
                        </div>
                      )}
                    </div>
                    
                    {/* Label debajo de la imagen */}
                    <span className={`
                      text-xs text-center block leading-tight max-w-[5rem] truncate
                      ${isSelected
                        ? 'text-primary-700 font-medium'
                        : isAvailable
                          ? 'text-secondary-700'
                          : 'text-secondary-400'
                      }
                    `}>
                      {displayName}
                    </span>
                  </button>
                );
              } else {
                // Renderizar solo con texto
                return (
                  <button
                    key={variant.id}
                    onClick={() => onVariantChange(variant)}
                    disabled={!isAvailable}
                    className={`
                      relative px-4 py-2 border-2 rounded-lg text-sm font-medium transition-all duration-200
                      ${isSelected
                        ? 'border-primary-500 bg-primary-50 text-primary-700 ring-2 ring-primary-200'
                        : isAvailable
                          ? 'border-secondary-300 bg-white text-secondary-700 hover:border-secondary-400 hover:bg-secondary-50'
                          : 'border-secondary-200 bg-secondary-50 text-secondary-400 cursor-not-allowed'
                      }
                    `}
                  >
                    {displayName}
                    
                    {/* Indicador visual para opciones no disponibles */}
                    {!isAvailable && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-0.5 bg-secondary-400 transform rotate-45 absolute"></div>
                      </div>
                    )}
                  </button>
                );
              }
            })}
          </div>

          {/* Información de stock para la variante seleccionada */}
          {selectedVariant && (
            <div className="mt-1.5">
              {selectedVariant.stock === 0 ? (
                <p className="text-xs text-red-600">
                  Sin stock disponible
                </p>
              ) : selectedVariant.stock <= 5 ? (
                <p className="text-xs text-orange-600">
                  ¡Solo quedan {selectedVariant.stock} unidades!
                </p>
              ) : (
                <p className="text-xs text-green-600">
                  Stock disponible ({selectedVariant.stock} unidades)
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ========================================
  // RENDER: Variantes CON opciones definidas
  // ========================================
  return (
    <div className={`space-y-4 ${className}`}>
      {variantOptions.map((option) => (
        <div key={option.name} className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-medium text-secondary-900">
              {option.name}
            </h3>
            {selectedOptions[option.name] && (
              <span className="text-xs text-secondary-600">
                Seleccionado: <span className="font-medium">{selectedOptions[option.name]}</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {option.values.map((valueOption) => {
              const isSelected = selectedOptions[option.name] === valueOption.value;
              const isAvailable = isOptionAvailable(option.name, valueOption.value);
              
              // Verificar si alguna variante de esta opción tiene imágenes
              const variantWithImage = valueOption.variants.find(v => v.imagenes && v.imagenes.length > 0);
              const hasImages = !!variantWithImage;

              if (hasImages) {
                // Renderizar botón con imagen miniatura
                return (
                  <button
                    key={valueOption.value}
                    onClick={() => handleOptionChange(option.name, valueOption.value)}
                    disabled={!isAvailable}
                    className={`
                      group relative flex flex-col items-center space-y-1.5 transition-all duration-200
                      ${!isAvailable ? 'cursor-not-allowed opacity-60' : 'hover:scale-105'}
                    `}
                  >
                    {/* Contenedor de imagen miniatura */}
                    <div className={`
                      relative w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden border-2 transition-all duration-200
                      ${isSelected
                        ? 'border-primary-500 ring-2 ring-primary-200'
                        : isAvailable
                          ? 'border-secondary-300 group-hover:border-secondary-400'
                          : 'border-secondary-200'
                      }
                    `}>
                      <img 
                        src={variantWithImage!.imagenes![0].url} 
                        alt={variantWithImage!.imagenes![0].textoAlternativo || valueOption.value}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Overlay cuando está seleccionado */}
                      {isSelected && (
                        <div className="absolute inset-0 bg-primary-500 bg-opacity-20" />
                      )}
                      
                      {/* Indicador visual de no disponible */}
                      {!isAvailable && (
                        <div className="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center">
                          <div className="w-full h-0.5 bg-secondary-400 transform rotate-45"></div>
                        </div>
                      )}
                    </div>
                    
                    {/* Label debajo de la imagen */}
                    <span className={`
                      text-xs text-center block leading-tight max-w-[4rem] truncate
                      ${isSelected
                        ? 'text-primary-700 font-medium'
                        : isAvailable
                          ? 'text-secondary-700'
                          : 'text-secondary-400'
                      }
                    `}>
                      {valueOption.value}
                    </span>
                  </button>
                );
              } else {
                // Renderizar botón solo con texto
                return (
                  <button
                    key={valueOption.value}
                    onClick={() => handleOptionChange(option.name, valueOption.value)}
                    disabled={!isAvailable}
                    className={`
                      relative px-3 py-1.5 border-2 rounded-lg text-sm font-medium transition-all duration-200
                      ${isSelected
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : isAvailable
                          ? 'border-secondary-300 bg-white text-secondary-700 hover:border-secondary-400 hover:bg-secondary-50'
                          : 'border-secondary-200 bg-secondary-50 text-secondary-400 cursor-not-allowed'
                      }
                      ${isSelected ? 'ring-2 ring-primary-200' : ''}
                    `}
                  >
                    {valueOption.value}
                    
                    {/* Indicador visual para opciones no disponibles */}
                    {!isAvailable && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-0.5 bg-secondary-400 transform rotate-45 absolute"></div>
                      </div>
                    )}
                  </button>
                );
              }
            })}
          </div>

          {/* Información de stock para la opción seleccionada */}
          {selectedOptions[option.name] && (
            <div className="mt-1.5">
              {(() => {
                const selectedValueOption = option.values.find(
                  v => v.value === selectedOptions[option.name]
                );
                const totalStock = selectedValueOption?.variants.reduce(
                  (sum, variant) => sum + variant.stock, 0
                ) || 0;

                if (totalStock === 0) {
                  return (
                    <p className="text-xs text-red-600">
                      Sin stock disponible para esta opción
                    </p>
                  );
                } else if (totalStock <= 5) {
                  return (
                    <p className="text-xs text-orange-600">
                      ¡Solo quedan {totalStock} unidades!
                    </p>
                  );
                } else {
                  return (
                    <p className="text-xs text-green-600">
                      Stock disponible
                    </p>
                  );
                }
              })()}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
