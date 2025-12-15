import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Loader2, ShoppingBag, Dumbbell } from 'lucide-react';
import { productService } from '../../services/productService';
import { EQUIPAMIENTO_PROFESIONAL } from '../../data/professionalEquipment';
import type { Producto } from '../../types/producto';
import type { EquipamientoProfesional } from '../../data/professionalEquipment';

interface SearchResult {
  type: 'producto' | 'equipamiento';
  id: string;
  nombre: string;
  imagen?: string;
  precio?: number;
  categoria?: string;
}

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onClose?: () => void;
  isMobile?: boolean;
}

// Cache simple para productos (evitar llamadas repetidas a la API)
let productosCache: Producto[] | null = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

export const SearchBar = ({ 
  placeholder = "Buscar productos...", 
  className = "",
  onClose,
  isMobile = false
}: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Cerrar resultados al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Buscar productos y equipamiento
  const performSearch = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }

    setIsLoading(true);
    const searchLower = searchQuery.toLowerCase();
    
    try {
      console.log('[SearchBar] Iniciando búsqueda para:', searchQuery);
      
      // Usar caché si está disponible y no ha expirado
      const now = Date.now();
      let productos: Producto[] = [];
      
      if (productosCache && (now - cacheTimestamp) < CACHE_DURATION) {
        console.log('[SearchBar] Usando caché de productos');
        productos = productosCache;
      } else {
        // Obtener todos los productos (la API no soporta búsqueda, filtramos localmente)
        console.log('[SearchBar] Obteniendo productos de la API');
        const productResponse = await productService.getProducts({
          limit: 100, // Obtener más productos para filtrar localmente
        });
        productos = productResponse.data || [];
        productosCache = productos;
        cacheTimestamp = now;
      }

      console.log('[SearchBar] Productos disponibles:', productos.length);

      // Filtrar productos localmente por el término de búsqueda
      const filteredProducts = productos.filter((producto: Producto) => {
        const nombre = producto.nombre?.toLowerCase() || '';
        const descripcion = producto.descripcion?.toLowerCase() || '';
        const marca = producto.marca?.nombre?.toLowerCase() || '';
        const categorias = producto.categorias?.map(c => c.nombre.toLowerCase()).join(' ') || '';
        
        return nombre.includes(searchLower) || 
               descripcion.includes(searchLower) || 
               marca.includes(searchLower) ||
               categorias.includes(searchLower);
      });

      const productResults: SearchResult[] = filteredProducts.slice(0, 5).map((producto: Producto) => ({
        type: 'producto' as const,
        id: String(producto.id),
        nombre: producto.nombre,
        imagen: producto.imagenes?.[0]?.url,
        precio: producto.precioDeDescuento || producto.precio,
        categoria: producto.categorias?.[0]?.nombre,
      }));

      console.log('[SearchBar] Productos encontrados después del filtrado:', productResults.length);

      // Buscar en equipamiento profesional (local)
      const equipmentResults: SearchResult[] = EQUIPAMIENTO_PROFESIONAL
        .filter(equip => 
          equip.nombre.toLowerCase().includes(searchLower) ||
          equip.descripcion.toLowerCase().includes(searchLower) ||
          equip.categoria.toLowerCase().includes(searchLower)
        )
        .slice(0, 3)
        .map((equip: EquipamientoProfesional) => ({
          type: 'equipamiento' as const,
          id: String(equip.id),
          nombre: equip.nombre,
          imagen: equip.imagenes?.[0],
          categoria: equip.categoria === 'jirafas' ? 'Jirafas Profesionales' : 'Tableros y Marcadores',
        }));

      console.log('[SearchBar] Equipamiento encontrado:', equipmentResults.length);

      const allResults = [...productResults, ...equipmentResults];
      console.log('[SearchBar] Total resultados:', allResults.length);
      
      setResults(allResults);
      setShowResults(true);
    } catch (error) {
      console.error('[SearchBar] Error en búsqueda:', error);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounce de la búsqueda
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query, performSearch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleResultClick = (result: SearchResult) => {
    setShowResults(false);
    setQuery('');
    onClose?.();
    
    if (result.type === 'producto') {
      navigate(`/producto/${result.id}`);
    } else {
      navigate(`/equipamiento-profesional/${result.id}`);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim().length >= 2) {
      setShowResults(false);
      onClose?.();
      navigate(`/productos?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    inputRef.current?.focus();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <form onSubmit={handleSearchSubmit} className="flex w-full">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={() => results.length > 0 && setShowResults(true)}
            placeholder={placeholder}
            className={`w-full px-4 pr-10 border border-secondary-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              isMobile 
                ? 'py-2 rounded-l-lg' 
                : 'py-3 rounded-l-lg'
            }`}
          />
          <div className="absolute right-0 top-0 h-full flex items-center pr-3">
            {isLoading ? (
              <Loader2 size={18} className="text-secondary-400 animate-spin" />
            ) : query.length > 0 ? (
              <button
                type="button"
                onClick={clearSearch}
                className="text-secondary-400 hover:text-secondary-600 transition-colors"
              >
                <X size={18} />
              </button>
            ) : (
              <Search size={18} className="text-secondary-400" />
            )}
          </div>
        </div>
        <button
          type="submit"
          className={`bg-primary-500 hover:bg-primary-600 text-white font-semibold flex items-center justify-center transition-colors ${
            isMobile 
              ? 'px-4 py-2 rounded-r-lg' 
              : 'px-6 py-3 rounded-r-lg'
          }`}
        >
          {isMobile ? <Search size={18} /> : 'Buscar'}
        </button>
      </form>

      {/* Dropdown de resultados */}
      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-secondary-200 z-50 max-h-96 overflow-y-auto">
          {/* Productos */}
          {results.filter(r => r.type === 'producto').length > 0 && (
            <div>
              <div className="px-4 py-2 bg-secondary-50 text-sm font-semibold text-secondary-600 flex items-center gap-2">
                <ShoppingBag size={14} />
                Productos
              </div>
              {results
                .filter(r => r.type === 'producto')
                .map((result) => (
                  <button
                    key={`producto-${result.id}`}
                    onClick={() => handleResultClick(result)}
                    className="w-full px-4 py-3 hover:bg-primary-50 transition-colors flex items-center gap-3 text-left border-b border-secondary-100 last:border-b-0"
                  >
                    {result.imagen ? (
                      <img
                        src={result.imagen}
                        alt={result.nombre}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-secondary-100 rounded-md flex items-center justify-center">
                        <ShoppingBag size={20} className="text-secondary-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-secondary-900 truncate">
                        {result.nombre}
                      </div>
                      <div className="text-sm text-secondary-500">
                        {result.categoria}
                      </div>
                    </div>
                    {result.precio && (
                      <div className="text-primary-600 font-semibold">
                        {formatPrice(result.precio)}
                      </div>
                    )}
                  </button>
                ))}
            </div>
          )}

          {/* Equipamiento Profesional */}
          {results.filter(r => r.type === 'equipamiento').length > 0 && (
            <div>
              <div className="px-4 py-2 bg-secondary-50 text-sm font-semibold text-secondary-600 flex items-center gap-2">
                <Dumbbell size={14} />
                Equipamiento Profesional
              </div>
              {results
                .filter(r => r.type === 'equipamiento')
                .map((result) => (
                  <button
                    key={`equipamiento-${result.id}`}
                    onClick={() => handleResultClick(result)}
                    className="w-full px-4 py-3 hover:bg-primary-50 transition-colors flex items-center gap-3 text-left border-b border-secondary-100 last:border-b-0"
                  >
                    {result.imagen ? (
                      <img
                        src={result.imagen}
                        alt={result.nombre}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-secondary-100 rounded-md flex items-center justify-center">
                        <Dumbbell size={20} className="text-secondary-400" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-secondary-900 truncate">
                        {result.nombre}
                      </div>
                      <div className="text-sm text-secondary-500">
                        {result.categoria}
                      </div>
                    </div>
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                      Cotizar
                    </span>
                  </button>
                ))}
            </div>
          )}

          {/* Ver todos los resultados */}
          {query.length >= 2 && (
            <button
              onClick={handleSearchSubmit}
              className="w-full px-4 py-3 text-center text-primary-600 hover:bg-primary-50 font-medium transition-colors border-t border-secondary-200"
            >
              Ver todos los resultados para "{query}"
            </button>
          )}
        </div>
      )}

      {/* Sin resultados */}
      {showResults && query.length >= 2 && results.length === 0 && !isLoading && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-secondary-200 z-50 p-4 text-center text-secondary-500">
          No se encontraron resultados para "{query}"
        </div>
      )}
    </div>
  );
};
