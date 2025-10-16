export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-xl text-gray-600">
            Handcrafted items made with love
          </p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="text-6xl mb-4">🕯️</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Coming Soon in Phase 3
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We&apos;re preparing an amazing product catalog for you. 
              Soon you&apos;ll be able to browse our handcrafted candles and DIY items!
            </p>
            <div className="pt-6">
              <span className="inline-block bg-amber-100 text-amber-800 px-6 py-3 rounded-lg font-semibold">
                Product Catalog in Development
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

