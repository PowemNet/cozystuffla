'use client';

import { useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FiCheckCircle, FiPackage, FiHome } from 'react-icons/fi';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');

  useEffect(() => {
    // Optional: Track conversion in analytics
    if (typeof window !== 'undefined' && orderId) {
      console.log('Order completed:', orderId);
    }
  }, [orderId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Success Icon */}
        <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-8">
          <FiCheckCircle className="text-green-600" size={56} />
        </div>

        {/* Success Message */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
          Order Successful!
        </h1>
        <p className="text-2xl text-gray-600 mb-8">
          Thank you for your purchase!
        </p>

        {/* Order Details */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <FiPackage size={24} />
              <p className="text-lg">
                Order ID: <span className="font-mono font-semibold">{orderId || 'Processing...'}</span>
              </p>
            </div>
            
            <div className="border-t border-gray-200 pt-6 mt-6">
              <p className="text-gray-600 leading-relaxed">
                We&apos;ve received your order and will send you a confirmation email shortly.
                You can track your order status in your account dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/account"
            className="inline-flex items-center justify-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl"
          >
            <FiPackage size={20} />
            View Order History
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-white text-amber-600 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-amber-600 hover:bg-amber-50 transition-all shadow-lg"
          >
            <FiHome size={20} />
            Back to Home
          </Link>
        </div>

        {/* Thank You Note */}
        <div className="mt-12 p-6 bg-amber-50 rounded-xl border border-amber-200">
          <p className="text-lg text-amber-900 font-semibold mb-2">
            🎉 We appreciate your business!
          </p>
          <p className="text-amber-800">
            Your handcrafted items will be prepared with care and shipped soon.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}

