'use client';

import React, { useCallback, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useQueryStates, parseAsString, parseAsFloat, parseAsBoolean, parseAsStringEnum } from 'nuqs';
import { ProductFilters, ProductSort, ProductsResponse } from '@/types/product';
import VirtualProductList from '@/components/VirtualProductList';
import FilterSort from '@/components/FilterSort';

interface ProductsClientProps {
  initialData: ProductsResponse;
  initialCategories: string[];
  initialBrands: string[];
}

// Define sort field enum for type safety
const sortFields = ['name', 'price', 'rating'] as string[];
const sortOrders = ['asc', 'desc'] as string[];

// Utility function for debouncing with proper types
function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

const ProductsClient: React.FC<ProductsClientProps> = ({
  initialData,
  initialCategories,
  initialBrands
}) => {
  const queryClient = useQueryClient();

  // Use nuqs for URL state management
  const [urlState, setUrlState] = useQueryStates({
    // Filter states
    search: parseAsString.withDefault(''),
    category: parseAsString,
    brand: parseAsString,
    minPrice: parseAsFloat,
    maxPrice: parseAsFloat,
    inStock: parseAsBoolean,
    
    // Sort states
    sortField: parseAsStringEnum(sortFields).withDefault('name'),
    sortOrder: parseAsStringEnum(sortOrders).withDefault('asc'),
  }, {
    // Options for better performance
    history: 'push', // Enable browser history
    shallow: false, // Deep comparison for better performance
    throttleMs: 300, // Throttle URL updates
  });

  // Convert URL state to filters and sort objects
  const filters = useMemo((): ProductFilters => ({
    search: urlState.search || undefined,
    category: urlState.category || undefined,
    brand: urlState.brand || undefined,
    minPrice: urlState.minPrice || undefined,
    maxPrice: urlState.maxPrice || undefined,
    inStock: urlState.inStock || undefined,
  }), [urlState]);

  const sort = useMemo((): ProductSort => ({
    field: urlState.sortField as ProductSort['field'],
    order: urlState.sortOrder as ProductSort['order'],
  }), [urlState.sortField, urlState.sortOrder]);

  // Pre-populate the query cache with initial data only if we have products
  React.useEffect(() => {
    if (initialData.products.length > 0) {
      queryClient.setQueryData(
        ['products', {}, { field: 'name', order: 'asc' }, 50],
        {
          pages: [initialData],
          pageParams: [1],
        }
      );
    }
  }, [queryClient, initialData]);

  // Debounced filter updates to prevent excessive URL updates
  const debouncedSetUrlState = useCallback(
    debounce((newState: Partial<typeof urlState>) => {
      setUrlState(newState);
    }, 300),
    [setUrlState]
  );

  const handleFiltersChange = useCallback((newFilters: ProductFilters) => {
    // Convert filters to URL state format
    const newUrlState = {
      search: newFilters.search || '',
      category: newFilters.category || null,
      brand: newFilters.brand || null,
      minPrice: newFilters.minPrice || null,
      maxPrice: newFilters.maxPrice || null,
      inStock: newFilters.inStock || null,
    };

    // Use debounced update for search, immediate for others
    if (newFilters.search !== undefined && newFilters.search !== filters.search) {
      debouncedSetUrlState(newUrlState);
    } else {
      setUrlState(newUrlState);
    }
  }, [filters.search, debouncedSetUrlState, setUrlState]);

  const handleSortChange = useCallback((newSort: ProductSort) => {
    setUrlState({
      sortField: newSort.field,
      sortOrder: newSort.order,
    });
  }, [setUrlState]);

  // Clear all filters function
  const handleClearFilters = useCallback(() => {
    setUrlState({
      search: '',
      category: null,
      brand: null,
      minPrice: null,
      maxPrice: null,
      inStock: null,
      sortField: 'name',
      sortOrder: 'asc',
    });
  }, [setUrlState]);

  return (
    <div className="space-y-4 md:space-y-6">
      <FilterSort
        filters={filters}
        sort={sort}
        onFiltersChange={handleFiltersChange}
        onSortChange={handleSortChange}
        onClearFilters={handleClearFilters}
        categories={initialCategories}
        brands={initialBrands}
      />

      {/* Product Grid Container */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="p-4 border-b bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-900">Products</h2>
          <p className="text-sm text-gray-600 mt-1">
            Browse our collection with infinite scroll
          </p>
        </div>
        
        <VirtualProductList
          filters={filters}
          sort={sort}
          itemsPerPage={50}
        />
      </div>
    </div>
  );
};

export default ProductsClient;