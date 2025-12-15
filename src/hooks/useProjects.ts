/**
 * Hook para gestionar proyectos
 */

import { useQuery } from '@tanstack/react-query';
import { getProjects, getProjectBySlug, getFeaturedProjects } from '../services/projectService';
import { transformProyectoToProjectDetail, transformProyectoToSummary } from '../types/project';

// Query keys
export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...projectKeys.lists(), filters] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (slug: string) => [...projectKeys.details(), slug] as const,
  featured: (limit?: number) => [...projectKeys.all, 'featured', limit] as const,
};

/**
 * Hook para obtener todos los proyectos
 */
export const useProjects = (params: { page?: number; limit?: number; activo?: boolean } = {}) => {
  return useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => getProjects(params),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

/**
 * Hook para obtener proyectos transformados a ProjectDetail
 */
export const useProjectsTransformed = (params: { page?: number; limit?: number; activo?: boolean } = {}) => {
  const query = useProjects(params);
  
  return {
    ...query,
    data: query.data ? {
      projects: query.data.data.map(transformProyectoToProjectDetail),
      pagination: query.data.pagination,
    } : undefined,
  };
};

/**
 * Hook para obtener un proyecto por slug
 */
export const useProject = (slug: string) => {
  return useQuery({
    queryKey: projectKeys.detail(slug),
    queryFn: () => getProjectBySlug(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook para obtener un proyecto transformado a ProjectDetail
 */
export const useProjectDetail = (slug: string) => {
  const query = useProject(slug);
  
  return {
    ...query,
    data: query.data ? transformProyectoToProjectDetail(query.data) : undefined,
  };
};

/**
 * Hook para obtener proyectos destacados (para carousel)
 */
export const useFeaturedProjects = (limit: number = 5) => {
  return useQuery({
    queryKey: projectKeys.featured(limit),
    queryFn: () => getFeaturedProjects(limit),
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook para obtener proyectos como ProjectSummary (para carousel)
 */
export const useProjectSummaries = (limit: number = 5) => {
  const query = useFeaturedProjects(limit);
  
  return {
    ...query,
    data: query.data ? query.data.map(transformProyectoToSummary) : undefined,
  };
};

export default useProjects;
