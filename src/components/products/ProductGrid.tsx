import { ProductCard } from '../ui/ProductCard';
import type { MLProduct } from '../../types';

interface ProductGridProps {
  products: MLProduct[];
}

export const ProductGrid = ({ products }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🏀</div>
        <h3 className="text-xl font-semibold text-secondary-900 mb-2">
          No se encontraron productos
        </h3>
        <p className="text-secondary-600">
          Intenta ajustar los filtros o buscar con otros términos
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};