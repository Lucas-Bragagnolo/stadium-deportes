import { useQuery } from '@tanstack/react-query';
import { getFeaturedProducts } from '../services/api';

interface UseFeaturedProductsParams {
  limit?: number;
  enabled?: boolean;
}

export const useFeaturedProducts = (params: UseFeaturedProductsParams = {}) => {
  const {
    limit = 6,
    enabled = true
  } = params;

  return useQuery({
    queryKey: ['featured-products', limit],
    queryFn: () => getFeaturedProducts(limit),
    enabled,
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000, // 10 minutos
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};