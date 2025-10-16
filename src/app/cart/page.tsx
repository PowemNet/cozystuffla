export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-12">Shopping Cart</h1>
        
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your Cart is Empty
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Shopping cart functionality is coming in Phase 4. Soon you&apos;ll be 
              able to add items to your cart and checkout securely!
            </p>
            <div className="pt-6">
              <span className="inline-block bg-amber-100 text-amber-800 px-6 py-3 rounded-lg font-semibold">
                Cart Feature in Development
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

