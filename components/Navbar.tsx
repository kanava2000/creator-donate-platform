'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { User, LogOut, Heart, Menu, X, LayoutDashboard, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasCreatorProfile, setHasCreatorProfile] = useState(false);
  const [checkingProfile, setCheckingProfile] = useState(true);

  useEffect(() => {
    if (session) {
      checkCreatorProfile();
    } else {
      setCheckingProfile(false);
      setHasCreatorProfile(false);
    }
  }, [session]);

  const checkCreatorProfile = async () => {
    try {
      const res = await fetch('/api/creators/my-profile');
      const data = await res.json();
      setHasCreatorProfile(data.hasCreatorProfile);
    } catch (error) {
      console.error('Error checking creator profile:', error);
      setHasCreatorProfile(false);
    } finally {
      setCheckingProfile(false);
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-pink-500" fill="currentColor" />
              <span className="text-xl font-bold text-gray-900">
                CreatorSupport
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/creators"
              className="text-gray-700 hover:text-pink-500 px-3 py-2 rounded-md text-sm font-medium transition"
            >
              Explore Creators
            </Link>

            {status === 'loading' || checkingProfile ? (
              <div className="animate-pulse bg-gray-200 h-8 w-24 rounded"></div>
            ) : session ? (
              <>
                {/* Admin Button */}
                {session.user.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="flex items-center space-x-1 bg-yellow-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-yellow-600 transition"
                  >
                    <Shield className="h-4 w-4" />
                    <span>Admin</span>
                  </Link>
                )}

                {/* My Dashboard */}
                {hasCreatorProfile && (
                  <Link
                    href="/creator/dashboard"
                    className="flex items-center space-x-1 bg-pink-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-pink-600 transition"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>My Dashboard</span>
                  </Link>
                )}

                {/* Profile */}
                <Link
                  href="/profile"
                  className="flex items-center space-x-1 text-gray-700 hover:text-pink-500 px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  <User className="h-4 w-4" />
                  <span>{session.user.username}</span>
                </Link>

                {/* Sign Out */}
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="flex items-center space-x-1 text-gray-700 hover:text-red-500 px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/signin"
                  className="text-gray-700 hover:text-pink-500 px-3 py-2 rounded-md text-sm font-medium transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-pink-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-pink-600 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-pink-500"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/creators"
              className="block text-gray-700 hover:bg-pink-50 hover:text-pink-500 px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Explore Creators
            </Link>

            {session ? (
              <>
                {/* Admin Button Mobile */}
                {session.user.role === 'admin' && (
                  <Link
                    href="/admin"
                    className="block bg-yellow-500 text-white hover:bg-yellow-600 px-3 py-2 rounded-md text-base font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    👑 Admin Panel
                  </Link>
                )}

                {/* My Dashboard Mobile */}
                {hasCreatorProfile && (
                  <Link
                    href="/creator/dashboard"
                    className="block bg-pink-500 text-white hover:bg-pink-600 px-3 py-2 rounded-md text-base font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    My Dashboard
                  </Link>
                )}

                <Link
                  href="/profile"
                  className="block text-gray-700 hover:bg-pink-50 hover:text-pink-500 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profile ({session.user.username})
                </Link>

                <button
                  onClick={() => {
                    signOut({ callbackUrl: '/' });
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-red-600 hover:bg-red-50 px-3 py-2 rounded-md text-base font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/signin"
                  className="block text-gray-700 hover:bg-pink-50 hover:text-pink-500 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/signup"
                  className="block bg-pink-500 text-white hover:bg-pink-600 px-3 py-2 rounded-md text-base font-medium text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}