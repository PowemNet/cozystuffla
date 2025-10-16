'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <span className="text-3xl font-bold text-amber-600 transition-colors group-hover:text-amber-700">
              Cozy Stuff LA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <Link
              href="/"
              className="text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
            >
              About
            </Link>
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/cart"
              className="text-gray-700 hover:text-amber-600 transition-colors relative p-2"
              aria-label="Shopping Cart"
            >
              <FiShoppingCart size={26} />
              {/* Cart count badge - will be dynamic later */}
              <span className="absolute top-0 right-0 bg-amber-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
            <Link
              href="/account"
              className="text-gray-700 hover:text-amber-600 transition-colors p-2"
              aria-label="Account"
            >
              <FiUser size={26} />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 hover:text-amber-600 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 space-y-5 border-t border-gray-100">
            <Link
              href="/"
              className="block text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/products"
              className="block text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/about"
              className="block text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <div className="flex space-x-6 pt-5 border-t border-gray-100">
              <Link
                href="/cart"
                className="text-gray-700 hover:text-amber-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FiShoppingCart size={26} />
              </Link>
              <Link
                href="/account"
                className="text-gray-700 hover:text-amber-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FiUser size={26} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

