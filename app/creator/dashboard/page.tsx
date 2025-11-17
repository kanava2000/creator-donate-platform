'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Loader2, Heart, Users, Edit, ExternalLink, Copy, Check } from 'lucide-react';
import Link from 'next/link';

interface Creator {
  _id: string;
  displayName: string;
  totalDonations: number;
  donationsCount: number;
}

interface Donation {
  _id: string;
  donorName?: string;
  amount: number;
  message?: string;
  createdAt: string;
}

export default function CreatorDashboard() {
  const { status } = useSession();
  const router = useRouter();
  const [creator, setCreator] = useState<Creator | null>(null);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const fetchDonations = useCallback(async (creatorId: string) => {
    try {
      const res = await fetch(`/api/creators/${creatorId}/donations?limit=50`);
      const data = await res.json();
      if (res.ok) {
        setDonations(data.donations);
      }
    } catch (error) {
      console.error('Error fetching donations:', error);
    }
  }, []);

  const fetchCreatorProfile = useCallback(async () => {
    try {
      const res = await fetch('/api/creators/my-profile');
      const data = await res.json();

      if (data.hasCreatorProfile) {
        setCreator(data.creator);
        fetchDonations(data.creator._id);
      } else {
        // Немає профілю - redirect на створення
        router.push('/creators/new');
      }
    } catch (error) {
      console.error('Error fetching creator profile:', error);
    } finally {
      setLoading(false);
    }
  }, [router, fetchDonations]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    } else if (status === 'authenticated') {
      fetchCreatorProfile();
    }
  }, [status, router, fetchCreatorProfile]);

  const copyProfileLink = () => {
    if (!creator) return;
    const link = `${window.location.origin}/creators/${creator._id}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount / 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-pink-500 animate-spin" />
      </div>
    );
  }

  if (!creator) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Creator Dashboard
              </h1>
              <p className="text-gray-600">
                Welcome back, <span className="font-semibold">{creator.displayName}</span>!
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/creators/${creator._id}`}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                <ExternalLink className="h-4 w-4" />
                View Public Profile
              </Link>
              <Link
                href={`/creators/${creator._id}/edit`}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                <Edit className="h-4 w-4" />
                Edit Profile
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-2">
              <Heart className="h-6 w-6 text-pink-500" fill="currentColor" />
              <h3 className="text-sm font-medium text-gray-600">Total Raised</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {formatAmount(creator.totalDonations)}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-2">
              <Users className="h-6 w-6 text-purple-500" />
              <h3 className="text-sm font-medium text-gray-600">Supporters</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {creator.donationsCount}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-2">
              <ExternalLink className="h-6 w-6 text-blue-500" />
              <h3 className="text-sm font-medium text-gray-600">Share Link</h3>
            </div>
            <button
              onClick={copyProfileLink}
              className="flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium transition"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>

        {/* Recent Donations */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Recent Donations
          </h2>

          {donations.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-2">No donations yet</p>
              <p className="text-gray-400 text-sm">
                Share your profile to start receiving support!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Supporter</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Message</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr key={donation._id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                      <td className="py-3 px-4">
                        <span className="font-medium text-gray-900">
                          {donation.donorName || 'Anonymous'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-bold text-pink-500">
                          {formatAmount(donation.amount)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600 max-w-md truncate">
                        {donation.message || '-'}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">
                        {formatDate(donation.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}