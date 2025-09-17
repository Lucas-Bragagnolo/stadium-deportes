import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Eye, ShoppingCart, Heart } from 'lucide-react';
import type { MLProduct } from '../../types/mercadolibre';
import { searchProducts } from '../../services/mercadolibre';
import { useCartStore } from '../../store/cartStore';
import { Button } from '../ui/Button';
import { formatPrice } from '../../utils/format';

export const FeaturedProducts = () => {
  const [products, setProducts] = useState<MLProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const addToCart = useCartStore((state) => state.addItem);

  // Cargar productos destacados
  useEffect(() => {
    const loadFeaturedProducts = async () => {
      try {
        setLoading(true);
        
        // Búsqueda de productos de basketball con mejores vendidos
        const response = await searchProducts({
          q: 'pelota basketball',
          limit: 8,
          sort: 'relevance',
          condition: 'new'
        });

        setProducts(response.results);
      } catch (error) {
        console.error('Error loading featured products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedProducts();
  }, []);

  const toggleFavorite = (productId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
    } else {
      newFavorites.add(productId);
    }
    setFavorites(newFavorites);
  };

  const handleAddToCart = (product: MLProduct) => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1,
      availableQuantity: product.available_quantity
    });
  };

  const ProductSkeleton = () => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
      <div className="h-48 bg-secondary-200"></div>
      <div className="p-4">
        <div className="h-4 bg-secondary-200 rounded mb-2"></div>
        <div className="h-4 bg-secondary-200 rounded w-3/4 mb-3"></div>
        <div className="h-6 bg-secondary-200 rounded w-1/2 mb-3"></div>
        <div className="flex space-x-2">
          <div className="h-8 bg-secondary-200 rounded flex-1"></div>
          <div className="h-8 w-8 bg-secondary-200 rounded"></div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-16 bg-secondary-50">
      <div className="container mx-auto px-4">
        {/* Header de la sección */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-secondary-900 mb-4">
            Productos Destacados
          </h2>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            Los equipos y accesorios más populares entre nuestros clientes
          </p>
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {loading ? (
            // Skeletons mientras carga
            Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1"
              >
                {/* Imagen del producto */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.thumbnail?.replace('I.jpg', 'O.jpg') || product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/placeholder-product.jpg';
                    }}
                  />
                  
                  {/* Badge de condición */}
                  {product.condition === 'new' && (
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Nuevo
                    </div>
                  )}

                  {/* Botón de favoritos */}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200 group"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        favorites.has(product.id)
                          ? 'text-red-500 fill-current'
                          : 'text-secondary-400 hover:text-red-500'
                      }`}
                    />
                  </button>

                  {/* Overlay con acciones rápidas */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Link
                      to={`/producto/${product.id}`}
                      className="bg-white text-secondary-900 p-2 rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-200 hover:bg-secondary-50"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

                {/* Información del producto */}
                <div className="p-4">
                  {/* Título */}
                  <h3 className="font-semibold text-secondary-900 mb-2 line-clamp-2 leading-tight">
                    {product.title}
                  </h3>

                  {/* Rating y reviews (si disponible) */}
                  {product.reviews && product.reviews.rating_average && (
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.reviews!.rating_average)
                                ? 'text-yellow-400 fill-current'
                                : 'text-secondary-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-secondary-600 ml-2">
                        ({product.reviews.total})
                      </span>
                    </div>
                  )}

                  {/* Precio */}
                  <div className="mb-3">
                    <div className="flex items-center">
                      <span className="text-2xl font-bold text-primary-600">
                        {formatPrice(product.price, product.currency_id)}
                      </span>
                    </div>
                    {product.original_price && product.original_price > product.price && (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-secondary-500 line-through">
                          {formatPrice(product.original_price, product.currency_id)}
                        </span>
                        <span className="text-sm font-semibold text-green-600">
                          {Math.round(((product.original_price - product.price) / product.original_price) * 100)}% OFF
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Envío gratis */}
                  {product.shipping?.free_shipping && (
                    <div className="flex items-center mb-3">
                      <span className="text-sm text-green-600 font-medium">
                        ✓ Envío gratis
                      </span>
                    </div>
                  )}

                  {/* Botones de acción */}
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 flex items-center justify-center space-x-1"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Agregar</span>
                    </Button>
                    <Link to={`/producto/${product.id}`}>
                      <Button size="sm" className="px-3">
                        Ver
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Botón para ver más productos */}
        <div className="text-center">
          <Link to="/productos">
            <Button size="lg" variant="outline" className="shadow-lg">
              Ver Todos los Productos
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};