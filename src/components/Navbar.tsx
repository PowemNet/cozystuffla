'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const { user, signOut } = useAuth();
  const router = useRouter();
  const itemCount = useCartStore((state) => state.getItemCount());

  // Ensure client-side only rendering to avoid hydration issues
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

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
            {user && (
              <Link
                href="/orders"
                className="text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
              >
                Orders
              </Link>
            )}
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/cart"
              className="text-gray-700 hover:text-amber-600 transition-colors relative p-2"
              aria-label="Shopping Cart"
            >
              <FiShoppingCart size={26} />
              {/* Cart count badge */}
              {isClient && itemCount > 0 && (
                <span className="absolute top-0 right-0 bg-amber-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/account"
                  className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
                  aria-label="Account"
                >
                  {user.displayName || 'Account'}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="text-gray-700 hover:text-red-600 transition-colors p-2"
                  aria-label="Sign Out"
                >
                  <FiLogOut size={22} />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-amber-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-700 transition-all"
              >
                Sign In
              </Link>
            )}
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
            {user && (
              <Link
                href="/orders"
                className="block text-lg text-gray-700 hover:text-amber-600 transition-colors font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Orders
              </Link>
            )}
            <div className="pt-5 border-t border-gray-100 space-y-4">
              <Link
                href="/cart"
                className="flex items-center gap-3 text-gray-700 hover:text-amber-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FiShoppingCart size={24} />
                <span>Cart</span>
              </Link>
              
              {user ? (
                <>
                  <Link
                    href="/account"
                    className="flex items-center gap-3 text-gray-700 hover:text-amber-600 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FiUser size={24} />
                    <span>{user.displayName || 'Account'}</span>
                  </Link>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 text-red-600 hover:text-red-700 transition-colors w-full text-left"
                  >
                    <FiLogOut size={24} />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="block bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-all text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

