import React, { memo, useState } from 'react';
import { ProductFilters, ProductSort } from '../types/product';

interface FilterSortProps {
  filters: ProductFilters;
  sort: ProductSort;
  onFiltersChange: (filters: ProductFilters) => void;
  onSortChange: (sort: ProductSort) => void;
  categories: string[];
  brands: string[];
}

const FilterSort = memo(({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
  categories,
  brands
}: FilterSortProps) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-sm border mb-4 md:mb-6">
      {/* Mobile Filter Toggle */}
      <div className="flex items-center justify-between p-4 md:hidden border-b">
        <h3 className="font-medium text-gray-900">Filters & Sort</h3>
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
        </div>
      </div>
    </div>
  );
});

FilterSort.displayName = 'FilterSort';

export default FilterSort;