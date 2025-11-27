# API Services - Stadium Deportes

Esta documentación describe cómo usar los servicios de API para interactuar con el backend de productos.

## Estructura de Archivos

```
src/
├── services/
│   ├── index.ts              # Exportaciones centrales
│   ├── apiClient.ts          # Cliente HTTP base
│   ├── mockAdapter.ts        # Simulador para desarrollo
│   ├── productService.ts     # Servicio de productos
│   ├── categoryService.ts    # Servicio de categorías
│   ├── brandService.ts       # Servicio de marcas
│   ├── collectionService.ts  # Servicio de colecciones
│   └── deporteService.ts     # Servicio de deportes
├── hooks/
│   ├── index.ts              # Exportaciones centrales
│   ├── useProducts.ts        # Hook para lista de productos
│   ├── useProductDetail.ts   # Hook para detalle de producto
│   ├── useProductSearch.ts   # Hook para búsqueda
│   ├── useCategories.ts      # Hook para categorías
│   ├── useBrands.ts          # Hook para marcas
│   ├── useCollections.ts     # Hook para colecciones
│   └── useDeportes.ts        # Hook para deportes
└── types/
    └── api.ts                # Tipos para la API
```

## Configuración

### Variables de Entorno

```env
# URL del backend
VITE_BACKEND_API_URL=http://localhost:3001/api/v1

# Timeout para requests (ms)
VITE_BACKEND_TIMEOUT=30000

# Usar datos mock (true para desarrollo sin backend)
VITE_USE_MOCK_DATA=true

# Logs de debug
VITE_ENABLE_DEBUG_LOGS=true
```

## Uso de Hooks

### Lista de Productos

```tsx
import { useProducts } from '@/hooks';

function ProductList() {
  const { data, isLoading, error } = useProducts({
    params: {
      page: 1,
      limit: 12,
      sortBy: 'precio',
      sortOrder: 'asc',
      categorias: ['zapatillas'],
      precioMin: 10000,
      precioMax: 50000,
      soloConStock: true,
    }
  });

  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;

  return (
    <div>
      {data?.data.map(producto => (
        <ProductCard key={producto.id} producto={producto} />
      ))}
      <Pagination 
        currentPage={data?.pagination.currentPage}
        totalPages={data?.pagination.totalPages}
      />
    </div>
  );
}
```

### Scroll Infinito

```tsx
import { useInfiniteProducts } from '@/hooks';

function InfiniteProductList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProducts({
    params: { limit: 12 }
  });

  const allProducts = data?.pages.flatMap(page => page.data) || [];

  return (
    <div>
      {allProducts.map(producto => (
        <ProductCard key={producto.id} producto={producto} />
      ))}
      {hasNextPage && (
        <button onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? 'Cargando...' : 'Cargar más'}
        </button>
      )}
    </div>
  );
}
```

### Detalle de Producto

```tsx
import { useProductDetail, useRelatedProducts } from '@/hooks';

function ProductDetail({ productId }: { productId: string }) {
  const { data, isLoading } = useProductDetail(productId);
  const { data: related } = useRelatedProducts(productId, 4);

  if (isLoading) return <Loading />;

  return (
    <div>
      <h1>{data?.data.nombre}</h1>
      <p>${data?.data.precio}</p>
      
      <h2>Productos Relacionados</h2>
      {related?.map(p => <ProductCard key={p.id} producto={p} />)}
    </div>
  );
}
```

### Búsqueda con Autocomplete

```tsx
import { useSearchBar } from '@/hooks';

function SearchBar() {
  const {
    query,
    setQuery,
    isOpen,
    handleClear,
    searchResults,
    suggestions,
    isLoading,
  } = useSearchBar();

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar productos..."
      />
      
      {isOpen && (
        <div className="search-dropdown">
          {isLoading && <Spinner />}
          
          {suggestions.data?.suggestions.map(sug => (
            <div key={sug.text}>{sug.text} ({sug.type})</div>
          ))}
          
          {searchResults.data?.data.map(producto => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>
      )}
    </div>
  );
}
```

### Productos por Categoría/Marca/Deporte

```tsx
import { 
  useProductsByCategory, 
  useProductsByBrand, 
  useProductsByDeporte 
} from '@/hooks';

// Por categoría
const { data } = useProductsByCategory('zapatillas');

// Por marca
const { data } = useProductsByBrand('nike');

// Por deporte
const { data } = useProductsByDeporte('futbol');
```

### Categorías, Marcas y Colecciones

```tsx
import { useCategories, useBrands, useCollections } from '@/hooks';

function Filters() {
  const { data: categories } = useCategories();
  const { data: brands } = useBrands();
  const { data: collections } = useCollections();

  return (
    <aside>
      <h3>Categorías</h3>
      {categories?.data.map(cat => (
        <label key={cat.id}>
          <input type="checkbox" value={cat.slug} />
          {cat.nombre}
        </label>
      ))}
      
      {/* Similar para marcas y colecciones */}
    </aside>
  );
}
```

## Uso Directo de Servicios

Si necesitas usar los servicios directamente sin React Query:

```tsx
import { productService, categoryService } from '@/services';

// Obtener productos
const products = await productService.getProducts({
  page: 1,
  limit: 10,
  categorias: ['pelotas'],
});

// Buscar
const results = await productService.searchProducts('nike', {
  limit: 20,
});

// Obtener categorías
const categories = await categoryService.getCategories();
```

## Modo Mock (Desarrollo)

Cuando `VITE_USE_MOCK_DATA=true`, los servicios usan datos del archivo `productosMock.ts` en lugar de llamar al backend real.

Esto permite:
- Desarrollar el frontend sin backend
- Probar diferentes escenarios
- Trabajar offline

Para desactivar el mock y usar el backend real:
```env
VITE_USE_MOCK_DATA=false
```

## Manejo de Errores

```tsx
import { ApiRequestError } from '@/services';

try {
  const product = await productService.getProductById('123');
} catch (error) {
  if (error instanceof ApiRequestError) {
    console.log('Status:', error.status);
    console.log('Message:', error.message);
    console.log('Code:', error.code);
  }
}
```

## Query Keys

Los query keys están centralizados para facilitar la invalidación de cache:

```tsx
import { queryKeys } from '@/types/api';
import { useQueryClient } from '@tanstack/react-query';

const queryClient = useQueryClient();

// Invalidar todos los productos
queryClient.invalidateQueries({ queryKey: queryKeys.products.all });

// Invalidar solo la lista
queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() });

// Invalidar un producto específico
queryClient.invalidateQueries({ queryKey: queryKeys.products.detail('123') });
```

## Endpoints del Backend Esperados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/products` | Lista de productos con filtros |
| GET | `/products/:id` | Detalle de producto por ID |
| GET | `/products/slug/:slug` | Detalle de producto por slug |
| GET | `/products/search` | Búsqueda de productos |
| GET | `/products/suggestions` | Sugerencias de búsqueda |
| GET | `/products/featured` | Productos destacados |
| GET | `/products/category/:slug` | Productos por categoría |
| GET | `/products/brand/:slug` | Productos por marca |
| GET | `/products/deporte/:name` | Productos por deporte |
| GET | `/products/collection/:slug` | Productos por colección |
| GET | `/products/:id/related` | Productos relacionados |
| GET | `/categories` | Lista de categorías |
| GET | `/brands` | Lista de marcas |
| GET | `/collections` | Lista de colecciones |
| GET | `/deportes` | Lista de deportes |
