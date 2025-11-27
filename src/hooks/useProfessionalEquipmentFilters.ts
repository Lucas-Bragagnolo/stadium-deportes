/**
 * Hook para filtros dinámicos de equipamiento profesional
 * Genera filtros automáticamente basándose en los datos disponibles
 * Puede usar datos de API o mock
 */

import { useMemo, useState, useCallback } from 'react';
import { CATEGORIAS_EQUIPAMIENTO } from '../data/professionalEquipment';
import { useProfessionalEquipment } from './useProfessionalEquipment';

// Tipos para los filtros
export interface FiltrosEquipamiento {
  categoria: string;
  conInstalacion: boolean | null;
  conFinanciacion: boolean | null;
  garantia: string[];
  tiempoEntrega: string[];
}

export interface OpcionesFiltro {
  categorias: Array<{ id: string; nombre: string; icono: string; count: number }>;
  garantias: Array<{ valor: string; count: number }>;
  tiemposEntrega: Array<{ valor: string; count: number }>;
  conInstalacion: { si: number; no: number };
  conFinanciacion: { si: number; no: number };
}

const filtrosIniciales: FiltrosEquipamiento = {
  categoria: '',
  conInstalacion: null,
  conFinanciacion: null,
  garantia: [],
  tiempoEntrega: [],
};

export const useProfessionalEquipmentFilters = () => {
  const [filtros, setFiltros] = useState<FiltrosEquipamiento>(filtrosIniciales);
  
  // Obtener datos desde la API/mock
  const { data: equipmentResponse, isLoading } = useProfessionalEquipment();
  
  // Extraer el array de equipamiento
  const equipamientoDisponible = useMemo(() => {
    return equipmentResponse?.data || [];
  }, [equipmentResponse]);

  // Generar opciones de filtro dinámicamente desde los datos
  const opcionesFiltro = useMemo<OpcionesFiltro>(() => {
    // Contar por categoría
    const categoriaCount = new Map<string, number>();
    equipamientoDisponible.forEach(e => {
      categoriaCount.set(e.categoria, (categoriaCount.get(e.categoria) || 0) + 1);
    });

    const categorias = CATEGORIAS_EQUIPAMIENTO.map(cat => ({
      id: cat.id,
      nombre: cat.nombre,
      icono: cat.icono,
      count: categoriaCount.get(cat.id) || 0,
    })).filter(cat => cat.count > 0);

    // Contar por garantía (valores únicos)
    const garantiaCount = new Map<string, number>();
    equipamientoDisponible.forEach(e => {
      garantiaCount.set(e.garantia, (garantiaCount.get(e.garantia) || 0) + 1);
    });

    const garantias = Array.from(garantiaCount.entries())
      .map(([valor, count]) => ({ valor, count }))
      .sort((a, b) => {
        // Ordenar por número de años
        const aNum = parseInt(a.valor) || 0;
        const bNum = parseInt(b.valor) || 0;
        return aNum - bNum;
      });

    // Contar por tiempo de entrega
    const tiempoCount = new Map<string, number>();
    equipamientoDisponible.forEach(e => {
      tiempoCount.set(e.tiempoEntrega, (tiempoCount.get(e.tiempoEntrega) || 0) + 1);
    });

    const tiemposEntrega = Array.from(tiempoCount.entries())
      .map(([valor, count]) => ({ valor, count }))
      .sort((a, b) => {
        // Extraer el primer número para ordenar
        const aNum = parseInt(a.valor.match(/\d+/)?.[0] || '0');
        const bNum = parseInt(b.valor.match(/\d+/)?.[0] || '0');
        return aNum - bNum;
      });

    // Contar instalación y financiación
    const conInstalacion = {
      si: equipamientoDisponible.filter(e => e.instalacion).length,
      no: equipamientoDisponible.filter(e => !e.instalacion).length,
    };

    const conFinanciacion = {
      si: equipamientoDisponible.filter(e => e.financiacion).length,
      no: equipamientoDisponible.filter(e => !e.financiacion).length,
    };

    return {
      categorias,
      garantias,
      tiemposEntrega,
      conInstalacion,
      conFinanciacion,
    };
  }, [equipamientoDisponible]);

  // Aplicar filtros a los equipamientos
  const equipamientoFiltrado = useMemo(() => {
    return equipamientoDisponible.filter(item => {

      // Filtro por categoría
      if (filtros.categoria && item.categoria !== filtros.categoria) {
        return false;
      }

      // Filtro por instalación
      if (filtros.conInstalacion !== null && item.instalacion !== filtros.conInstalacion) {
        return false;
      }

      // Filtro por financiación
      if (filtros.conFinanciacion !== null && item.financiacion !== filtros.conFinanciacion) {
        return false;
      }

      // Filtro por garantía (multi-select)
      if (filtros.garantia.length > 0 && !filtros.garantia.includes(item.garantia)) {
        return false;
      }

      // Filtro por tiempo de entrega (multi-select)
      if (filtros.tiempoEntrega.length > 0 && !filtros.tiempoEntrega.includes(item.tiempoEntrega)) {
        return false;
      }

      return true;
    });
  }, [filtros, equipamientoDisponible]);

  // Funciones para actualizar filtros
  const setCategoria = useCallback((categoria: string) => {
    setFiltros(prev => ({ ...prev, categoria }));
  }, []);

  const toggleInstalacion = useCallback((valor: boolean | null) => {
    setFiltros(prev => ({
      ...prev,
      conInstalacion: prev.conInstalacion === valor ? null : valor,
    }));
  }, []);

  const toggleFinanciacion = useCallback((valor: boolean | null) => {
    setFiltros(prev => ({
      ...prev,
      conFinanciacion: prev.conFinanciacion === valor ? null : valor,
    }));
  }, []);

  const toggleGarantia = useCallback((garantia: string) => {
    setFiltros(prev => ({
      ...prev,
      garantia: prev.garantia.includes(garantia)
        ? prev.garantia.filter(g => g !== garantia)
        : [...prev.garantia, garantia],
    }));
  }, []);

  const toggleTiempoEntrega = useCallback((tiempo: string) => {
    setFiltros(prev => ({
      ...prev,
      tiempoEntrega: prev.tiempoEntrega.includes(tiempo)
        ? prev.tiempoEntrega.filter(t => t !== tiempo)
        : [...prev.tiempoEntrega, tiempo],
    }));
  }, []);

  const limpiarFiltros = useCallback(() => {
    setFiltros(filtrosIniciales);
  }, []);

  const limpiarFiltro = useCallback((key: keyof FiltrosEquipamiento) => {
    setFiltros(prev => ({
      ...prev,
      [key]: key === 'categoria' ? '' : 
             key === 'conInstalacion' || key === 'conFinanciacion' ? null : 
             [],
    }));
  }, []);

  // Contar filtros activos
  const filtrosActivos = useMemo(() => {
    let count = 0;
    if (filtros.categoria) count++;
    if (filtros.conInstalacion !== null) count++;
    if (filtros.conFinanciacion !== null) count++;
    count += filtros.garantia.length;
    count += filtros.tiempoEntrega.length;
    return count;
  }, [filtros]);

  // Verificar si hay filtros activos
  const hayFiltrosActivos = filtrosActivos > 0;

  return {
    filtros,
    opcionesFiltro,
    equipamientoFiltrado,
    filtrosActivos,
    hayFiltrosActivos,
    isLoading,
    // Acciones
    setCategoria,
    toggleInstalacion,
    toggleFinanciacion,
    toggleGarantia,
    toggleTiempoEntrega,
    limpiarFiltros,
    limpiarFiltro,
  };
};
