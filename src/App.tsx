import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { ProfessionalEquipmentPage } from './pages/ProfessionalEquipmentPage';
import { ProfessionalEquipmentDetailPage } from './pages/ProfessionalEquipmentDetailPage';
import { ProfessionalFlooring } from './pages/ProfessionalFlooring';

import ScrollToTop from './components/layout/ScrollToTop';


function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <Router basename="/stadium-deportes">
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/productos" element={<ProductsPage />} />
              <Route path="/productos/:category" element={<ProductsPage />} />
              <Route path="/producto/:id" element={<ProductDetailPage />} />
              <Route path="/equipamiento-profesional" element={<ProfessionalEquipmentPage />} />
              <Route path="/equipamiento-profesional/:id" element={<ProfessionalEquipmentDetailPage />} />
              <Route path="/pisos-deportivos" element={<ProfessionalFlooring />} />
              <Route path="/carrito" element={<CartPage />} />
              <Route path="/nosotros" element={<div className="p-8">Página en construcción</div>} />
              <Route path="/contacto" element={<div className="p-8">Página en construcción</div>} />
              <Route path="*" element={<div className="p-8 text-center">
                <h1 className="text-2xl font-bold mb-4">Página no encontrada</h1>
                <p>La página que buscas no existe.</p>
              </div>} />
            </Routes>
          </Layout>
        </Router>
      </AuthProvider>
    </QueryProvider>
  );
}

export default App;