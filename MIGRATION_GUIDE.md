# Guía de Migración: Mercado Libre → Backend Propio

## 📋 Resumen

Esta migración permite que tu aplicación React obtenga datos desde:
- **Mock Data**: Para desarrollo sin dependencias externas
- **Backend Propio**: Tu API personalizada (cuando esté lista)
- **Mercado Libre**: Como fallback o para comparación

## 🚀 Configuración Rápida

### 1. Variables de Entorno

Copia `.env.example` a `.env` y configura:

```bash
# Modo de desarrollo
VITE_DATA_SOURCE=mock  # 'mock' | 'backend' | 'mercadolibre'

# URLs
VITE_BACKEND_API_URL=http://localhost:3001/api/v1
VITE_ML_API_URL=https://api.mercadolibre.com

# Feature flags (migración progresiva)
VITE_ENABLE_BACKEND_PRODUCTS=false
VITE_ENABLE_BACKEND_CATEGORIES=false
VITE_ENABLE_BACKEND_SEARCH=false

# Desarrollo
VITE_USE_MOCK_DATA=true
VITE_ENABLE_DEBUG_LOGS=true
```

### 2. Modos de Operación

#### Modo Mock (Recomendado para desarrollo)
```bash
VITE_DATA_SOURCE=mock
```
- Usa datos de prueba locales
- Sin dependencias externas
- Respuestas instantáneas
- Perfecto para desarrollo del frontend

#### Modo Backend
```bash
VITE_DATA_SOURCE=backend
```
- Conecta directamente a tu backend
- Con fallback a ML si falla
- Para testing de integración

#### Modo Mercado Libre
```bash
VITE_DATA_SOURCE=mercadolibre
```
- Comportamiento original
- Para comparación o rollback

## 📁 Archivos Modificados

### Nuevos Archivos
- `src/config/app.ts` - Configuración centralizada
- `src/services/api.ts` - Service layer principal
- `src/services/backend.ts` - Cliente para tu backend
- `src/services/mock.ts` - Datos de prueba

### Archivos Actualizados
- `src/hooks/useProducts.ts` - Usa nuevo service layer
- `src/hooks/useMercadoLibre.ts` - Usa nuevo service layer
- `src/utils/constants.ts` - Configuración dinámica
- `src/types/index.ts` - Tipos extendidos para backend
- `.env.example` - Variables de entorno extendidas

### Archivos Sin Cambios
- `src/services/mercadolibre.ts` - Mantiene funcionalidad original
- Todos los componentes React
- Toda la lógica de UI

## 🔧 API Endpoints Esperados del Backend

Tu backend debería exponer estos endpoints:

```
GET  /api/v1/products                    # Búsqueda de productos
GET  /api/v1/products/:id               # Detalle de producto
POST /api/v1/products/batch             # Múltiples productos
GET  /api/v1/products/:id/description   # Descripción
GET  /api/v1/products/featured          # Productos destacados
GET  /api/v1/products/:id/related       # Productos relacionados

GET  /api/v1/categories                 # Lista de categorías
GET  /api/v1/categories/:id             # Detalle de categoría

GET  /api/v1/search/suggestions         # Sugerencias de búsqueda

GET  /api/v1/health                     # Health check
```

### Formato de Respuesta Esperado

Los endpoints deben devolver datos en formato compatible con Mercado Libre:

```typescript
// GET /products
{
  "site_id": "MLA",
  "paging": {
    "total": 150,
    "offset": 0,
    "limit": 50
  },
  "results": [/* productos */],
  "filters": [],
  "available_filters": []
}

// GET /products/:id
{
  "id": "product123",
  "title": "Producto",
  "price": 1000,
  "currency_id": "ARS",
  // ... resto de campos como ML
}
```

## 🔄 Migración Progresiva

Puedes migrar funcionalidades gradualmente usando feature flags:

```bash
# Migrar solo productos
VITE_ENABLE_BACKEND_PRODUCTS=true
VITE_ENABLE_BACKEND_CATEGORIES=false

# Migrar búsqueda
VITE_ENABLE_BACKEND_SEARCH=true

# Migrar productos destacados
VITE_ENABLE_BACKEND_FEATURED=true
```

## 🧪 Testing

### 1. Verificar Mock Data
```bash
VITE_DATA_SOURCE=mock
npm run dev
```
Debería mostrar productos de prueba.

### 2. Testing del Backend
```bash
VITE_DATA_SOURCE=backend
VITE_BACKEND_API_URL=http://tu-backend.com/api/v1
npm run dev
```

### 3. Health Check
La app expone un health check en el service layer:
```javascript
import { healthCheck } from '../services/api';
const status = await healthCheck();
```

## 🐛 Troubleshooting

### Backend no responde
- Verifica `VITE_BACKEND_API_URL`
- Revisa la consola para logs de debug
- El sistema automáticamente hace fallback a ML

### Datos incorrectos
- Verifica que tu backend devuelva el formato correcto
- Usa `VITE_ENABLE_DEBUG_LOGS=true` para ver requests/responses

### Performance
- Los mocks tienen delay simulado (500ms)
- Ajusta cache time en `VITE_CACHE_TIME`

## 📝 Logging

Habilita logs detallados:
```bash
VITE_ENABLE_DEBUG_LOGS=true
```

Verás en consola:
- Requests y responses
- Qué servicio se está usando
- Errores y fallbacks
- Tiempos de respuesta

## 🔐 Seguridad

- Las variables de entorno no incluyen secrets del backend
- Mantén las credenciales de ML para fallback
- El frontend solo ve URLs públicas

## 🎯 Próximos Pasos

1. **Desarrolla tu backend** con los endpoints especificados
2. **Testa gradualmente** habilitando feature flags
3. **Migra progresivamente** cada funcionalidad
4. **Monitorea** performance y errores
5. **Limpia** código de ML cuando esté todo migrado

## 💡 Tips

- Usa modo mock para desarrollo rápido del frontend
- Implementa tu backend copiando la estructura de respuesta de ML
- Mantén ML como fallback durante la transición
- Usa feature flags para testing A/B
- Monitorea los logs para detectar problemas temprano