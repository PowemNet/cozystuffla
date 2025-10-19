'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProductById } from '@/lib/firebase/products';
import { Product } from '@/types';
import { FiShoppingCart, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { useCartStore } from '@/store/cartStore';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    async function fetchProduct() {
      if (!params.id || typeof params.id !== 'string') {
        setLoading(false);
        return;
      }

      try {
        const fetchedProduct = await getProductById(params.id);
        setProduct(fetchedProduct);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="text-6xl mb-6">😕</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-xl text-gray-600 mb-8">
            Sorry, we couldn&apos;t find the product you&apos;re looking for.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-amber-700 transition-all"
          >
            <FiArrowLeft size={20} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!product) return;
    
    addItem(product, quantity);
    setAddedToCart(true);
    
    // Reset the "added" state after 2 seconds
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        {/* Back Button */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold mb-8 transition-colors"
        >
          <FiArrowLeft size={20} />
          Back to Products
        </Link>

        {/* Product Details */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Product Image */}
            <div className="relative h-96 lg:h-auto bg-gray-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-red-500 text-white px-8 py-4 rounded-xl font-bold text-2xl shadow-xl">
                    Out of Stock
                  </span>
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-8 lg:p-12 space-y-6">
              {/* Category */}
              <p className="text-sm text-amber-600 font-bold uppercase tracking-wider">
                {product.category}
              </p>

              {/* Product Name */}
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="text-5xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </div>

              {/* Description */}
              <div className="border-t border-b border-gray-200 py-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              {product.inStock && (
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-gray-700">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold text-xl transition-colors"
                    >
                      −
                    </button>
                    <span className="text-2xl font-bold w-16 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold text-xl transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-5 rounded-xl font-bold text-xl transition-all disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-3 ${
                  addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-amber-600 text-white hover:bg-amber-700'
                }`}
              >
                {addedToCart ? (
                  <>
                    <FiCheck size={24} />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <FiShoppingCart size={24} />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </>
                )}
              </button>
              
              {/* View Cart Link */}
              {addedToCart && (
                <Link
                  href="/cart"
                  className="block text-center text-amber-600 hover:text-amber-700 font-semibold transition-colors"
                >
                  View Cart →
                </Link>
              )}

              {/* Note */}
              <p className="text-sm text-gray-500 italic">
                Handcrafted with love in Los Angeles. Each item is unique and made to order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

