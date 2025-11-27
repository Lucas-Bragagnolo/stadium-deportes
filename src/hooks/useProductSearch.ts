/**
 * Hook useProductSearch
 * Hook de React Query para búsqueda de productos
 */

import { useQuery } from '@tanstack/react-query';
import { useState, useCallback, useMemo } from 'react';
import { productService } from '../services/productService';
import { queryKeys } from '../types/api';
import type { ProductFilters, ProductListParams } from '../types/api';

// Debounce helper
const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useMemo(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

interface UseProductSearchOptions {
  debounceMs?: number;
  minQueryLength?: number;
  enabled?: boolean;
  filters?: ProductFilters;
  params?: Omit<ProductListParams, 'search'>;
}

/**
 * Hook principal para búsqueda de productos
 */
export const useProductSearch = (
  query: string,
  options: UseProductSearchOptions = {}
) => {
  const {
    debounceMs = 300,
    minQueryLength = 2,
    enabled = true,
    filters,
    params,
  } = options;

  const debouncedQuery = useDebounce(query, debounceMs);
  const shouldSearch = debouncedQuery.length >= minQueryLength && enabled;

  const searchQuery = useQuery({
    queryKey: queryKeys.products.search(debouncedQuery, filters),
    queryFn: () => productService.searchProducts(debouncedQuery, { ...params, ...filters }),
    enabled: shouldSearch,
    staleTime: 2 * 60 * 1000, // 2 minutos para búsquedas
    placeholderData: (previousData) => previousData,
  });

  return {
    ...searchQuery,
    debouncedQuery,
    isSearching: shouldSearch && searchQuery.isFetching,
  };
};

/**
 * Hook para sugerencias de búsqueda (autocomplete)
 */
export const useSearchSuggestions = (
  query: string,
  options: { debounceMs?: number; minQueryLength?: number; enabled?: boolean } = {}
) => {
  const { debounceMs = 200, minQueryLength = 2, enabled = true } = options;

  const debouncedQuery = useDebounce(query, debounceMs);
  const shouldFetch = debouncedQuery.length >= minQueryLength && enabled;

  return useQuery({
    queryKey: queryKeys.search.suggestions(debouncedQuery),
    queryFn: () => productService.getSearchSuggestions(debouncedQuery),
    enabled: shouldFetch,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};

/**
 * Hook completo para barra de búsqueda con estado local
 */
export const useSearchBar = (initialQuery = '') => {
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);

  const searchResults = useProductSearch(query, {
    enabled: isOpen && query.length >= 2,
  });

  const suggestions = useSearchSuggestions(query, {
    enabled: isOpen && query.length >= 2,
  });

  const handleQueryChange = useCallback((newQuery: string) => {
    setQuery(newQuery);
    if (newQuery.length >= 2) {
      setIsOpen(true);
    }
  }, []);

  const handleClear = useCallback(() => {
    setQuery('');
    setIsOpen(false);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleOpen = useCallback(() => {
    if (query.length >= 2) {
      setIsOpen(true);
    }
  }, [query]);

  return {
    query,
    setQuery: handleQueryChange,
    isOpen,
    setIsOpen,
    handleClear,
    handleClose,
    handleOpen,
    searchResults,
    suggestions,
    isLoading: searchResults.isLoading || suggestions.isLoading,
    hasResults: (searchResults.data?.data?.length || 0) > 0,
  };
};

export default useProductSearch;
