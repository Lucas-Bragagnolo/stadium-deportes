import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import type { ReactNode } from 'react';

// Configuración del QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Tiempo de vida de los datos en cache (5 minutos)
      staleTime: 5 * 60 * 1000,
      
      // Tiempo antes de que los datos sean eliminados del cache (10 minutos)
      gcTime: 10 * 60 * 1000,
      
      // Reintentos en caso de error
      retry: (failureCount, error: any) => {
        // No reintentar para errores 4xx
        if (error?.status >= 400 && error?.status < 500) {
          return false;
        }
        // Máximo 3 reintentos para otros errores
        return failureCount < 3;
      },
      
      // Intervalo entre reintentos (exponencial backoff)
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      
      // No refetch automático en foco de ventana en desarrollo
      refetchOnWindowFocus: import.meta.env.PROD,
      
      // Refetch cuando se reconecta a internet
      refetchOnReconnect: true
    },
    mutations: {
      // Reintentos para mutaciones
      retry: 1,
      
      // Timeout para mutaciones (30 segundos)
      networkMode: 'always'
    }
  }
});

interface QueryProviderProps {
  children: ReactNode;
}

export const QueryProvider = ({ children }: QueryProviderProps) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Mostrar DevTools solo en desarrollo */}
      {import.meta.env.DEV && (
        <ReactQueryDevtools 
          initialIsOpen={false}
        />
      )}
    </QueryClientProvider>
  );
};

export { queryClient };