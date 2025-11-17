'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Home, Heart } from 'lucide-react';
import { Suspense } from 'react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  return (
    <div className="min-h-screen bg-linear-to-b from-green-50 to-white flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-500 rounded-full p-4">
            <CheckCircle className="h-16 w-16 text-white" />
          </div>
        </div>

        {/* Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Thank You! 🎉
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          Your donation was successful!
        </p>
        <p className="text-gray-500 mb-8">
          The creator will be notified of your generous support.
        </p>

        {/* Session ID */}
        {sessionId && (
          <div className="bg-gray-50 rounded-lg p-4 mb-8">
            <p className="text-xs text-gray-500 mb-1">Transaction ID</p>
            <p className="text-sm font-mono text-gray-700 break-all">
              {sessionId}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/creators"
            className="flex items-center justify-center space-x-2 w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition"
          >
            <Heart className="h-5 w-5" fill="currentColor" />
            <span>Support More Creators</span>
          </Link>

          <Link
            href="/"
            className="flex items-center justify-center space-x-2 w-full bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
          >
            <Home className="h-5 w-5" />
            <span>Go Home</span>
          </Link>
        </div>

        {/* Note */}
        <p className="text-xs text-gray-500 mt-8">
          A confirmation email has been sent to your email address.
        </p>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}