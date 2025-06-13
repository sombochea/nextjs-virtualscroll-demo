import { NextRequest, NextResponse } from 'next/server';
import { Product, ProductsResponse } from '@/types/product';

// Mock data generator (replace with your actual database queries)
const generateMockProducts = (count: number): Product[] => {
  const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books'];
  const brands = ['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'LG', 'Canon'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `product-${i + 1}`,
    name: `Product ${i + 1}`,
    price: Math.random() * 1000 + 10,
    category: categories[Math.floor(Math.random() * categories.length)],
    brand: brands[Math.floor(Math.random() * brands.length)],
    image: `https://picsum.photos/400/400?random=${i + 1}`,
    rating: Math.random() * 5,
    inStock: Math.random() > 0.2,
    description: `This is a detailed description for Product ${i + 1}`,
  }));
};

const MOCK_PRODUCTS = generateMockProducts(10000); // 10k products for testing

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const inStock = searchParams.get('inStock');
    const search = searchParams.get('search');
    const sortField = searchParams.get('sortField') || 'name';
    const sortOrder = searchParams.get('sortOrder') || 'asc';

    const offset = (page - 1) * limit;

    // Apply filters
    const filteredProducts = MOCK_PRODUCTS.filter(product => {
      if (category && product.category !== category) return false;
      if (brand && product.brand !== brand) return false;
      if (minPrice && product.price < parseFloat(minPrice)) return false;
      if (maxPrice && product.price > parseFloat(maxPrice)) return false;
      if (inStock === 'true' && !product.inStock) return false;
      if (search && !product.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });

    // Apply sorting
    filteredProducts.sort((a, b) => {
      const field = sortField as keyof Product;
      const order = sortOrder as 'asc' | 'desc';
      
      let aVal = a[field];
      let bVal = b[field];
      
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    });

    // Paginate
    const paginatedProducts = filteredProducts.slice(offset, offset + limit);
    const hasMore = offset + limit < filteredProducts.length;

    // Add artificial delay to simulate network latency
    await new Promise(resolve => setTimeout(resolve, 100));

    const response: ProductsResponse = {
      products: paginatedProducts,
      total: filteredProducts.length,
      hasMore,
      page,
      limit,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
