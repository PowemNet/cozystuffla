'use client';

import { useEffect, useState } from 'react';
import { getAvailableProducts } from '@/lib/firebase/products';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const fetchedProducts = await getAvailableProducts();
        setProducts(fetchedProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Our Products
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handcrafted candles and DIY items made with love in Los Angeles
          </p>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-8xl mb-6">🕯️</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                No Products Yet
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                We&apos;re preparing our amazing collection of handcrafted items. 
                Check back soon or add some products to get started!
              </p>
              <Link
                href="/admin/products/add"
                className="inline-block bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl"
              >
                Add Your First Product
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

