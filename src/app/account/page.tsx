'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { FiMail, FiUser, FiLogOut, FiShoppingBag } from 'react-icons/fi';

export default function AccountPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-12">My Account</h1>
        
        <div className="grid gap-6">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-start justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold transition-colors"
              >
                <FiLogOut size={20} />
                <span>Sign Out</span>
              </button>
            </div>

            <div className="space-y-6">
              {/* Display Name */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-full">
                  <FiUser className="text-amber-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Full Name</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {user.displayName || 'Not set'}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full">
                  <FiMail className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email Address</p>
                  <p className="text-lg font-semibold text-gray-900">{user.email}</p>
                </div>
              </div>

              {/* Account Type */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Sign-in Method</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {user.providerData[0]?.providerId === 'google.com' ? 'Google' : 'Email/Password'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Orders Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <FiShoppingBag className="text-amber-600" size={28} />
                <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
              </div>
              <Link
                href="/orders"
                className="text-amber-600 hover:text-amber-700 font-semibold transition-colors"
              >
                View All →
              </Link>
            </div>
            <div className="text-center py-8">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-gray-600 text-lg mb-6">
                View all your past orders and track their status
              </p>
              <Link
                href="/orders"
                className="inline-block bg-amber-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-amber-700 transition-all"
              >
                View Orders
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

