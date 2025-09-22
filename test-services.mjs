/**
 * Script de testing para verificar que el nuevo sistema funciona
 * Ejecutar con: npm run test:services
 */

import { 
  searchProducts, 
  getProduct, 
  getCategories, 
  getFeaturedProducts, 
  healthCheck 
} from '../src/services/api.js';

async function testServices() {
  console.log('🧪 Iniciando tests del sistema de servicios...\n');

  try {
    // Test 1: Health Check
    console.log('1. 🔍 Testing Health Check...');
    const health = await healthCheck();
    console.log('✅ Health Check:', health);

    // Test 2: Búsqueda de productos
    console.log('\n2. 🔍 Testing búsqueda de productos...');
    const searchResult = await searchProducts({ q: 'basquet', limit: 3 });
    console.log(`✅ Encontrados ${searchResult.results.length} productos`);
    console.log(`   Total disponible: ${searchResult.paging.total}`);

    // Test 3: Detalle de producto
    if (searchResult.results.length > 0) {
      console.log('\n3. 🔍 Testing detalle de producto...');
      const product = await getProduct(searchResult.results[0].id);
      console.log(`✅ Producto: ${product.title} - $${product.price}`);
    }

    // Test 4: Categorías
    console.log('\n4. 🔍 Testing categorías...');
    const categories = await getCategories();
    console.log(`✅ Encontradas ${categories.length} categorías`);

    // Test 5: Productos destacados
    console.log('\n5. 🔍 Testing productos destacados...');
    const featured = await getFeaturedProducts(3);
    console.log(`✅ Encontrados ${featured.length} productos destacados`);

    console.log('\n🎉 ¡Todos los tests pasaron correctamente!');
    console.log('\n📊 Resumen:');
    console.log(`   - Servicio activo: ${health.service}`);
    console.log(`   - Productos disponibles: ${searchResult.paging.total}`);
    console.log(`   - Categorías disponibles: ${categories.length}`);
    console.log(`   - Productos destacados: ${featured.length}`);

  } catch (error) {
    console.error('❌ Error en los tests:', error.message);
    process.exit(1);
  }
}

// Ejecutar tests
testServices();