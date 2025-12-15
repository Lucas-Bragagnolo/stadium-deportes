import React, { useRef, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';

import { useProducts } from '../../hooks/useProducts';
import { useCategories } from '../../hooks/useCategories';
import { ProductCard } from '../ui/ProductCard';
import type { Categoria, Producto } from '../../types/producto';

gsap.registerPlugin(ScrollTrigger);

interface CategoryProductsProps {
  /** Número máximo de productos a mostrar */
  maxProducts?: number;
  /** Categorías a excluir */
  excludeCategories?: string[];
}

export const CategoryProducts: React.FC<CategoryProductsProps> = ({
  maxProducts = 8,
  excludeCategories = []
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Obtener categorías desde la API
  const { data: categoriesResponse, isLoading: isLoadingCategories } = useCategories();

  // Obtener productos desde la API
  const { data: productsResponse, isLoading: isLoadingProducts } = useProducts({
    params: {
      limit: 50,
      soloActivos: true,
    }
  });

  // Filtrar categorías disponibles (excluyendo las especificadas)
  const availableCategories = useMemo((): Categoria[] => {
    if (!categoriesResponse?.data) return [];
    return categoriesResponse.data.filter(
      (cat: Categoria) => !excludeCategories.includes(cat.slug)
    );
  }, [categoriesResponse?.data, excludeCategories]);

  // Filtrar productos por categoría seleccionada
  const filteredProducts = useMemo((): Producto[] => {
    if (!productsResponse?.data) return [];
    
    let products = productsResponse.data;
    
    // Si hay categoría seleccionada, filtrar
    if (selectedCategory) {
      products = products.filter((product: Producto) => 
        product.categorias?.some((cat: Categoria) => cat.slug === selectedCategory)
      );
    }
    
    // Limitar cantidad de productos
    return products.slice(0, maxProducts);
  }, [productsResponse?.data, selectedCategory, maxProducts]);

  const isLoading = isLoadingCategories || isLoadingProducts;

  // Animación de entrada con ScrollTrigger
  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo('.category-products-badge', 
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        }
      }
    );

    gsap.fromTo('.category-products-title', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        }
      }
    );

    gsap.fromTo('.category-badge-item', 
      { opacity: 0, y: 20, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );
  }, { scope: sectionRef, dependencies: [availableCategories] });

  // Animación de productos cuando cambia la categoría
  useGSAP(() => {
    if (!sectionRef.current || isLoading) return;

    gsap.fromTo('.category-product-item', 
      { opacity: 0, y: 30, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.4,
        stagger: 0.06,
        ease: 'power3.out',
      }
    );
  }, { scope: sectionRef, dependencies: [selectedCategory, filteredProducts] });

  // Skeleton loader para badges
  const BadgeSkeleton = () => (
    <div className="h-10 w-24 rounded-full bg-gray-200 animate-pulse" />
  );

  // Skeleton loader para productos
  const ProductSkeleton = () => (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
      <div className="aspect-square bg-gray-200 animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded animate-pulse" />
        <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
        <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 overflow-hidden">
      {/* Fondo con gradiente sutil */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-primary-100/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-secondary-100/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">


        {/* Category Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-14">
          {isLoadingCategories ? (
            // Skeletons mientras carga
            <>
              <BadgeSkeleton />
              <BadgeSkeleton />
              <BadgeSkeleton />
              <BadgeSkeleton />
              <BadgeSkeleton />
            </>
          ) : (
            <>
              {/* Badge "Todos" */}
              <button
                onClick={() => setSelectedCategory(null)}
                className={`category-badge-item group relative px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                  selectedCategory === null
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 scale-105'
                    : 'bg-white text-secondary-700 border-2 border-gray-200 hover:border-primary-300 hover:text-primary-600 hover:shadow-md'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Sparkles size={14} className={selectedCategory === null ? 'text-white' : 'text-primary-400'} />
                  Todos
                </span>
                {selectedCategory === null && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary-500 rounded-full" />
                )}
              </button>

              {/* Badges de categorías */}
              {availableCategories.map((category: Categoria) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.slug)}
                  className={`category-badge-item group relative px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                    selectedCategory === category.slug
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 scale-105'
                      : 'bg-white text-secondary-700 border-2 border-gray-200 hover:border-primary-300 hover:text-primary-600 hover:shadow-md'
                  }`}
                >
                  {category.nombre}
                  {selectedCategory === category.slug && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary-500 rounded-full" />
                  )}
                </button>
              ))}
            </>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {isLoadingProducts ? (
            // Skeletons mientras carga
            <>
              <ProductSkeleton />
              <ProductSkeleton />
              <ProductSkeleton />
              <ProductSkeleton />
              <ProductSkeleton />
              <ProductSkeleton />
              <ProductSkeleton />
              <ProductSkeleton />
            </>
          ) : filteredProducts.length > 0 ? (
            // Productos
            filteredProducts.map((product: Producto) => (
              <div key={product.id} className="category-product-item">
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            // Estado vacío
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Layers size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                No hay productos en esta categoría
              </h3>
              <p className="text-gray-500 mb-4">
                Probá seleccionando otra categoría o explorá todos nuestros productos
              </p>
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-primary-500 font-semibold hover:underline"
              >
                Ver todos los productos
              </button>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 md:mt-16">
          <Link
            to={selectedCategory ? `/productos?categorias=${selectedCategory}` : '/productos'}
            className="group inline-flex items-center gap-3 bg-secondary-900 hover:bg-secondary-800 text-white px-8 py-4 rounded-full font-bold text-sm sm:text-base transition-all duration-300 hover:shadow-xl hover:shadow-secondary-900/30 hover:scale-105"
          >
            <span>
              {selectedCategory 
                ? `Ver más en ${availableCategories.find(c => c.slug === selectedCategory)?.nombre || 'esta categoría'}`
                : 'Ver Catálogo Completo'
              }
            </span>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryProducts;
