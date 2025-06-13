'use client';

import React, { useMemo, useEffect, useCallback } from 'react';
import { useVirtualizer, VirtualItem } from '@tanstack/react-virtual';
import { useInfiniteProducts } from '@/hooks/useInfiniteProducts';
import { ProductFilters, ProductSort, Product } from '@/types/product';
import ProductCard from './ProductCard';

interface VirtualProductListProps {
  filters: ProductFilters;
  sort: ProductSort;
  itemsPerPage?: number;
}

const VirtualProductList: React.FC<VirtualProductListProps> = ({
  filters,
  sort,
  itemsPerPage = 50
}) => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error
  } = useInfiniteProducts(filters, sort, itemsPerPage);

  // Flatten all products from all pages
  const allProducts = useMemo(() => {
    return data?.pages.flatMap(page => page.products) ?? [];
  }, [data]);

  // Calculate columns based on screen size (we'll use 2 as minimum)
  const getColumnsPerRow = () => {
    if (typeof window === 'undefined') return 2;
    const width = window.innerWidth;
    if (width >= 1536) return 6; // xl: 6 columns
    if (width >= 1024) return 5;  // lg: 5 columns  
    if (width >= 768) return 4;   // md: 4 columns
    if (width >= 640) return 3;   // sm: 3 columns
    return 2; // mobile: 2 columns minimum
  };

  const [columnsPerRow, setColumnsPerRow] = React.useState(getColumnsPerRow);

  // Update columns on window resize
  useEffect(() => {
    const handleResize = () => {
      setColumnsPerRow(getColumnsPerRow());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate rows needed for grid
  const rows = useMemo(() => {
    const productRows = [];
    for (let i = 0; i < allProducts.length; i += columnsPerRow) {
      productRows.push(allProducts.slice(i, i + columnsPerRow));
    }
    return productRows;
  }, [allProducts, columnsPerRow]);

  // Create parent ref for virtual scrolling
  const parentRef = React.useRef<HTMLDivElement>(null);

  // Virtual scrolling configuration for rows
  const virtualizer = useVirtualizer({
    count: hasNextPage ? rows.length + 1 : rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 130, // Reduced height for compact cards
    overscan: 3,
  });

  // Load more items when scrolling near the end
  useEffect(() => {
    const [lastItem] = [...virtualizer.getVirtualItems()].reverse();

    if (!lastItem) return;

    if (
      lastItem.index >= rows.length - 1 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
  }, [
    hasNextPage,
    fetchNextPage,
    rows.length,
    isFetchingNextPage,
    virtualizer.getVirtualItems(),
  ]);

  const renderRow = useCallback((virtualItem: VirtualItem) => {
    const { index, size, start } = virtualItem;
    const rowProducts = rows[index];

    if (!rowProducts) {
      return (
        <div
          key={`loading-row-${index}`}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: `${size}px`,
            transform: `translateY(${start}px)`,
          }}
          className="flex items-center justify-center"
        >
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    return (
      <div
        key={`row-${index}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: `${size}px`,
          transform: `translateY(${start * 1.3}px)`,
        }}
        className="px-2 py-1"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
          {rowProducts.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    );
  }, [rows]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">
          Error loading products: {error?.message}
        </div>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  if (allProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">No products found</div>
        <div className="text-sm text-gray-400">
          Try adjusting your filters or search terms
        </div>
      </div>
    );
  }

  return (
    <div className="p-2">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-gray-600">
          Showing {allProducts.length} products
          {hasNextPage && ' (loading more...)'}
        </div>
      </div>

      <div
        ref={parentRef}
        className="h-[700px] overflow-auto"
        style={{
          contain: 'strict',
        }}
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}
        >
          {virtualizer.getVirtualItems().map(renderRow)}
        </div>
      </div>
    </div>
  );
};

export default VirtualProductList;