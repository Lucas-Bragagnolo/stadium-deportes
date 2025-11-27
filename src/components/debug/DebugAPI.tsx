/**
 * Componente de debug para probar la API
 */
import { useState } from 'react';

export const DebugAPI = () => {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testAPI = async () => {
    setLoading(true);
    setResult('Llamando a la API...\n');

    const url = 'https://stadium.planbsistemas.com.ar/api/productos-formato.php';
    
    try {
      setResult(prev => prev + `\nURL: ${url}\n`);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      setResult(prev => prev + `\nStatus: ${response.status}\n`);
      setResult(prev => prev + `Headers: ${JSON.stringify(Object.fromEntries(response.headers.entries()), null, 2)}\n`);

      if (response.ok) {
        const data = await response.json();
        setResult(prev => prev + `\n✅ SUCCESS!\n`);
        setResult(prev => prev + `Productos: ${data.data?.length || 0}\n`);
        setResult(prev => prev + `Paginación: ${JSON.stringify(data.pagination, null, 2)}\n`);
        setResult(prev => prev + `\nPrimer producto: ${JSON.stringify(data.data?.[0], null, 2)}\n`);
      } else {
        const text = await response.text();
        setResult(prev => prev + `\n❌ ERROR ${response.status}\n`);
        setResult(prev => prev + `Body: ${text}\n`);
      }
    } catch (error) {
      setResult(prev => prev + `\n❌ FETCH ERROR:\n`);
      setResult(prev => prev + `${error instanceof Error ? error.message : String(error)}\n`);
      
      // Si es error de CORS, dar más info
      if (error instanceof TypeError && error.message.includes('fetch')) {
        setResult(prev => prev + `\n⚠️ Posible error de CORS - El servidor no permite peticiones desde localhost\n`);
      }
    } finally {
      setLoading(false);
    }
  };

  const testWithProxy = async () => {
    setLoading(true);
    setResult('Probando con proxy de Vite...\n');

    // Esto usaría el proxy configurado en vite.config.ts
    const url = '/api/productos-formato.php';
    
    try {
      setResult(prev => prev + `\nURL (proxy): ${url}\n`);
      
      const response = await fetch(url);
      setResult(prev => prev + `\nStatus: ${response.status}\n`);

      if (response.ok) {
        const data = await response.json();
        setResult(prev => prev + `\n✅ SUCCESS con proxy!\n`);
        setResult(prev => prev + `Productos: ${data.data?.length || 0}\n`);
      } else {
        setResult(prev => prev + `\n❌ ERROR ${response.status}\n`);
      }
    } catch (error) {
      setResult(prev => prev + `\n❌ ERROR: ${error instanceof Error ? error.message : String(error)}\n`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      background: '#1a1a1a', 
      color: '#fff', 
      fontFamily: 'monospace',
      margin: '20px',
      borderRadius: '8px'
    }}>
      <h2>🔧 Debug API</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={testAPI} 
          disabled={loading}
          style={{ 
            padding: '10px 20px', 
            marginRight: '10px',
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Cargando...' : 'Probar API Directa'}
        </button>
        
        <button 
          onClick={testWithProxy} 
          disabled={loading}
          style={{ 
            padding: '10px 20px',
            background: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Cargando...' : 'Probar con Proxy'}
        </button>
      </div>

      <pre style={{ 
        background: '#000', 
        padding: '15px', 
        borderRadius: '4px',
        overflow: 'auto',
        maxHeight: '500px',
        whiteSpace: 'pre-wrap'
      }}>
        {result || 'Presiona un botón para probar la API...'}
      </pre>
    </div>
  );
};

export default DebugAPI;
