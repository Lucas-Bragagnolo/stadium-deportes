import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { MLUser } from '../types';
import { authService } from '../services/auth';
import { useGlobalStore } from '../store/globalStore';

interface AuthContextType {
  user: MLUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
  handleAuthCallback: (code: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<MLUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const { setUser: setGlobalUser, addNotification } = useGlobalStore();

  // Verificar autenticación al cargar la aplicación
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);
      
      // Verificar si hay un usuario guardado y tokens válidos
      const storedUser = authService.getStoredUser();
      const isAuth = authService.isAuthenticated();
      
      if (storedUser && isAuth) {
        // Intentar obtener información actualizada del usuario
        try {
          const freshUserInfo = await authService.getUserInfo();
          setUser(freshUserInfo);
          setGlobalUser(freshUserInfo);
          setIsAuthenticated(true);
        } catch (error) {
          // Si falla, usar la información guardada
          console.warn('No se pudo actualizar la información del usuario:', error);
          setUser(storedUser);
          setGlobalUser(storedUser);
          setIsAuthenticated(isAuth);
        }
      } else {
        // No hay autenticación válida
        setUser(null);
        setGlobalUser(null);
        setIsAuthenticated(false);
        authService.clearTokens();
      }
    } catch (error) {
      console.error('Error verificando estado de autenticación:', error);
      setUser(null);
      setGlobalUser(null);
      setIsAuthenticated(false);
      authService.clearTokens();
    } finally {
      setIsLoading(false);
    }
  };

  const login = () => {
    try {
      authService.startAuthentication();
    } catch (error) {
      console.error('Error iniciando autenticación:', error);
      addNotification({
        type: 'error',
        title: 'Error de autenticación',
        message: 'No se pudo iniciar el proceso de autenticación'
      });
    }
  };

  const logout = () => {
    try {
      authService.logout();
      setUser(null);
      setGlobalUser(null);
      setIsAuthenticated(false);
      
      addNotification({
        type: 'success',
        title: 'Sesión cerrada',
        message: 'Has cerrado sesión exitosamente'
      });
    } catch (error) {
      console.error('Error cerrando sesión:', error);
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'Hubo un problema al cerrar la sesión'
      });
    }
  };

  const handleAuthCallback = async (code: string) => {
    try {
      setIsLoading(true);
      
      const userData = await authService.handleAuthCallback(code);
      
      setUser(userData);
      setGlobalUser(userData);
      setIsAuthenticated(true);
      
      addNotification({
        type: 'success',
        title: '¡Bienvenido!',
        message: `Has iniciado sesión como ${userData.first_name || userData.nickname}`
      });
    } catch (error) {
      console.error('Error en callback de autenticación:', error);
      
      addNotification({
        type: 'error',
        title: 'Error de autenticación',
        message: 'No se pudo completar el proceso de autenticación'
      });
      
      // Limpiar cualquier dato parcial
      setUser(null);
      setGlobalUser(null);
      setIsAuthenticated(false);
      authService.clearTokens();
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    handleAuthCallback
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook para usar el contexto de autenticación
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  
  return context;
};

/**
 * Hook para verificar si el usuario tiene permisos específicos
 */
export const usePermissions = () => {
  const { user, isAuthenticated } = useAuth();
  
  return {
    canAccessDashboard: isAuthenticated && !!user,
    canMakePurchases: isAuthenticated && !!user,
    canAccessPremiumFeatures: isAuthenticated && !!user,
    hasValidAccount: isAuthenticated && !!user?.email
  };
};

/**
 * HOC para proteger rutas que requieren autenticación
 */
export const withAuth = <P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> => {
  return (props: P) => {
    const { isAuthenticated, isLoading } = useAuth();
    
    if (isLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
        </div>
      );
    }
    
    if (!isAuthenticated) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Acceso restringido</h2>
            <p className="mb-6">Necesitas iniciar sesión para acceder a esta página.</p>
            <button 
              onClick={() => window.location.href = '/login'}
              className="btn-primary"
            >
              Iniciar Sesión
            </button>
          </div>
        </div>
      );
    }
    
    return <Component {...props} />;
  };
};