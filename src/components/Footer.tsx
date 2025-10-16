import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-amber-500 mb-5">
              Cozy Stuff LA
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Handcrafted DIY items made with love in Los Angeles. Each piece
              is unique and carefully created.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/products"
                  className="text-gray-400 text-lg hover:text-amber-500 transition-colors"
                >
                  Shop Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 text-lg hover:text-amber-500 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="text-gray-400 text-lg hover:text-amber-500 transition-colors"
                >
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-5">Contact</h4>
            <ul className="space-y-3 text-gray-400 text-lg">
              <li>Los Angeles, CA</li>
              <li>
                <a
                  href="mailto:hello@cozycraftla.com"
                  className="hover:text-amber-500 transition-colors"
                >
                  hello@cozycraftla.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-lg">
          <p>&copy; {currentYear} Cozy Stuff LA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

