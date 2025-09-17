import type { MLAuthResponse, MLUser } from '../types';
import { 
  ML_AUTH_URL, 
  ML_CLIENT_ID, 
  ML_CLIENT_SECRET, 
  ML_REDIRECT_URI,
  ML_API_BASE_URL 
} from '../utils/constants';
import { handleError } from '../utils/helpers';

/**
 * Servicio para manejar la autenticación OAuth 2.0 con Mercado Libre
 */
class AuthService {
  private readonly storageKeys = {
    accessToken: 'ml_access_token',
    refreshToken: 'ml_refresh_token',
    tokenExpires: 'ml_token_expires',
    user: 'ml_user'
  } as const;

  /**
   * Obtiene la URL de autorización de Mercado Libre
   */
  getAuthorizationUrl(): string {
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: ML_CLIENT_ID,
      redirect_uri: ML_REDIRECT_URI,
      scope: 'read write offline_access'
    });

    return `${ML_AUTH_URL}?${params.toString()}`;
  }

  /**
   * Intercambia el código de autorización por tokens de acceso
   */
  async exchangeCodeForTokens(authCode: string): Promise<MLAuthResponse> {
    try {
      const response = await fetch(`${ML_API_BASE_URL}/oauth/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json'
        },
        body: new URLSearchParams({
          grant_type: 'authorization_code',
          client_id: ML_CLIENT_ID,
          client_secret: ML_CLIENT_SECRET,
          code: authCode,
          redirect_uri: ML_REDIRECT_URI
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error al obtener tokens');
      }

      const tokenData: MLAuthResponse = await response.json();
      this.saveTokens(tokenData);
      
      return tokenData;
    } catch (error) {
      console.error('Error intercambiando código por tokens:', error);
      throw new Error(handleError(error));
    }
  }

  /**
   * Renueva el token de acceso usando el refresh token
   */
  async refreshAccessToken(): Promise<MLAuthResponse | null> {
    const refreshToken = this.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('No hay refresh token disponible');
    }

    try {
      const response = await fetch(`${ML_API_BASE_URL}/oauth/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json'
        },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: ML_CLIENT_ID,
          client_secret: ML_CLIENT_SECRET,
          refresh_token: refreshToken
        })
      });

      if (!response.ok) {
        // Si el refresh token no es válido, limpiar todo
        this.clearTokens();
        throw new Error('Refresh token inválido');
      }

      const tokenData: MLAuthResponse = await response.json();
      this.saveTokens(tokenData);
      
      return tokenData;
    } catch (error) {
      console.error('Error renovando token:', error);
      this.clearTokens();
      throw new Error(handleError(error));
    }
  }

  /**
   * Obtiene información del usuario autenticado
   */
  async getUserInfo(): Promise<MLUser> {
    const accessToken = await this.getValidAccessToken();
    
    if (!accessToken) {
      throw new Error('No hay token de acceso válido');
    }

    try {
      const response = await fetch(`${ML_API_BASE_URL}/users/me`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Error al obtener información del usuario');
      }

      const userData: MLUser = await response.json();
      this.saveUser(userData);
      
      return userData;
    } catch (error) {
      console.error('Error obteniendo info del usuario:', error);
      throw new Error(handleError(error));
    }
  }

  /**
   * Obtiene un token de acceso válido (renovándolo si es necesario)
   */
  async getValidAccessToken(): Promise<string | null> {
    const accessToken = this.getAccessToken();
    
    if (!accessToken) {
      return null;
    }

    // Verificar si el token ha expirado
    if (this.isTokenExpired()) {
      try {
        const newTokenData = await this.refreshAccessToken();
        return newTokenData?.access_token || null;
      } catch (error) {
        console.error('No se pudo renovar el token:', error);
        return null;
      }
    }

    return accessToken;
  }

  /**
   * Verifica si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    const accessToken = this.getAccessToken();
    return !!accessToken && !this.isTokenExpired();
  }

  /**
   * Verifica si el token ha expirado
   */
  private isTokenExpired(): boolean {
    const expiresAt = localStorage.getItem(this.storageKeys.tokenExpires);
    
    if (!expiresAt) {
      return true;
    }

    return Date.now() >= parseInt(expiresAt, 10);
  }

  /**
   * Guarda los tokens en localStorage
   */
  private saveTokens(tokenData: MLAuthResponse): void {
    const expiresAt = Date.now() + (tokenData.expires_in * 1000);
    
    localStorage.setItem(this.storageKeys.accessToken, tokenData.access_token);
    localStorage.setItem(this.storageKeys.refreshToken, tokenData.refresh_token);
    localStorage.setItem(this.storageKeys.tokenExpires, expiresAt.toString());
  }

  /**
   * Guarda la información del usuario
   */
  private saveUser(user: MLUser): void {
    localStorage.setItem(this.storageKeys.user, JSON.stringify(user));
  }

  /**
   * Obtiene el token de acceso del localStorage
   */
  private getAccessToken(): string | null {
    return localStorage.getItem(this.storageKeys.accessToken);
  }

  /**
   * Obtiene el refresh token del localStorage
   */
  private getRefreshToken(): string | null {
    return localStorage.getItem(this.storageKeys.refreshToken);
  }

  /**
   * Obtiene el usuario guardado del localStorage
   */
  getStoredUser(): MLUser | null {
    try {
      const userStr = localStorage.getItem(this.storageKeys.user);
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }

  /**
   * Limpia todos los tokens y datos del usuario
   */
  clearTokens(): void {
    Object.values(this.storageKeys).forEach(key => {
      localStorage.removeItem(key);
    });
  }

  /**
   * Cierra la sesión del usuario
   */
  logout(): void {
    this.clearTokens();
  }

  /**
   * Inicia el proceso de autenticación
   */
  startAuthentication(): void {
    const authUrl = this.getAuthorizationUrl();
    window.location.href = authUrl;
  }

  /**
   * Maneja el callback de autenticación
   */
  async handleAuthCallback(code: string): Promise<MLUser> {
    try {
      // Intercambiar código por tokens
      await this.exchangeCodeForTokens(code);
      
      // Obtener información del usuario
      const user = await this.getUserInfo();
      
      return user;
    } catch (error) {
      console.error('Error en callback de autenticación:', error);
      throw new Error(handleError(error));
    }
  }
}

// Instancia singleton del servicio de autenticación
export const authService = new AuthService();

// Funciones helper para uso directo
export const getAuthorizationUrl = () => authService.getAuthorizationUrl();
export const exchangeCodeForTokens = (code: string) => authService.exchangeCodeForTokens(code);
export const refreshAccessToken = () => authService.refreshAccessToken();
export const getUserInfo = () => authService.getUserInfo();
export const getValidAccessToken = () => authService.getValidAccessToken();
export const isAuthenticated = () => authService.isAuthenticated();
export const getStoredUser = () => authService.getStoredUser();
export const logout = () => authService.logout();
export const startAuthentication = () => authService.startAuthentication();
export const handleAuthCallback = (code: string) => authService.handleAuthCallback(code);