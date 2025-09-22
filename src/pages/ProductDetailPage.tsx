import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProduct, getProductDescription, getRelatedProducts } from '../services/api';
import { Button } from '../components/ui/Button';
import { Loader } from '../components/ui/Loader';
import { formatPrice } from '../utils/helpers';
import { useCartStore } from '../store/cartStore';
import visaLogo from '/assets/medios/visa.svg';
import mastercardLogo from '/assets/medios/mastercard.svg';
import mercadopagoLogo from '/assets/medios/mercadopago.svg';
import rapipagoLogo from '/assets/medios/rapipago.svg';
import pagofacilLogo from '/assets/medios/pagofacil.svg';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore(state => state.addItem);

  // Obtener datos del producto
  const { 
    data: product, 
    isLoading: productLoading, 
    error: productError 
  } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id!),
    enabled: !!id,
  });

  // Obtener descripción del producto
  const { 
    data: description, 
    isLoading: descriptionLoading 
  } = useQuery({
    queryKey: ['product-description', id],
    queryFn: () => getProductDescription(id!),
    enabled: !!id,
  });

  // Obtener productos relacionados
  const { 
    data: relatedProducts 
  } = useQuery({
    queryKey: ['related-products', id],
    queryFn: () => getRelatedProducts(id!),
    enabled: !!id,
  });

  const handleAddToCart = () => {
    if (!product) return;

    const cartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      quantity,
      thumbnail: product.thumbnail,
      availableQuantity: product.available_quantity,
    };

    addToCart(cartItem);
    
    // Mostrar confirmación o redirigir al carrito
    alert('Producto agregado al carrito');
  };

  if (productLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (productError || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Producto no encontrado</h1>
          <p className="text-gray-600 mb-4">El producto que buscas no existe o no está disponible.</p>
          <Button onClick={() => navigate('/productos')}>
            Volver a productos
          </Button>
        </div>
      </div>
    );
  }

  const images = product.pictures?.length > 0 ? product.pictures : [{ 
    id: '1', 
    url: product.thumbnail, 
    secure_url: product.thumbnail,
    size: '500x500',
    max_size: '1200x1200'
  }];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 md:px-40 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <button onClick={() => navigate('/')} className="hover:text-primary-600">
                Inicio
              </button>
            </li>
            <li>→</li>
            <li>
              <button onClick={() => navigate('/productos')} className="hover:text-primary-600">
                Productos
              </button>
            </li>
            <li>→</li>
            <li className="text-gray-900 font-medium">{product.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 mb-12">
          {/* Galería de imágenes */}
          <div className="space-y-4">
            {/* Imagen principal */}
            <div className=" bg-white rounded-xl overflow-hidden border">
              <img
                src={images[selectedImageIndex]?.secure_url || images[selectedImageIndex]?.url}
                alt={product.title}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Miniaturas */}
            {images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden ${
                      index === selectedImageIndex ? 'border-primary-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image.secure_url || image.url}
                      alt={`${product.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del producto */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-secondary-900 mb-4">
                {product.title}
              </h1>

              {/* Estado y ventas */}
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {product.condition === 'new' ? 'Nuevo' : 'Usado'}
                </span>
                <span className="text-gray-600 text-sm">
                  {product.sold_quantity} vendidos
                </span>
                {product.reviews && (
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm text-gray-600">
                      {product.reviews.rating_average} ({product.reviews.total})
                    </span>
                  </div>
                )}
              </div>

              {/* Precio */}
              <div className="mb-6">
                {product.original_price && product.original_price > product.price && (
                  <p className="text-lg text-gray-500 line-through">
                    {formatPrice(product.original_price, product.currency_id)}
                  </p>
                )}
                <p className="text-4xl font-bold text-primary-600">
                  {formatPrice(product.price, product.currency_id)}
                </p>
                {product.original_price && product.original_price > product.price && (
                  <p className="text-green-600 font-medium">
                    {Math.round((1 - product.price / product.original_price) * 100)}% de descuento
                  </p>
                )}
              </div>

              {/* Disponibilidad */}
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Stock disponible: {product.available_quantity} unidades
                </p>
              </div>

              {/* Selector de cantidad y botón de compra */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                    Cantidad:
                  </label>
                  <select
                    id="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    {Array.from({ length: Math.min(10, product.available_quantity) }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={handleAddToCart}
                    className="w-full"
                    size="lg"
                    disabled={product.available_quantity === 0}
                  >
                    {product.available_quantity === 0 ? 'Sin stock' : 'Agregar al carrito'}
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    Comprar ahora
                  </Button>
                </div>
              </div>

              {/* Medios de pago */}
              <div
                className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mt-2"
                style={{ maxWidth: 400 }}
              >
                <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M3 10h18M3 6h18M3 14h18M3 18h18" />
                  </svg>
                  Medios de pago
                </h3>
                <div className="flex flex-wrap gap-3 items-center justify-start">
                  <img src={visaLogo} alt="Visa" className="h-7 w-auto transition-opacity duration-700 animate-fade-in" />
                  <img src={mastercardLogo} alt="Mastercard" className="h-7 w-auto transition-opacity duration-700  animate-fade-in" />
                  <img src={mercadopagoLogo} alt="Mercado Pago" className="h-7 w-auto transition-opacity duration-700 animate-fade-in" />
                  <img src={rapipagoLogo} alt="Rapipago" className="h-7 w-auto transition-opacity duration-700 animate-fade-in" />
                  <img src={pagofacilLogo} alt="Pago Fácil" className="h-7 w-auto transition-opacity duration-700 animate-fade-in" />
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Aceptamos tarjetas, Mercado Pago, y pagos en efectivo en Rapipago/Pago Fácil.
                </p>
              </div>

              {/* Información de envío */}
              {product.shipping && (
                <div className="border-t pt-6">
                  <h3 className="font-medium text-gray-900 mb-2">Información de envío</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    {product.shipping.free_shipping && (
                      <p className="text-green-600 font-medium">✓ Envío gratis</p>
                    )}
                    {product.shipping.local_pick_up && (
                      <p>✓ Retiro en local disponible</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Descripción */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">Descripción</h2>
          {descriptionLoading ? (
            <div className="flex justify-center py-8">
              <Loader />
            </div>
          ) : (
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {description || 'No hay descripción disponible para este producto.'}
              </p>
            </div>
          )}
        </div>

        {/* Características */}
        {product.attributes && product.attributes.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-secondary-900 mb-4">Características</h2>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.attributes.map((attr) => (
                <div key={attr.id} className="border-b border-gray-100 pb-2">
                  <dt className="font-medium text-gray-900">{attr.name}</dt>
                  <dd className="text-gray-600">{attr.value_name}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Productos relacionados */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-secondary-900 mb-6">Productos relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct) => (
                <div key={relatedProduct.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <img
                    src={relatedProduct.thumbnail}
                    alt={relatedProduct.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900 text-sm line-clamp-2 mb-2">
                      {relatedProduct.title}
                    </h3>
                    <p className="text-lg font-bold text-primary-600">
                      {formatPrice(relatedProduct.price, relatedProduct.currency_id)}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-2"
                      onClick={() => navigate(`/producto/${relatedProduct.id}`)}
                    >
                      Ver detalle
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};