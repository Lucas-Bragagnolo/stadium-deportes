import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { 
  X, 
  ChevronDown, 
  ChevronRight, 
  SlidersHorizontal,
  Home,
  Star,
  Package,
  Grid3X3,
  List
} from 'lucide-react';

import { useProducts } from '../hooks/useProducts';
import { useProfessionalEquipment } from '../hooks/useProfessionalEquipment';
import { flattenProductsWithVariants, type ProductoAplanado } from '../utils/productVariants';
import { ProductCard } from '../components/ui/ProductCard';
import { EquipmentCard } from '../components/ui/EquipmentCard';
import { Loader } from '../components/ui/Loader';
import type { EquipamientoProfesional } from '../data/professionalEquipment';
import './Tienda.css';

// Tipos para el sistema de filtrado
interface FilterState {
  deportes: string[];
  marcas: string[];
  categorias: string[];
  colecciones: string[];
  precioMin: number;
  precioMax: number;
  soloConStock: boolean;
  soloDestacados: boolean;
  atributos: Record<string, string[]>;
}

interface SortOption {
  value: string;
  label: string;
}

// Tipo unificado para productos y equipamientos en la lista
type ItemTienda = 
  | { type: 'producto'; data: ProductoAplanado }
  | { type: 'equipamiento'; data: EquipamientoProfesional };

// Opciones de ordenamiento
const SORT_OPTIONS: SortOption[] = [
  { value: 'relevance', label: 'Más relevantes' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'name-asc', label: 'Nombre: A-Z' },
  { value: 'name-desc', label: 'Nombre: Z-A' },
  { value: 'newest', label: 'Más recientes' },
  { value: 'stock', label: 'Stock disponible' }
];

const ITEMS_PER_PAGE = 12;

export const Tienda: React.FC = () => {
  const { deporte, marca, categoria, coleccion } = useParams<{
    deporte?: string;
    marca?: string;
    categoria?: string;
    coleccion?: string;
  }>();
  
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list'); // 'list' por defecto para mobile

  // Obtener productos desde la API
  const { data: productosResponse, isLoading: isLoadingProducts } = useProducts({
    params: {
      limit: 100, // Obtener todos para filtrar en frontend
      soloActivos: true,
    }
  });

  // Productos aplanados (cada variante como producto individual)
  const productosAplanados = useMemo((): ProductoAplanado[] => {
    if (!productosResponse?.data) return [];
    return flattenProductsWithVariants(productosResponse.data);
  }, [productosResponse?.data]);

  // Estado de carga local para filtros
  const [isFilterLoading, setIsFilterLoading] = useState(false);
  const isLoading = isLoadingProducts || isFilterLoading;

  // Estado inicial de filtros basado en URL params
  const [filters, setFilters] = useState<FilterState>(() => {
    const inicialFilters: FilterState = {
      deportes: deporte ? [deporte] : (searchParams.get('deportes')?.split(',') || []),
      marcas: marca ? [marca] : (searchParams.get('marcas')?.split(',') || []),
      categorias: categoria ? [categoria] : (searchParams.get('categorias')?.split(',') || []),
      colecciones: coleccion ? [coleccion] : (searchParams.get('colecciones')?.split(',') || []),
      precioMin: Number(searchParams.get('precioMin')) || 0,
      precioMax: Number(searchParams.get('precioMax')) || 999999,
      soloConStock: searchParams.get('soloConStock') === 'true',
      soloDestacados: searchParams.get('soloDestacados') === 'true',
      atributos: {}
    };
    return inicialFilters;
  });

  // Calcular rango de precios disponibles (usando productos aplanados)
  const priceRange = useMemo(() => {
    if (productosAplanados.length === 0) {
      return { min: 0, max: 999999 };
    }
    const precios = productosAplanados.map(p => p.precioDeDescuento || p.precio);
    return {
      min: Math.min(...precios),
      max: Math.max(...precios)
    };
  }, [productosAplanados]);

  // Actualizar filtros iniciales con el rango de precios real
  useEffect(() => {
    if (productosAplanados.length > 0) {
      setFilters(prev => ({
        ...prev,
        precioMin: prev.precioMin === 0 ? priceRange.min : prev.precioMin,
        precioMax: prev.precioMax === 999999 ? priceRange.max : prev.precioMax
      }));
    }
  }, [priceRange, productosAplanados.length]);

  // Scroll al inicio cuando cambia la página
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Productos filtrados (usando productos aplanados)
  const filteredProducts = useMemo((): ProductoAplanado[] => {
    let productos = [...productosAplanados];

    // Filtrar por parámetros de URL
    if (deporte) {
      productos = productos.filter(p => 
        p.deporte?.toLowerCase() === deporte.toLowerCase()
      );
    }
    if (marca) {
      productos = productos.filter(p => 
        p.marca?.slug?.toLowerCase() === marca.toLowerCase()
      );
    }
    if (categoria) {
      productos = productos.filter(p => 
        p.categorias.some(c => c.slug.toLowerCase() === categoria.toLowerCase())
      );
    }
    if (coleccion) {
      productos = productos.filter(p => 
        p.colecciones?.some(c => c.slug.toLowerCase() === coleccion.toLowerCase())
      );
    }

    // Aplicar filtros adicionales
    if (filters.deportes.length > 0) {
      productos = productos.filter(p => 
        p.deporte && filters.deportes.includes(p.deporte)
      );
    }
    if (filters.marcas.length > 0) {
      productos = productos.filter(p => 
        p.marca && filters.marcas.includes(p.marca.nombre)
      );
    }
    if (filters.categorias.length > 0) {
      productos = productos.filter(p => 
        p.categorias.some(c => filters.categorias.includes(c.nombre))
      );
    }
    if (filters.colecciones.length > 0) {
      productos = productos.filter(p => 
        p.colecciones?.some(c => filters.colecciones.includes(c.nombre))
      );
    }

    // Filtro de precio
    productos = productos.filter(p => {
      const precio = p.precioDeDescuento || p.precio;
      return precio >= filters.precioMin && precio <= filters.precioMax;
    });

    // Filtro de stock
    if (filters.soloConStock) {
      productos = productos.filter(p => p.stock > 0);
    }

    // Filtro de destacados
    if (filters.soloDestacados) {
      productos = productos.filter(p => p.destacado);
    }

    return productos;
  }, [deporte, marca, categoria, coleccion, filters]);

  // Determinar el deporte para filtrar equipamiento (desde URL o filtros)
  const deporteParaEquipamiento = useMemo(() => {
    if (deporte) return deporte;
    if (filters.deportes.length > 0) return filters.deportes[0];
    return undefined;
  }, [deporte, filters.deportes]);

  // Obtener equipamientos profesionales desde la API
  const { data: equipmentResponse, isLoading: isLoadingEquipment } = useProfessionalEquipment({
    deporte: deporteParaEquipamiento,
    disponible: true,
  });

  // Equipamientos profesionales filtrados
  const filteredEquipment = useMemo((): EquipamientoProfesional[] => {
    if (!equipmentResponse?.data) return [];
    
    let equipamientos = [...equipmentResponse.data];

    // Filtrar por parámetros de URL
    if (deporte) {
      equipamientos = equipamientos.filter(e => 
        e.deporte?.toLowerCase() === deporte.toLowerCase()
      );
    }
    if (categoria) {
      equipamientos = equipamientos.filter(e => 
        e.categoria?.toLowerCase() === categoria.toLowerCase()
      );
    }

    // Aplicar filtros adicionales de deportes
    if (filters.deportes.length > 0) {
      equipamientos = equipamientos.filter(e => 
        e.deporte && filters.deportes.some(d => 
          d.toLowerCase() === e.deporte?.toLowerCase()
        )
      );
    }

    // Aplicar filtros adicionales de categorías
    if (filters.categorias.length > 0) {
      equipamientos = equipamientos.filter(e => 
        e.categoria && filters.categorias.some(c => 
          c.toLowerCase() === e.categoria?.toLowerCase()
        )
      );
    }

    // Filtro de disponibilidad (stock)
    if (filters.soloConStock) {
      equipamientos = equipamientos.filter(e => e.disponible);
    }

    return equipamientos;
  }, [equipmentResponse?.data, deporte, categoria, filters.deportes, filters.categorias, filters.soloConStock]);

  // Combinar productos y equipamientos en una lista unificada
  const combinedItems = useMemo((): ItemTienda[] => {
    const productItems: ItemTienda[] = filteredProducts.map(p => ({ type: 'producto' as const, data: p }));
    const equipmentItems: ItemTienda[] = filteredEquipment.map(e => ({ type: 'equipamiento' as const, data: e }));
    return [...productItems, ...equipmentItems];
  }, [filteredProducts, filteredEquipment]);

  // Helper para obtener precio de un item (equipamiento no tiene precio, va al final en ordenamiento por precio)
  const getItemPrice = (item: ItemTienda): number => {
    if (item.type === 'producto') {
      return item.data.precioDeDescuento || item.data.precio;
    }
    return Infinity; // Equipamientos van al final en ordenamiento por precio
  };

  // Helper para obtener nombre de un item
  const getItemName = (item: ItemTienda): string => {
    return item.data.nombre;
  };

  // Items ordenados (productos + equipamientos mezclados)
  const sortedItems = useMemo((): ItemTienda[] => {
    const items = [...combinedItems];
    
    switch (sortBy) {
      case 'price-asc':
        return items.sort((a, b) => getItemPrice(a) - getItemPrice(b));
      case 'price-desc':
        // Para precio desc, equipamientos van primero (consultar precio)
        return items.sort((a, b) => {
          const priceA = getItemPrice(a);
          const priceB = getItemPrice(b);
          if (priceA === Infinity && priceB === Infinity) return 0;
          if (priceA === Infinity) return -1;
          if (priceB === Infinity) return 1;
          return priceB - priceA;
        });
      case 'name-asc':
        return items.sort((a, b) => getItemName(a).localeCompare(getItemName(b)));
      case 'name-desc':
        return items.sort((a, b) => getItemName(b).localeCompare(getItemName(a)));
      case 'newest':
        return items.sort((a, b) => {
          // Equipamientos no tienen fecha, van al final
          if (a.type === 'equipamiento' && b.type === 'equipamiento') return 0;
          if (a.type === 'equipamiento') return 1;
          if (b.type === 'equipamiento') return -1;
          return new Date(b.data.fechaDeCreacion).getTime() - new Date(a.data.fechaDeCreacion).getTime();
        });
      case 'stock':
        return items.sort((a, b) => {
          // Equipamientos siempre disponibles, van primero
          if (a.type === 'equipamiento' && b.type === 'equipamiento') return 0;
          if (a.type === 'equipamiento') return -1;
          if (b.type === 'equipamiento') return 1;
          return b.data.stock - a.data.stock;
        });
      default: // relevance
        return items.sort((a, b) => {
          // Productos destacados primero
          if (a.type === 'producto' && b.type === 'producto') {
            if (a.data.destacado && !b.data.destacado) return -1;
            if (!a.data.destacado && b.data.destacado) return 1;
            if (a.data.stock > 0 && b.data.stock === 0) return -1;
            if (a.data.stock === 0 && b.data.stock > 0) return 1;
          }
          // Equipamientos después de productos destacados pero antes de productos sin stock
          if (a.type === 'equipamiento' && b.type === 'producto') {
            if (b.data.destacado) return 1;
            if (b.data.stock === 0) return -1;
            return 0;
          }
          if (a.type === 'producto' && b.type === 'equipamiento') {
            if (a.data.destacado) return -1;
            if (a.data.stock === 0) return 1;
            return 0;
          }
          return 0;
        });
    }
  }, [combinedItems, sortBy]);

  // Paginación de items combinados
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [sortedItems, currentPage]);

  const totalPages = Math.ceil(sortedItems.length / ITEMS_PER_PAGE);

  // Opciones disponibles para filtros (basadas en productos y equipamientos)
  const availableOptions = useMemo(() => {
    const deportes = new Set<string>();
    const marcas = new Set<string>();
    const categorias = new Set<string>();
    const colecciones = new Set<string>();
    const atributos: Record<string, Set<string>> = {};

    // Agregar opciones de productos
    filteredProducts.forEach(producto => {
      if (producto.deporte) deportes.add(producto.deporte);
      if (producto.marca) marcas.add(producto.marca.nombre);
      producto.categorias.forEach(cat => categorias.add(cat.nombre));
      producto.colecciones?.forEach(col => colecciones.add(col.nombre));
      
      producto.atributos.forEach(attr => {
        if (!atributos[attr.nombre]) {
          atributos[attr.nombre] = new Set();
        }
        atributos[attr.nombre].add(attr.valor);
      });
    });

    // Agregar opciones de equipamiento profesional
    if (equipmentResponse?.data) {
      equipmentResponse.data.forEach(equip => {
        if (equip.deporte) deportes.add(equip.deporte);
        if (equip.categoria) categorias.add(equip.categoria);
      });
    }

    return {
      deportes: Array.from(deportes).sort(),
      marcas: Array.from(marcas).sort(),
      categorias: Array.from(categorias).sort(),
      colecciones: Array.from(colecciones).sort(),
      atributos: Object.fromEntries(
        Object.entries(atributos).map(([key, values]) => [key, Array.from(values).sort()])
      )
    };
  }, [filteredProducts, equipmentResponse?.data]);

  // Manejar cambios en filtros
  const handleFilterChange = useCallback((
    filterType: keyof FilterState, 
    value: string | number | boolean,
    isArray = false
  ) => {
    setIsFilterLoading(true);
    setCurrentPage(1);
    
    setFilters(prev => {
      if (isArray && typeof value === 'string') {
        const currentArray = prev[filterType] as string[];
        const newArray = currentArray.includes(value)
          ? currentArray.filter(item => item !== value)
          : [...currentArray, value];
        return { ...prev, [filterType]: newArray };
      }
      return { ...prev, [filterType]: value };
    });

    setTimeout(() => setIsFilterLoading(false), 300);
  }, []);

  // Limpiar filtros
  const clearFilters = useCallback(() => {
    setFilters({
      deportes: deporte ? [deporte] : [],
      marcas: marca ? [marca] : [],
      categorias: categoria ? [categoria] : [],
      colecciones: coleccion ? [coleccion] : [],
      precioMin: priceRange.min,
      precioMax: priceRange.max,
      soloConStock: false,
      soloDestacados: false,
      atributos: {}
    });
    setCurrentPage(1);
  }, [deporte, marca, categoria, coleccion, priceRange]);

  // Sincronizar filtros con URL
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (filters.deportes.length > 0) params.set('deportes', filters.deportes.join(','));
    if (filters.marcas.length > 0) params.set('marcas', filters.marcas.join(','));
    if (filters.categorias.length > 0) params.set('categorias', filters.categorias.join(','));
    if (filters.colecciones.length > 0) params.set('colecciones', filters.colecciones.join(','));
    if (filters.precioMin !== priceRange.min) params.set('precioMin', filters.precioMin.toString());
    if (filters.precioMax !== priceRange.max) params.set('precioMax', filters.precioMax.toString());
    if (filters.soloConStock) params.set('soloConStock', 'true');
    if (filters.soloDestacados) params.set('soloDestacados', 'true');
    if (sortBy !== 'relevance') params.set('sort', sortBy);

    setSearchParams(params);
  }, [filters, sortBy, priceRange, setSearchParams]);

  // Generar título dinámico
  const pageTitle = useMemo(() => {
    if (deporte) return `Productos de ${deporte}`;
    if (marca) return `Productos ${marca}`;
    if (categoria) return categoria.charAt(0).toUpperCase() + categoria.slice(1);
    if (coleccion) return coleccion.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    return 'Todos los Productos';
  }, [deporte, marca, categoria, coleccion]);

  // Generar breadcrumbs dinámicos
  const breadcrumbs = useMemo(() => {
    const crumbs = [{ label: 'Inicio', href: '/' }];
    
    if (deporte) {
      crumbs.push({ label: deporte, href: `/productos/${deporte.toLowerCase()}` });
      crumbs.push({ label: 'Productos', href: '' });
    } else if (marca) {
      crumbs.push({ label: 'Marcas', href: '/marcas' });
      crumbs.push({ label: marca, href: `/productos/marca/${marca}` });
    } else if (categoria) {
      crumbs.push({ label: 'Categorías', href: '/categorias' });
      crumbs.push({ label: categoria, href: `/productos/categoria/${categoria}` });
    } else if (coleccion) {
      crumbs.push({ label: 'Colecciones', href: '/colecciones' });
      crumbs.push({ label: coleccion, href: `/productos/coleccion/${coleccion}` });
    } else {
      crumbs.push({ label: 'Productos', href: '' });
    }
    
    return crumbs;
  }, [deporte, marca, categoria, coleccion]);

  // Componente Breadcrumbs
  const Breadcrumbs: React.FC = () => (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
      {breadcrumbs.map((crumb, index) => (
        <React.Fragment key={index}>
          {index > 0 && <ChevronRight className="w-4 h-4" />}
          {index === breadcrumbs.length - 1 ? (
            <span className="text-gray-900 font-medium">{crumb.label}</span>
          ) : (
            <Link 
              to={crumb.href} 
              className="hover:text-primary-600 transition-colors"
            >
              {index === 0 ? <Home className="w-4 h-4" /> : crumb.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );

  // Componente FilterSection
  const FilterSection: React.FC<{
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
  }> = ({ title, children, defaultOpen = true }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    
    return (
      <div className="border-b border-gray-200 pb-4 mb-6">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 hover:text-primary-600 transition-colors"
        >
          {title}
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && <div className="mt-4">{children}</div>}
      </div>
    );
  };

  // Componente PriceRangeFilter
  const PriceRangeFilter: React.FC = () => {
    const [tempPrecioMin, setTempPrecioMin] = useState(filters.precioMin.toString());
    const [tempPrecioMax, setTempPrecioMax] = useState(filters.precioMax.toString());

    const handleMinChange = (value: string) => {
      // Solo permitir números
      if (value === '' || /^\d+$/.test(value)) {
        setTempPrecioMin(value);
      }
    };

    const handleMaxChange = (value: string) => {
      // Solo permitir números
      if (value === '' || /^\d+$/.test(value)) {
        setTempPrecioMax(value);
      }
    };

    const handleMinBlur = () => {
      // Si está vacío o no es un número válido, usar el filtro actual
      const numValue = tempPrecioMin === '' || isNaN(Number(tempPrecioMin)) 
        ? filters.precioMin 
        : Number(tempPrecioMin);
      let validMin = numValue;
      
      if (validMin < priceRange.min) validMin = priceRange.min;
      const maxCompare = tempPrecioMax === '' || isNaN(Number(tempPrecioMax)) 
        ? filters.precioMax 
        : Number(tempPrecioMax);
      if (validMin > maxCompare) validMin = maxCompare;
      
      setTempPrecioMin(validMin.toString());
      if (validMin !== filters.precioMin) {
        handleFilterChange('precioMin', validMin);
      }
    };

    const handleMaxBlur = () => {
      // Si está vacío o no es un número válido, usar el filtro actual
      const numValue = tempPrecioMax === '' || isNaN(Number(tempPrecioMax))
        ? filters.precioMax 
        : Number(tempPrecioMax);
      let validMax = numValue;
      
      if (validMax > priceRange.max) validMax = priceRange.max;
      const minCompare = tempPrecioMin === '' || isNaN(Number(tempPrecioMin))
        ? filters.precioMin 
        : Number(tempPrecioMin);
      if (validMax < minCompare) validMax = minCompare;
      
      setTempPrecioMax(validMax.toString());
      if (validMax !== filters.precioMax) {
        handleFilterChange('precioMax', validMax);
      }
    };

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Desde
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                $
              </span>
              <input
                type="text"
                value={tempPrecioMin}
                onChange={(e) => handleMinChange(e.target.value)}
                onBlur={handleMinBlur}
                className="w-full pl-6 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder={priceRange.min.toString()}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Hasta
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                $
              </span>
              <input
                type="text"
                value={tempPrecioMax}
                onChange={(e) => handleMaxChange(e.target.value)}
                onBlur={handleMaxBlur}
                className="w-full pl-6 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder={priceRange.max.toString()}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Mín: ${priceRange.min.toLocaleString()}</span>
          <span>Máx: ${priceRange.max.toLocaleString()}</span>
        </div>
      </div>
    );
  };

  // Componente CheckboxGroup
  const CheckboxGroup: React.FC<{
    options: string[];
    selectedValues: string[];
    onChange: (value: string) => void;
    maxVisible?: number;
  }> = ({ options, selectedValues, onChange, maxVisible = 5 }) => {
    const [showAll, setShowAll] = useState(false);
    const visibleOptions = showAll ? options : options.slice(0, maxVisible);
    
    return (
      <div className="space-y-2">
        {visibleOptions.map(option => (
          <label key={option} className="flex items-center cursor-pointer group">
            <input
              type="checkbox"
              checked={selectedValues.includes(option)}
              onChange={() => onChange(option)}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">
              {option}
            </span>
          </label>
        ))}
        {options.length > maxVisible && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            {showAll ? 'Ver menos' : `Ver todos (${options.length})`}
          </button>
        )}
      </div>
    );
  };

  // Componente Sidebar
  const Sidebar: React.FC = () => (
    <div className={`
      fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:relative lg:inset-0 lg:transform-none lg:shadow-none lg:bg-transparent
      ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="h-full overflow-y-auto p-6 lg:p-0">
        {/* Header mobile */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <h3 className="text-lg font-semibold text-gray-900">Filtros</h3>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filtros */}
        <div className="space-y-6">
          {/* Rango de Precios */}
          <FilterSection title="Precio">
            <PriceRangeFilter />
          </FilterSection>

          {/* Deportes */}
          {availableOptions.deportes.length > 0 && (
            <FilterSection title="Deportes">
              <CheckboxGroup
                options={availableOptions.deportes}
                selectedValues={filters.deportes}
                onChange={(value) => handleFilterChange('deportes', value, true)}
              />
            </FilterSection>
          )}

          {/* Marcas */}
          {availableOptions.marcas.length > 0 && (
            <FilterSection title="Marcas">
              <CheckboxGroup
                options={availableOptions.marcas}
                selectedValues={filters.marcas}
                onChange={(value) => handleFilterChange('marcas', value, true)}
              />
            </FilterSection>
          )}

          {/* Categorías */}
          {availableOptions.categorias.length > 0 && (
            <FilterSection title="Categorías">
              <CheckboxGroup
                options={availableOptions.categorias}
                selectedValues={filters.categorias}
                onChange={(value) => handleFilterChange('categorias', value, true)}
              />
            </FilterSection>
          )}

          {/* Colecciones */}
          {availableOptions.colecciones.length > 0 && (
            <FilterSection title="Colecciones">
              <CheckboxGroup
                options={availableOptions.colecciones}
                selectedValues={filters.colecciones}
                onChange={(value) => handleFilterChange('colecciones', value, true)}
              />
            </FilterSection>
          )}

          {/* Filtros adicionales */}
          <FilterSection title="Disponibilidad">
            <div className="space-y-3">
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.soloConStock}
                  onChange={(e) => handleFilterChange('soloConStock', e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">
                  Solo con stock
                </span>
              </label>
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.soloDestacados}
                  onChange={(e) => handleFilterChange('soloDestacados', e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900 flex items-center">
                  <Star className="w-4 h-4 mr-1" />
                  Solo destacados
                </span>
              </label>
            </div>
          </FilterSection>

          {/* Limpiar filtros */}
          <button
            onClick={clearFilters}
            className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  );

  // Overlay para mobile
  {isSidebarOpen && (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
      onClick={() => setIsSidebarOpen(false)}
    />
  )}

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 lg:px-8">
        <Breadcrumbs />
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-2">
            {pageTitle}
          </h1>
          <p className="text-gray-600">
            Descubrí nuestra selección de productos deportivos de alta calidad
          </p>
        </div>

        {/* Layout Principal */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-80 flex-shrink-0">
            <div className="hidden lg:block">
              <Sidebar />
            </div>
          </aside>

          {/* Contenido Principal */}
          <main className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Resultados y filtros móvil */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setIsSidebarOpen(true)}
                      className="lg:hidden flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Filtros
                    </button>
                    <span className="text-sm text-gray-600">
                      Mostrando {paginatedItems.length} de {sortedItems.length} resultados
                    </span>
                  </div>
                </div>

                {/* Ordenamiento y Vista */}
                <div className="flex items-center gap-3">
                  {/* Selector de vista - visible solo en mobile */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden sm:hidden">
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 transition-colors ${
                        viewMode === 'list'
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-100'
                      }`}
                      title="Vista lista"
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-gray-600 hover:bg-gray-100'
                      }`}
                      title="Vista grilla"
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-sm text-gray-600 whitespace-nowrap hidden sm:inline">Ordenar por:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    {SORT_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Filtros activos */}
              {(filters.deportes.length > 0 || filters.marcas.length > 0 || filters.categorias.length > 0 || 
                filters.colecciones.length > 0 || filters.soloConStock || filters.soloDestacados) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {filters.deportes.map(deporte => (
                      <span
                        key={deporte}
                        className="filter-chip inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-primary-100 text-primary-800 rounded-full"
                      >
                        {deporte}
                        <button
                          onClick={() => handleFilterChange('deportes', deporte, true)}
                          className="hover:bg-primary-200 rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                    {filters.marcas.map(marca => (
                      <span
                        key={marca}
                        className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full"
                      >
                        {marca}
                        <button
                          onClick={() => handleFilterChange('marcas', marca, true)}
                          className="hover:bg-blue-200 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                    {filters.categorias.map(categoria => (
                      <span
                        key={categoria}
                        className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full"
                      >
                        {categoria}
                        <button
                          onClick={() => handleFilterChange('categorias', categoria, true)}
                          className="hover:bg-purple-200 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                    {filters.colecciones.map(coleccion => (
                      <span
                        key={coleccion}
                        className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-pink-100 text-pink-800 rounded-full"
                      >
                        {coleccion}
                        <button
                          onClick={() => handleFilterChange('colecciones', coleccion, true)}
                          className="hover:bg-pink-200 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                    {filters.soloConStock && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                        <Package className="w-3 h-3" />
                        Con stock
                        <button
                          onClick={() => handleFilterChange('soloConStock', false)}
                          className="hover:bg-green-200 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                    {filters.soloDestacados && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                        <Star className="w-3 h-3" />
                        Destacados
                        <button
                          onClick={() => handleFilterChange('soloDestacados', false)}
                          className="hover:bg-yellow-200 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Loading State */}
            {(isLoading || isLoadingEquipment) && (
              <div className="flex items-center justify-center py-12">
                <Loader />
              </div>
            )}

            {/* Items Grid (Productos + Equipamientos mezclados) */}
            {!isLoading && !isLoadingEquipment && (
              <>
                {paginatedItems.length > 0 ? (
                  <>
                    {/* Vista lista para mobile */}
                    <div className={`sm:hidden mb-8 fade-in ${viewMode === 'list' ? 'block' : 'hidden'}`}>
                      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden divide-y divide-gray-100">
                        {paginatedItems.map(item => (
                          <div key={item.type === 'producto' ? `p-${item.data.id}` : `e-${item.data.id}`} className="filter-transition">
                            {item.type === 'producto' ? (
                              <ProductCard product={item.data} layout="list" />
                            ) : (
                              <EquipmentCard equipment={item.data} layout="list" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Vista grid para mobile (cuando se selecciona) */}
                    <div className={`sm:hidden mb-8 fade-in ${viewMode === 'grid' ? 'block' : 'hidden'}`}>
                      <div className="grid grid-cols-2 gap-3">
                        {paginatedItems.map(item => (
                          <div key={item.type === 'producto' ? `p-${item.data.id}` : `e-${item.data.id}`} className="filter-transition">
                            {item.type === 'producto' ? (
                              <ProductCard product={item.data} layout="grid" />
                            ) : (
                              <EquipmentCard equipment={item.data} layout="grid" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Vista grid para tablet/desktop (siempre grid) */}
                    <div className="hidden sm:block products-grid mb-8 fade-in">
                      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {paginatedItems.map(item => (
                          <div key={item.type === 'producto' ? `p-${item.data.id}` : `e-${item.data.id}`} className="filter-transition">
                            {item.type === 'producto' ? (
                              <ProductCard product={item.data} layout="grid" />
                            ) : (
                              <EquipmentCard equipment={item.data} layout="grid" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="mb-4">
                      <Package className="w-16 h-16 mx-auto text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      No se encontraron resultados
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Intentá ajustar los filtros o explorar otras categorías
                    </p>
                    <button
                      onClick={clearFilters}
                      className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      Limpiar filtros
                    </button>
                  </div>
                )}

                {/* Paginación */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Anterior
                    </button>
                    
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => {
                      // Mostrar solo algunas páginas alrededor de la actual
                      if (
                        page === 1 || 
                        page === totalPages || 
                        (page >= currentPage - 2 && page <= currentPage + 2)
                      ) {
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                              page === currentPage
                                ? 'bg-primary-600 text-white'
                                : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      } else if (
                        page === currentPage - 3 || 
                        page === currentPage + 3
                      ) {
                        return <span key={page} className="text-gray-400">...</span>;
                      }
                      return null;
                    })}

                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Siguiente
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Sidebar overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <div className="lg:hidden">
        <Sidebar />
      </div>
    </div>
  );
};