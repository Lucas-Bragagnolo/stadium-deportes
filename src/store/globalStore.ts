import { create } from 'zustand';
import type { AppState, Notification } from '../types';

interface GlobalState extends AppState {
  // Notificaciones
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;

  // Loading y errores
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Autenticación
  setUser: (user: AppState['user']) => void;
  setAuthenticated: (authenticated: boolean) => void;
  logout: () => void;

  // UI State
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  
  // Filtros de búsqueda
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const generateNotificationId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const useGlobalStore = create<GlobalState>((set, get) => ({
  // Estado inicial
  isLoading: false,
  error: null,
  user: null,
  isAuthenticated: false,
  notifications: [],
  sidebarOpen: false,
  searchQuery: '',

  // Gestión de notificaciones
  addNotification: (notification) => {
    const id = generateNotificationId();
    const newNotification: Notification = {
      ...notification,
      id,
      duration: notification.duration || 5000
    };

    set((state) => ({
      notifications: [...state.notifications, newNotification]
    }));

    // Auto-eliminar notificación después del tiempo especificado
    const duration = newNotification.duration || 5000;
    if (duration > 0) {
      setTimeout(() => {
        get().removeNotification(id);
      }, duration);
    }
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }));
  },

  clearNotifications: () => {
    set({ notifications: [] });
  },

  // Loading y errores
  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
    
    // Si hay un error, mostrarlo como notificación
    if (error) {
      get().addNotification({
        type: 'error',
        title: 'Error',
        message: error
      });
    }
  },

  // Autenticación
  setUser: (user) => {
    set({ user, isAuthenticated: !!user });
  },

  setAuthenticated: (authenticated) => {
    set({ isAuthenticated: authenticated });
  },

  logout: () => {
    set({ 
      user: null, 
      isAuthenticated: false 
    });
    
    // Limpiar tokens del localStorage
    localStorage.removeItem('ml_access_token');
    localStorage.removeItem('ml_refresh_token');
    localStorage.removeItem('ml_token_expires');
    
    get().addNotification({
      type: 'info',
      title: 'Sesión cerrada',
      message: 'Has cerrado sesión exitosamente'
    });
  },

  // UI State
  setSidebarOpen: (open) => {
    set({ sidebarOpen: open });
  },

  // Filtros de búsqueda
  setSearchQuery: (query) => {
    set({ searchQuery: query });
  }
}));