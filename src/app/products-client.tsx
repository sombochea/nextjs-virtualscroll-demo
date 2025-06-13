'use client';

import React, { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ProductFilters, ProductSort, ProductsResponse } from '@/types/product';
import VirtualProductList from '@/components/VirtualProductList';
import FilterSort from '@/components/FilterSort';

interface ProductsClientProps {
  initialData: ProductsResponse;
  initialCategories: string[];
  initialBrands: string[];
}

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
  const [filters, setFilters] = useState<ProductFilters>({});
  const [sort, setSort] = useState<ProductSort>({ field: 'name', order: 'asc' });

  // Pre-populate the query cache with initial data
  React.useEffect(() => {
    queryClient.setQueryData(
      ['products', {}, { field: 'name', order: 'asc' }, 50],
      {
        pages: [initialData],
        pageParams: [1],
      }
    );
  }, [queryClient, initialData]);

  // Debounced filter updates to prevent excessive API calls
  const debouncedSetFilters = useCallback(
    debounce((newFilters: ProductFilters) => {
      setFilters(newFilters);
    }, 300),
    []
  );

  const handleFiltersChange = useCallback((newFilters: ProductFilters) => {
    debouncedSetFilters(newFilters);
  }, [debouncedSetFilters]);

  const handleSortChange = useCallback((newSort: ProductSort) => {
    setSort(newSort);
  }, []);

  return (
    <div className="space-y-4 md:space-y-6">
      <FilterSort
        filters={filters}
        sort={sort}
        onFiltersChange={handleFiltersChange}
        onSortChange={handleSortChange}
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