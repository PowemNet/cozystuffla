import Link from 'next/link';
import { FiGift, FiHeart, FiMapPin } from 'react-icons/fi';
import { GiFlowerPot } from 'react-icons/gi';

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

      {/* What Makes Us Different Section */}
      <section className="py-32 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Makes Us Different
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Every product tells a story of sustainability, craftsmanship, and thoughtful design
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {/* Feature 1 - Eco-Friendly */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4 transform transition-all duration-300 hover:scale-110 hover:bg-green-200">
                <GiFlowerPot className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Eco-Friendly Materials</h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Made with soy wax and recycled jars, our products are kind to the planet
              </p>
            </div>

            {/* Feature 2 - Handmade in LA */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-100 rounded-full mb-4 transform transition-all duration-300 hover:scale-110 hover:bg-amber-200">
                <FiMapPin className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Handmade in LA</h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Crafted in small batches, locally made in Los Angeles with love and care
              </p>
            </div>

            {/* Feature 3 - Perfect Gifts */}
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-rose-100 rounded-full mb-4 transform transition-all duration-300 hover:scale-110 hover:bg-rose-200">
                <FiGift className="text-rose-600" size={32} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Perfect Gifts</h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Custom wrapping and seasonal designs make every purchase gift-ready
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Bold and spacious */}
      <section className="py-24 md:py-32 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Ready to Browse Our Collection?
          </h2>
          <p className="text-lg md:text-xl text-amber-50 leading-relaxed font-light">
            Explore our handcrafted candles and more
          </p>
          <div className="pt-6">
            <Link
              href="/products"
              className="inline-block bg-white text-amber-600 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
