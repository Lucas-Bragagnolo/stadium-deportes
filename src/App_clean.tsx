import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';

// Componente de prueba de Tailwind
const TailwindTest = () => (
  <div className="p-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
    <h1 className="text-4xl font-bold mb-4">🎨 Tailwind CSS Test</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-red-500 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold">Rojo</h2>
      </div>
      <div className="bg-green-500 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold">Verde</h2>
      </div>
      <div className="bg-yellow-500 p-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold">Amarillo</h2>
      </div>
    </div>
    <button className="mt-4 bg-white text-black px-6 py-2 rounded hover:bg-gray-200 transition-colors">
      Botón de Prueba
    </button>
  </div>
);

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
              <Route path="/" element={<TailwindTest />} />
              <Route path="/home" element={<Home />} />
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