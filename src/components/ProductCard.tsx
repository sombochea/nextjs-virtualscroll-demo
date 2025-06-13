import React, { memo } from 'react';
import Image from 'next/image';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  style?: React.CSSProperties;
}

const ProductCard = memo(({ product, style }: ProductCardProps) => {
  return (
    <div
      className="border rounded-lg p-1.5 bg-white shadow-sm hover:shadow-md transition-shadow"
      style={style}
    >
      <div className="relative w-full h-14 mb-1.5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover rounded"
          loading="lazy"
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
        />
      </div>
      
      <div>
        <h3 className="text-xs font-medium text-gray-900 line-clamp-1 mb-1 leading-tight">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex items-center gap-0.5">
            <span className="text-yellow-400 text-xs">★</span>
            <span className="text-xs text-gray-600">{product.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-500 truncate flex-1 mr-1">
            {product.brand}
          </span>
          <span className={`text-xs px-1 py-0.5 rounded ${
            product.inStock 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            {product.inStock ? 'Stock' : 'Out'}
          </span>
        </div>
        
        <button className="w-full bg-blue-600 text-white py-0.5 px-1 rounded text-xs font-medium hover:bg-blue-700 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
