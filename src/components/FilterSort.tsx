import React, { memo, useState } from 'react';
import { ProductFilters, ProductSort } from '../types/product';

interface FilterSortProps {
  filters: ProductFilters;
  sort: ProductSort;
  onFiltersChange: (filters: ProductFilters) => void;
  onSortChange: (sort: ProductSort) => void;
  onClearFilters: () => void;
  categories: string[];
  brands: string[];
}

const FilterSort = memo(({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
  onClearFilters,
  categories,
  brands
}: FilterSortProps) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Check if any filters are active
  const hasActiveFilters = !!(
    filters.search ||
    filters.category ||
    filters.brand ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.inStock
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border mb-4 md:mb-6">
      {/* Mobile Filter Toggle */}
      <div className="flex items-center justify-between p-4 md:hidden border-b">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-gray-900">Filters & Sort</h3>
          {hasActiveFilters && (
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
              Active
            </span>
          )}
        </div>
        <button
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className="flex items-center text-blue-600 text-sm font-medium"
        >
          {isFiltersOpen ? 'Hide' : 'Show'} Filters
          <svg
            className={`ml-1 h-4 w-4 transform transition-transform ${
              isFiltersOpen ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Filters Content */}
      <div className={`${isFiltersOpen ? 'block' : 'hidden'} md:block p-4`}>
        {/* Header with Clear Filters */}
        <div className="hidden md:flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-gray-900">Filters & Sort</h3>
            {hasActiveFilters && (
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                Active
              </span>
            )}
          </div>
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="text-sm text-gray-600 hover:text-gray-800 underline"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Search and Sort - Always visible */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Products
            </label>
            <input
              type="text"
              value={filters.search || ''}
              onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
              placeholder="Search products..."
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              value={`${sort.field}-${sort.order}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-') as [ProductSort['field'], ProductSort['order']];
                onSortChange({ field, order });
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="price-asc">Price Low-High</option>
              <option value="price-desc">Price High-Low</option>
              <option value="rating-desc">Rating High-Low</option>
              <option value="rating-asc">Rating Low-High</option>
            </select>
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="border-t pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={filters.category || ''}
                onChange={(e) => onFiltersChange({ ...filters, category: e.target.value || undefined })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand
              </label>
              <select
                value={filters.brand || ''}
                onChange={(e) => onFiltersChange({ ...filters, brand: e.target.value || undefined })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Brands</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            {/* Stock Filter */}
            <div className="flex items-end">
              <label className="flex items-center pb-2">
                <input
                  type="checkbox"
                  checked={filters.inStock || false}
                  onChange={(e) => onFiltersChange({ 
                    ...filters, 
                    inStock: e.target.checked || undefined 
                  })}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                />
                <span className="ml-2 text-sm text-gray-700 font-medium">In Stock Only</span>
              </label>
            </div>
          </div>

          {/* Price Range */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Price ($)
              </label>
              <input
                type="number"
                value={filters.minPrice || ''}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  minPrice: e.target.value ? Number(e.target.value) : undefined 
                })}
                placeholder="0"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Price ($)
              </label>
              <input
                type="number"
                value={filters.maxPrice || ''}
                onChange={(e) => onFiltersChange({ 
                  ...filters, 
                  maxPrice: e.target.value ? Number(e.target.value) : undefined 
                })}
                placeholder="1000"
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Mobile Clear Filters Button */}
          {hasActiveFilters && (
            <div className="mt-4 md:hidden">
              <button
                onClick={onClearFilters}
                className="w-full px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

FilterSort.displayName = 'FilterSort';

export default FilterSort;