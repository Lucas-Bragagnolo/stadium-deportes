import { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ShoppingCart, Zap, Heart, ArrowLeft, Share2 } from 'lucide-react';
import { useProductDetail } from '../hooks/useProductDetail';
import { useProductVariants, useProductQuantity } from '../hooks/useProduct';
import { useCarrito } from '../context/CarritoContext';
import { Button } from '../components/ui/Button';
import { ProductGallery } from '../components/products/ProductGallery';
import { ProductInfo } from '../components/products/ProductInfo';
import { ProductDescription } from '../components/products/ProductDescription';
import { PriceDisplay } from '../components/products/PriceDisplay';
import { VariantSelector } from '../components/products/VariantSelector';
import { QuantitySelector } from '../components/products/QuantitySelector';
import { ProductTabs } from '../components/products/ProductTabs';
import { RelatedProducts } from '../components/products/RelatedProducts';
import { PageLoading } from '../components/ui/Loading';


interface ProductDetailPageProps {
  productId?: string | number;
}

export const ProductDetailPage = ({ productId: propProductId }: ProductDetailPageProps) => {
  const { id: paramProductId } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Usar productId de props o parámetros de URL, convertir a string
  const productId = propProductId?.toString() || paramProductId;
  
  // Obtener el ID de variante pre-seleccionada desde la URL
  const initialVariantId = searchParams.get('variante') || undefined;

  // Obtener el producto desde la API
  const { data: productResponse, isLoading, isError } = useProductDetail(productId);
  
  // Extraer el producto de la respuesta
  const product = productResponse?.data;

  // Hooks para manejo de estado del producto (usar producto placeholder mientras carga)
  const placeholderProduct = {
    id: '',
    nombre: '',
    descripcion: '',
    precio: 0,
    imagenes: [],
    categorias: [],
    stock: 0,
    activo: false,
  };
  
  const {
    selectedVariant,
    availableStock,
    currentImages,
    hasStock,
    hasVariants,
    handleVariantChange,
    allVariants
  } = useProductVariants(product || placeholderProduct as any, { initialVariantId });

  const {
    quantity,
    handleQuantityChange
  } = useProductQuantity(availableStock);

  const { agregarAlCarrito } = useCarrito();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  // Mostrar loading mientras carga
  if (isLoading) {
    return <PageLoading />;
  }

  // Si no se encuentra el producto o hay error, mostrar mensaje
  if (isError || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-secondary-900">Producto no encontrado</h1>
          <p className="text-secondary-600">
            El producto que buscas no existe o ha sido eliminado.
          </p>
          <Button onClick={() => navigate('/')} variant="primary">
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  // Manejar agregar al carrito
  const handleAddToCart = () => {
    try {
      setIsAddingToCart(true);
      agregarAlCarrito(product, selectedVariant, quantity);
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
    } catch (error) {
      console.error('Error al agregar al carrito:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  // Manejar compra directa
  const handleBuyNow = () => {
    try {
      setIsAddingToCart(true);
      agregarAlCarrito(product, selectedVariant, quantity);
      // Redirigir al carrito
      navigate('/carrito');
    } catch (error) {
      console.error('Error al agregar al carrito:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb/Navegación */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-secondary-600 hover:text-primary-600 transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            <span>Volver</span>
          </button>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        {/* Layout principal - Grid responsive */}
        <div className="product-detail-grid mb-12">
          {/* Columna izquierda (60%) - Galería + Información descriptiva */}
          <div className="space-y-8">
            {/* Galería de imágenes */}
            <ProductGallery 
              images={currentImages}
              productName={product.nombre}
            />

            {/* Información descriptiva debajo de las imágenes (solo desktop) */}
            <div className="hidden lg:block product-description-section">
              <ProductDescription product={product} />
            </div>
          </div>

          {/* Columna derecha (40%) - Caja de compra sticky */}
          <div>
            <div className="purchase-box-sticky">
              {/* Tarjeta de compra */}
              <div className="bg-white border-secondary-200 rounded-xl purchase-box-shadow p-4 lg:p-4 space-y-2">
                {/* Información básica del producto */}
                <ProductInfo product={product} />

                {/* Precio */}
                <div className="border-t border-secondary-100 pt-4">
                  <PriceDisplay 
                    product={product}
                    selectedVariant={selectedVariant}
                  />
                </div>

                {/* Selector de variantes */}
                {hasVariants && (
                  <div className="border-t border-secondary-100 pt-6">
                    <VariantSelector
                      variants={allVariants}
                      selectedVariant={selectedVariant}
                      onVariantChange={handleVariantChange}
                    />
                  </div>
                )}

                {/* Selector de cantidad */}
                {hasStock && (
                  <div className="border-t border-secondary-100 pt-6">
                    <QuantitySelector
                      maxQuantity={availableStock}
                      onQuantityChange={handleQuantityChange}
                    />
                  </div>
                )}

                {/* Botones de acción */}
                <div className="border-t border-secondary-100 pt-6 space-y-4">
                  {hasStock ? (
                    <>
                      {/* Comprar ahora */}
                      <Button
                        variant="primary"
                        size="lg"
                        fullWidth
                        loading={isAddingToCart}
                        onClick={handleBuyNow}
                        leftIcon={<Zap size={20} />}
                      >
                        Comprar ahora
                      </Button>

                      {/* Agregar al carrito */}
                      <Button
                        variant="outline"
                        size="lg"
                        fullWidth
                        loading={isAddingToCart}
                        onClick={handleAddToCart}
                        leftIcon={<ShoppingCart size={20} />}
                      >
                        Agregar al carrito
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="secondary"
                      size="lg"
                      fullWidth
                      disabled
                    >
                      Sin stock disponible
                    </Button>
                  )}

                  {/* Acciones secundarias */}
                  <div className="flex space-x-2 pt-2">
                    <Button
                      variant="ghost"
                      size="md"
                      fullWidth
                      leftIcon={<Heart size={18} />}
                    >
                      Favoritos
                    </Button>
                    <Button
                      variant="ghost"
                      size="md"
                      fullWidth
                      leftIcon={<Share2 size={18} />}
                    >
                      Compartir
                    </Button>
                  </div>
                </div>

                {/* Mensaje de éxito */}
                {showSuccessMessage && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-green-800 font-medium">
                        ¡Producto agregado al carrito exitosamente!
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Información descriptiva en mobile/tablet (debajo de la caja de compra) */}
        <div className="lg:hidden mb-12 product-description-section">
          <ProductDescription product={product} />
        </div>

        {/* Tabs con información detallada */}
        <div className="mb-12">
          <ProductTabs product={product} />
        </div>

        {/* Productos relacionados - TODO: obtener de API */}
        <RelatedProducts
          products={[]}
          currentProductId={product.id}
          title="Productos relacionados"
        />
      </div>

      {/* Barra flotante en móvil */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
        <div className="flex space-x-3">
          {hasStock ? (
            <>
              <Button
                variant="outline"
                size="md"
                loading={isAddingToCart}
                onClick={handleAddToCart}
                leftIcon={<ShoppingCart size={18} />}
                className="flex-1"
              >
                Carrito
              </Button>
              <Button
                variant="primary"
                size="md"
                loading={isAddingToCart}
                onClick={handleBuyNow}
                leftIcon={<Zap size={18} />}
                className="flex-1"
              >
                Comprar
              </Button>
            </>
          ) : (
            <Button
              variant="secondary"
              size="md"
              fullWidth
              disabled
            >
              Sin stock
            </Button>
          )}
        </div>
      </div>

      {/* Espaciado adicional en móvil para la barra flotante */}
      <div className="lg:hidden h-20"></div>
      

    </div>
  );
};