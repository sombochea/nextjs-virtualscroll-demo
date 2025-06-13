import { ProductsResponse, ProductFilters, ProductSort } from '@/types/product';

const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export async function fetchProducts(
    page: number = 1,
    limit: number = 50,
    filters: ProductFilters = {},
    sort: ProductSort = { field: 'name', order: 'asc' }
): Promise<ProductsResponse> {
    const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        sortField: sort.field,
        sortOrder: sort.order,
        ...Object.fromEntries(
            Object.entries(filters).map(([k, v]) => [k, String(v)])
        ),
    });

    const url = `${API_BASE_URL}/products?${params}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 60 }, // Cache for 60 seconds
        });

        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }

        return response.json();
    } catch (error) {
        console.error('Error fetching products:', error);
        return {
            products: [],
            total: 0,
            page: 1,
            limit: 50,
            hasMore: false,
        };
    }
}
