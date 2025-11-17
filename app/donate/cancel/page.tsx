'use client';

import Link from 'next/link';
import { XCircle, ArrowLeft, Heart } from 'lucide-react';

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-red-50 to-white flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center">
        {/* Cancel Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-500 rounded-full p-4">
            <XCircle className="h-16 w-16 text-white" />
          </div>
        </div>

        {/* Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Payment Cancelled
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          Your donation was not completed.
        </p>
        <p className="text-gray-500 mb-8">
          No charges were made to your account. You can try again anytime.
        </p>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center space-x-2 w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Go Back and Try Again</span>
          </button>

          <Link
            href="/creators"
            className="flex items-center justify-center space-x-2 w-full bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
          >
            <Heart className="h-5 w-5" />
            <span>Explore Creators</span>
          </Link>

          <Link
            href="/"
            className="block text-gray-500 hover:text-gray-700 py-2 font-medium"
          >
            Return Home
          </Link>
        </div>

        {/* Support Note */}
        <div className="mt-8 bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">
            <strong>Need help?</strong> If you encountered any issues, please contact support.
          </p>
        </div>
      </div>
    </div>
  );
}