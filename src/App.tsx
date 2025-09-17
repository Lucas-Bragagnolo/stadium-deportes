import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';

// Páginas (por ahora placeholders)
const ProductsPage = () => (
  <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold mb-8">Productos</h1>
    <p>Catálogo de productos en construcción...</p>
  </div>
);

const QuotePage = () => (
  <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold mb-8">Cotizaciones</h1>
    <p>Formulario de cotizaciones en construcción...</p>
  </div>
);

const CartPage = () => (
  <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold mb-8">Carrito de Compras</h1>
    <p>Carrito en construcción...</p>
  </div>
);

function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/productos" element={<ProductsPage />} />
              <Route path="/productos/:category" element={<ProductsPage />} />
              <Route path="/cotizaciones" element={<QuotePage />} />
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