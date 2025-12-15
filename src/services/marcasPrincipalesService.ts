/**
 * Servicio de Marcas Principales
 * Obtiene las marcas principales para mostrar en el marquee del home
 */

// Tipos para la respuesta de la API
export interface MarcaPrincipal {
  id: number;
  nombre: string;
  logo: string; // URL del logo de la marca
  slug?: string;
}

export interface MarcasPrincipalesResponse {
  success: boolean;
  data: MarcaPrincipal[];
  message?: string;
}

// URL completa de la API
const API_URL = 'https://stadium.planbsistemas.com.ar/api/marcas/principales.php';

/**
 * Servicio de marcas principales
 */
export const marcasPrincipalesService = {
  /**
   * Obtener las marcas principales para el marquee
   * Usa fetch simple sin headers adicionales para evitar preflight CORS
   */
  async getMarcasPrincipales(): Promise<MarcaPrincipal[]> {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`Error al obtener marcas: ${response.status}`);
    }
    
    const data: MarcasPrincipalesResponse = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Error al obtener marcas principales');
    }
    
    return data.data;
  },
};

export default marcasPrincipalesService;
