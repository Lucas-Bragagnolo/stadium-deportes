import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { CarritoProvider } from './context/CarritoContext';
import { Layout } from './components/layout/Layout';
import { PageTransition } from './components/layout/PageTransition';
import { PageLoading } from './components/ui/Loading';
import ScrollToTop from './components/layout/ScrollToTop';
import DebugAPI from './components/debug/DebugAPI';

// Lazy loading de páginas para code-splitting
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const ProfessionalEquipmentPage = lazy(() => import('./pages/ProfessionalEquipmentPage').then(m => ({ default: m.ProfessionalEquipmentPage })));
const ProfessionalEquipmentDetailPage = lazy(() => import('./pages/ProfessionalEquipmentDetailPage').then(m => ({ default: m.ProfessionalEquipmentDetailPage })));
const ProfessionalFlooring = lazy(() => import('./pages/ProfessionalFlooring').then(m => ({ default: m.ProfessionalFlooring })));
const TablerosMarcadores = lazy(() => import('./pages/TablerosMarcadores').then(m => ({ default: m.TablerosMarcadores })));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail').then(m => ({ default: m.ProjectDetail })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const Tienda = lazy(() => import('./pages/Tienda').then(m => ({ default: m.Tienda })));
const Carrito = lazy(() => import('./pages/Carrito').then(m => ({ default: m.Carrito })));
const Checkout = lazy(() => import('./pages/Checkout').then(m => ({ default: m.Checkout })));
const ConfirmacionPedido = lazy(() => import('./pages/ConfirmacionPedido').then(m => ({ default: m.ConfirmacionPedido })));
const Servicios = lazy(() => import('./pages/Servicios').then(m => ({ default: m.Servicios })));
const Novedades = lazy(() => import('./pages/Novedades').then(m => ({ default: m.Novedades })));
const NovedadDetalle = lazy(() => import('./pages/NovedadDetalle').then(m => ({ default: m.NovedadDetalle })));


function App() {
  return (
    <QueryProvider>
      <CarritoProvider>
        <Router basename="/stadium-deportes">
          <ScrollToTop />
          <Suspense fallback={<PageLoading />}>
            <Routes>
              {/* Ruta de debug para API */}
              <Route path="/debug-api" element={<DebugAPI />} />
              
              {/* Rutas sin Layout (Checkout y Confirmación) */}
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmacion-pedido" element={<ConfirmacionPedido />} />
              
              {/* Rutas con Layout (Header + Footer) */}
              <Route path="/*" element={
                <Layout>
                  <PageTransition>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/producto/:id" element={<ProductDetailPage />} />
                      <Route path="/equipamiento-profesional" element={<ProfessionalEquipmentPage />} />
                      <Route path="/equipamiento-profesional/:id" element={<ProfessionalEquipmentDetailPage />} />
                      <Route path="/pisos-deportivos" element={<ProfessionalFlooring />} />
                      <Route path="/tableros-marcadores" element={<TablerosMarcadores />} />
                      <Route path="/proyecto/:slug" element={<ProjectDetail />} />
                      <Route path="/servicios" element={<Servicios />} />
                      <Route path="/novedades" element={<Novedades />} />
                      <Route path="/novedades/:slug" element={<NovedadDetalle />} />
                      <Route path="/nosotros" element={<div className="p-8">Página en construcción</div>} />
                      <Route path="/contacto" element={<div className="p-8">Página en construcción</div>} />
                      <Route path="/productos" element={<Tienda />} />
                      <Route path="/productos/:deporte" element={<Tienda />} />
                      <Route path="/productos/marca/:marca" element={<Tienda />} />
                      <Route path="/carrito" element={<Carrito />} />
                      <Route path="*" element={<div className="p-8 text-center">
                        <h1 className="text-2xl font-bold mb-4">Página no encontrada</h1>
                        <p>La página que buscas no existe.</p>
                      </div>} />
                    </Routes>
                  </PageTransition>
                </Layout>
              } />
            </Routes>
          </Suspense>
        </Router>
      </CarritoProvider>
    </QueryProvider>
  );
}

export default App;