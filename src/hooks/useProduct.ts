import { useState, useMemo, useEffect } from 'react';
import type { Producto, Variante } from '../types/producto';

interface UseProductVariantsOptions {
  /** ID de la variante a pre-seleccionar (desde URL o props) */
  initialVariantId?: string;
}

export const useProductVariants = (product: Producto, options: UseProductVariantsOptions = {}) => {
  const { initialVariantId } = options;

  // Función para encontrar la variante inicial
  const getInitialVariant = (): Variante | undefined => {
    // Si hay un initialVariantId, intentar encontrar esa variante
    if (initialVariantId && product.variantes) {
      const varianteInicial = product.variantes.find(v => v.id === initialVariantId);
      if (varianteInicial) {
        return varianteInicial;
      }
    }
    // Fallback: seleccionar la primera variante con stock o la primera en general
    return product.variantes?.find(variant => variant.stock > 0) || product.variantes?.[0];
  };

  const [selectedVariant, setSelectedVariant] = useState<Variante | undefined>(getInitialVariant);

  // Actualizar la variante seleccionada cuando cambie el initialVariantId
  useEffect(() => {
    if (initialVariantId && product.variantes) {
      const varianteInicial = product.variantes.find(v => v.id === initialVariantId);
      if (varianteInicial) {
        setSelectedVariant(varianteInicial);
      }
    }
  }, [initialVariantId, product.variantes]);

  // Calcular stock disponible según la variante seleccionada
  const availableStock = useMemo(() => {
    if (selectedVariant) {
      return selectedVariant.stock;
    }
    return product.stock;
  }, [selectedVariant, product.stock]);

  // Obtener imágenes según la variante seleccionada
  const currentImages = useMemo(() => {
    if (selectedVariant?.imagenes && selectedVariant.imagenes.length > 0) {
      return selectedVariant.imagenes;
    }
    return product.imagenes;
  }, [selectedVariant, product.imagenes]);

  // Calcular precio actual según la variante
  const currentPrice = useMemo(() => {
    if (selectedVariant?.precio) {
      return selectedVariant.precio;
    }
    return product.precio;
  }, [selectedVariant, product.precio]);

  // Calcular precio de descuento actual
  const currentDiscountPrice = useMemo(() => {
    if (selectedVariant?.precioDeDescuento) {
      return selectedVariant.precioDeDescuento;
    }
    return product.precioDeDescuento;
  }, [selectedVariant, product.precioDeDescuento]);

  // Verificar si hay stock disponible
  const hasStock = useMemo(() => {
    return availableStock > 0;
  }, [availableStock]);

  // Verificar si el producto tiene variantes
  const hasVariants = useMemo(() => {
    return product.variantes && product.variantes.length > 1;
  }, [product.variantes]);

  const handleVariantChange = (variant: Variante) => {
    setSelectedVariant(variant);
  };

  return {
    selectedVariant,
    availableStock,
    currentImages,
    currentPrice,
    currentDiscountPrice,
    hasStock,
    hasVariants,
    handleVariantChange,
    allVariants: product.variantes || []
  };
};

export const useProductQuantity = (maxQuantity: number) => {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (newQuantity: number) => {
    const validQuantity = Math.max(1, Math.min(newQuantity, maxQuantity));
    setQuantity(validQuantity);
  };

  const increment = () => {
    if (quantity < maxQuantity) {
      setQuantity(prev => prev + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const reset = () => {
    setQuantity(1);
  };

  return {
    quantity,
    handleQuantityChange,
    increment,
    decrement,
    reset,
    canIncrement: quantity < maxQuantity,
    canDecrement: quantity > 1
  };
};

export const useCart = () => {
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [cartItems, setCartItems] = useState<Array<{
    product: Producto;
    variant?: Variante;
    quantity: number;
  }>>([]);

  const addToCart = async (
    product: Producto, 
    quantity: number, 
    variant?: Variante
  ) => {
    setIsAddingToCart(true);
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const existingItemIndex = cartItems.findIndex(item => 
        item.product.id === product.id && 
        item.variant?.id === variant?.id
      );

      if (existingItemIndex >= 0) {
        // Actualizar cantidad del item existente
        setCartItems(prev => prev.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ));
      } else {
        // Agregar nuevo item
        setCartItems(prev => [...prev, { product, variant, quantity }]);
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Error al agregar al carrito' };
    } finally {
      setIsAddingToCart(false);
    }
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.variant?.precioDeDescuento || 
                   item.variant?.precio || 
                   item.product.precioDeDescuento || 
                   item.product.precio;
      return total + (price * item.quantity);
    }, 0);
  };

  return {
    cartItems,
    isAddingToCart,
    addToCart,
    getCartItemsCount,
    getCartTotal
  };
};

export const useProductSearch = (products: Producto[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedDeporte, setSelectedDeporte] = useState<string>('');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = searchTerm === '' || 
        product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.descripcion.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === '' ||
        product.categorias.some(cat => cat.id === selectedCategory);

      const matchesDeporte = selectedDeporte === '' ||
        product.deporte === selectedDeporte;

      return matchesSearch && matchesCategory && matchesDeporte;
    });
  }, [products, searchTerm, selectedCategory, selectedDeporte]);

  const getRelatedProducts = (currentProduct: Producto, limit: number = 4) => {
    return products
      .filter(product => 
        product.id !== currentProduct.id &&
        (product.deporte === currentProduct.deporte ||
         product.categorias.some(cat => 
           currentProduct.categorias.some(currentCat => currentCat.id === cat.id)
         ))
      )
      .slice(0, limit);
  };

  return {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedDeporte,
    setSelectedDeporte,
    filteredProducts,
    getRelatedProducts
  };
};