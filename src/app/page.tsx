import React from 'react';
import { Suspense } from 'react';
import { fetchProducts } from '@/lib/api';
import ProductsClient from './products-client';

// Server Component for initial data fetching
export default async function ProductsPage() {
  // Fetch initial data on the server
  const initialData = await fetchProducts(1, 50);
  
  // Extract unique categories and brands for filters
  const categories = [...new Set(initialData.products.map(p => p.category))];
  const brands = [...new Set(initialData.products.map(p => p.brand))];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8 max-w-7xl">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Products
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Discover our wide range of products with advanced filtering and sorting
          </p>
        </header>

        <Suspense 
          fallback={
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-600"></div>
            </div>
          }
        >
          <ProductsClient
            initialData={initialData}
            initialCategories={categories}
            initialBrands={brands}
          />
        </Suspense>
      </div>
    </div>
  );
}