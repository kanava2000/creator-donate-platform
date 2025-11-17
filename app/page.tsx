import Link from 'next/link';
import { Heart, Users, TrendingUp, Shield } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-pink-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Support Your Favorite
            <span className="text-pink-500"> Creators</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Empower artists, musicians, streamers, and content creators with direct support. 
            Every donation makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/creators"
              className="bg-pink-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-pink-600 transition-colors shadow-lg hover:shadow-xl"
            >
              Explore Creators
            </Link>
            <Link
              href="/creators/new"
              className="bg-white text-pink-500 border-2 border-pink-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-pink-50 transition-colors"
            >
              Become a Creator
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose CreatorSupport?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-pink-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <Heart className="h-7 w-7 text-pink-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Direct Support
            </h3>
            <p className="text-gray-600">
              100% of your donation goes directly to the creator. No hidden fees.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-7 w-7 text-blue-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Secure Payments
            </h3>
            <p className="text-gray-600">
              Powered by Stripe. Your payment information is always protected.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <Users className="h-7 w-7 text-green-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Community Driven
            </h3>
            <p className="text-gray-600">
              Join a community of supporters helping creators thrive.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
              <TrendingUp className="h-7 w-7 text-purple-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Track Impact
            </h3>
            <p className="text-gray-600">
              See your contribution history and the impact you&apos;re making.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-pink-500 py-16 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-pink-100 text-lg mb-8">
            Start supporting creators today and be part of their journey.
          </p>
          <Link
            href="/creators"
            className="bg-white text-pink-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-pink-50 transition-colors inline-block shadow-lg"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-pink-500 mb-2">1000+</div>
            <div className="text-gray-600">Active Creators</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-pink-500 mb-2">$50K+</div>
            <div className="text-gray-600">Total Donations</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-pink-500 mb-2">5000+</div>
            <div className="text-gray-600">Happy Supporters</div>
          </div>
        </div>
      </section>
    </div>
  );
}