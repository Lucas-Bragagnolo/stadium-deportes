import { useQuery } from '@tanstack/react-query';
import { searchProducts } from '../services/mercadolibre';

interface UseProductsParams {
  page?: number;
  sort?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  condition?: string;
  search?: string;
}

export const useProducts = (params: UseProductsParams) => {
  const {
    page = 1,
    sort = 'relevance',
    category = '',
    minPrice = '',
    maxPrice = '',
    condition = '',
    search = ''
  } = params;

  return useQuery({
    queryKey: ['products', page, sort, category, minPrice, maxPrice, condition, search],
    queryFn: () => searchProducts({
      q: search || 'basquet',
      category: category || undefined,
      sort: sort as 'relevance' | 'price_asc' | 'price_desc',
      offset: (page - 1) * 50,
      limit: 50,
      condition: condition as 'new' | 'used' | undefined,
    }),
    staleTime: 5 * 60 * 1000, // 5 minutos
  });
};