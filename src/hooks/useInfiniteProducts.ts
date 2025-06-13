import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchProducts } from '@/lib/api';
import { ProductFilters, ProductSort } from '@/types/product';

export function useInfiniteProducts(
  filters: ProductFilters = {},
  sort: ProductSort = { field: 'name', order: 'asc' },
  limit: number = 50
) {
  return useInfiniteQuery({
    queryKey: ['products', filters, sort, limit],
    queryFn: ({ pageParam = 1 }) => fetchProducts(pageParam, limit, filters, sort),
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.page + 1 : undefined;
    },
    staleTime: 30000, // 30 seconds
    gcTime: 300000, // 5 minutes (replaces cacheTime in React Query v5)
    refetchOnWindowFocus: false,
    initialPageParam: 1,
  });
}