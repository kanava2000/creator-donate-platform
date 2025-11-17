'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { User, Mail, Shield, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader2 className="h-10 w-10 text-pink-500 animate-spin" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            My Profile
          </h1>
          <p className="text-gray-600">
            Manage your account settings
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          {/* Avatar */}
          <div className="flex items-center space-x-6 mb-8">
            <div className="bg-linear-to-br from-pink-400 to-purple-500 rounded-full w-24 h-24 flex items-center justify-center">
              <span className="text-white text-4xl font-bold">
                {session.user.username.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {session.user.username}
              </h2>
              <p className="text-gray-500 flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span className="capitalize">{session.user.role}</span>
              </p>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Username
              </label>
              <div className="flex items-center space-x-2 text-gray-900">
                <User className="h-5 w-5 text-gray-400" />
                <span className="font-medium">{session.user.username}</span>
              </div>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Email Address
              </label>
              <div className="flex items-center space-x-2 text-gray-900">
                <Mail className="h-5 w-5 text-gray-400" />
                <span className="font-medium">{session.user.email}</span>
              </div>
            </div>

            <div className="pb-4">
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Account Type
              </label>
              <div className="flex items-center space-x-2 text-gray-900">
                <Shield className="h-5 w-5 text-gray-400" />
                <span className="font-medium capitalize">{session.user.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            {session.user.role === 'user' && (
              <Link
                href="/creators"
                className="block w-full text-left px-4 py-3 bg-pink-50 text-pink-600 rounded-lg hover:bg-pink-100 transition font-medium"
              >
                Explore Creators to Support
              </Link>
            )}

            {session.user.role === 'creator' && (
              <Link
                href="/dashboard"
                className="block w-full text-left px-4 py-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition font-medium"
              >
                Go to Creator Dashboard
              </Link>
            )}

            <Link
              href="/"
              className="block w-full text-left px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition font-medium"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {/* Info Note */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Your account information is secure and encrypted. 
            If you need to make changes, please contact support.
          </p>
        </div>
      </div>
    </div>
  );
}