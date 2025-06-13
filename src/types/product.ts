export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  brand: string;
  image: string;
  rating: number;
  inStock: boolean;
  description: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  hasMore: boolean;
  page: number;
  limit: number;
}

export interface ProductFilters {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  search?: string;
}

export interface ProductSort {
  field: 'name' | 'price' | 'rating';
  order: 'asc' | 'desc';
}