import { Tag } from 'lucide-react';
import type { Producto } from '../../types/producto';

interface ProductInfoProps {
  product: Producto;
  className?: string;
}

export const ProductInfo = ({ 
  product, 
  className = '' 
}: ProductInfoProps) => {
  const hasStock = product.variantes?.some(variante => 
    variante.stock > 0
  ) || product.stock > 0;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Badges superiores */}
      <div className="flex flex-wrap gap-0.5">
        {product.destacado && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
            <Tag size={12} className="mr-1" />
            Destacado
          </span>
        )}
        
        {!hasStock && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            Sin stock
          </span>
        )}
        
        {hasStock && product.stock <= 5 && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
            Últimas unidades
          </span>
        )}
      </div>

      {/* Nombre del producto */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-secondary-900 leading-tight">
          {product.nombre}
        </h1>
      </div>


    </div>
  );
};