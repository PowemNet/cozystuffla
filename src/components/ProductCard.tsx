import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105">
        {/* Product Image */}
        <div className="relative h-64 bg-gray-100 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Stock Badge */}
          {!product.inStock && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg font-semibold shadow-lg">
              Out of Stock
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6 space-y-3">
          {/* Category */}
          <p className="text-sm text-amber-600 font-semibold uppercase tracking-wide">
            {product.category}
          </p>

          {/* Product Name */}
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-gray-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Price and CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-3xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-amber-600 font-semibold group-hover:translate-x-2 transition-transform inline-flex items-center gap-2">
              View Details
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

