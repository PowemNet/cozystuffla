import Link from 'next/link';
import { FiShoppingBag, FiHeart, FiTruck } from 'react-icons/fi';

export default function Home() {
  return (
    <div>
      {/* Hero Section - Extra spacious */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-32 md:py-40 lg:py-48">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center space-y-10">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 leading-tight tracking-tight">
              Handcrafted with Love
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-light">
              Discover unique DIY candles and handmade items, 
              each piece carefully crafted in Los Angeles
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Link
                href="/products"
                className="w-full sm:w-auto bg-amber-600 text-white px-12 py-5 rounded-xl font-semibold text-xl hover:bg-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
              >
                Shop Now
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto bg-white text-amber-600 px-12 py-5 rounded-xl font-semibold text-xl border-2 border-amber-600 hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - More breathing room */}
      <section className="py-32 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 lg:gap-24">
            {/* Feature 1 */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-amber-100 rounded-full mb-4 transform transition-all duration-300 hover:scale-110 hover:bg-amber-200">
                <FiHeart className="text-amber-600" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">Handmade Quality</h3>
              <p className="text-gray-600 text-xl leading-relaxed">
                Each item is carefully crafted by hand with attention to detail
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-amber-100 rounded-full mb-4 transform transition-all duration-300 hover:scale-110 hover:bg-amber-200">
                <FiShoppingBag className="text-amber-600" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">Unique Designs</h3>
              <p className="text-gray-600 text-xl leading-relaxed">
                One-of-a-kind pieces you won&apos;t find anywhere else
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-amber-100 rounded-full mb-4 transform transition-all duration-300 hover:scale-110 hover:bg-amber-200">
                <FiTruck className="text-amber-600" size={40} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">Fast Shipping</h3>
              <p className="text-gray-600 text-xl leading-relaxed">
                Quick and secure delivery right to your door
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Bold and spacious */}
      <section className="py-32 md:py-40 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center space-y-8">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Ready to Browse Our Collection?
          </h2>
          <p className="text-2xl md:text-3xl text-amber-50 leading-relaxed font-light">
            Explore our handcrafted candles and more
          </p>
          <div className="pt-8">
            <Link
              href="/products"
              className="inline-block bg-white text-amber-600 px-12 py-5 rounded-xl font-semibold text-xl hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
