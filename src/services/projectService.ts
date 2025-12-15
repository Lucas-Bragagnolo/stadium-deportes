/**
 * Servicio para gestionar proyectos desde la API
 */

import type { Proyecto, ProyectosApiResponse } from '../types/project';

// URL base de la API de proyectos
const PROJECTS_API_URL = 'https://stadium.planbsistemas.com.ar/api/proyectos/api_proyectos.php';

export interface GetProjectsParams {
  page?: number;
  limit?: number;
  destacado?: boolean;
  activo?: boolean;
}

/**
 * Obtiene la lista de proyectos
 */
export const getProjects = async (params: GetProjectsParams = {}): Promise<ProyectosApiResponse> => {
  const { page = 1, limit = 20, destacado, activo } = params;
  
  const url = new URL(PROJECTS_API_URL);
  url.searchParams.append('page', String(page));
  url.searchParams.append('limit', String(limit));
  
  if (destacado !== undefined) {
    url.searchParams.append('destacado', destacado ? '1' : '0');
  }
  
  if (activo !== undefined) {
    url.searchParams.append('activo', activo ? '1' : '0');
  }
  
  console.log('[Project Service] Fetching projects from:', url.toString());
  
  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data: ProyectosApiResponse = await response.json();
    console.log('[Project Service] Projects fetched:', data);
    
    return data;
  } catch (error) {
    console.error('[Project Service] Error fetching projects:', error);
    throw error;
  }
};

/**
 * Obtiene un proyecto por su slug
 */
export const getProjectBySlug = async (slug: string): Promise<Proyecto | null> => {
  console.log('[Project Service] Fetching project by slug:', slug);
  
  try {
    // Primero obtenemos todos los proyectos y buscamos por slug
    // (Si la API soporta filtro por slug, se puede optimizar)
    const response = await getProjects({ activo: true });
    
    const project = response.data.find(p => p.slug === slug);
    
    if (!project) {
      console.log('[Project Service] Project not found with slug:', slug);
      return null;
    }
    
    console.log('[Project Service] Project found:', project);
    return project;
  } catch (error) {
    console.error('[Project Service] Error fetching project by slug:', error);
    throw error;
  }
};

/**
 * Obtiene proyectos destacados
 */
export const getFeaturedProjects = async (limit: number = 5): Promise<Proyecto[]> => {
  console.log('[Project Service] Fetching featured projects');
  
  try {
    const response = await getProjects({ activo: true, limit });
    
    // Ordenar para mostrar destacados primero
    const sortedProjects = response.data.sort((a, b) => {
      if (a.destacado && !b.destacado) return -1;
      if (!a.destacado && b.destacado) return 1;
      return 0;
    });
    
    return sortedProjects.slice(0, limit);
  } catch (error) {
    console.error('[Project Service] Error fetching featured projects:', error);
    throw error;
  }
};

export default {
  getProjects,
  getProjectBySlug,
  getFeaturedProjects,
};
