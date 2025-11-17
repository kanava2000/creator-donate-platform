'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import DonationForm from '@/components/DonationForm';
import { Creator, Donation } from '@/types';
import { Loader2, Users, Heart, Calendar, Twitter, Instagram, Youtube, Twitch, Globe } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CreatorProfilePage() {
  const params = useParams();
  const creatorId = params.id as string;

  const [creator, setCreator] = useState<Creator | null>(null);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [donationsLoading, setDonationsLoading] = useState(true);

  useEffect(() => {
    if (creatorId) {
      fetchCreator();
      fetchDonations();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [creatorId]);

  const fetchCreator = async () => {
    try {
      const response = await fetch(`/api/creators/${creatorId}`);
      const data = await response.json();

      if (response.ok) {
        setCreator(data.creator);
      }
    } catch (error) {
      console.error('Error fetching creator:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDonations = async () => {
    try {
      console.log('Fetching donations for creator:', creatorId);
      const response = await fetch(`/api/creators/${creatorId}/donations?limit=10`);
      const data = await response.json();
      console.log('Donations response:', data);

      if (response.ok) {
        setDonations(data.donations);
        console.log('Donations set:', data.donations);
      } else {
        console.error('Failed to fetch donations:', data);
      }
    } catch (error) {
      console.error('Error fetching donations:', error);
    } finally {
      setDonationsLoading(false);
    }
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
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader2 className="h-10 w-10 text-pink-500 animate-spin" />
      </div>
    );
  }

  if (!creator) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Creator not found</h1>
        <Link href="/creators" className="text-pink-500 hover:underline">
          Back to creators
        </Link>
      </div>
    );
  }

  const socialLinks = [
    { icon: Twitter, url: creator.socialLinks?.twitter, label: 'Twitter' },
    { icon: Instagram, url: creator.socialLinks?.instagram, label: 'Instagram' },
    { icon: Youtube, url: creator.socialLinks?.youtube, label: 'YouTube' },
    { icon: Twitch, url: creator.socialLinks?.twitch, label: 'Twitch' },
    { icon: Globe, url: creator.socialLinks?.website, label: 'Website' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/creators"
          className="inline-flex items-center text-pink-500 hover:text-pink-600 mb-6 font-medium"
        >
          ← Back to creators
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Creator Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Cover/Avatar */}
              <div className="relative h-64 bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
                {creator.avatar ? (
                  <Image
                    src={creator.avatar}
                    alt={creator.displayName}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="text-white text-8xl font-bold">
                    {creator.displayName.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {creator.displayName}
                    </h1>
                    <span className="inline-block bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-medium">
                      {creator.category}
                    </span>
                  </div>
                </div>

                {/* Bio */}
                {creator.bio && (
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {creator.bio}
                  </p>
                )}

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-pink-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 text-pink-500 mb-1">
                      <Heart className="h-5 w-5" fill="currentColor" />
                      <span className="text-sm font-medium">Total Raised</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {formatAmount(creator.totalDonations)}
                    </div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 text-purple-500 mb-1">
                      <Users className="h-5 w-5" />
                      <span className="text-sm font-medium">Supporters</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {creator.donationsCount}
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                {socialLinks.some((link) => link.url) && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Connect</h3>
                    <div className="flex flex-wrap gap-2">
                      {socialLinks.map((socialLink) => {
                        const IconComponent = socialLink.icon;
                        return socialLink.url ? (
                          <a
                            key={socialLink.label}
                            href={socialLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                            title={socialLink.label}
                          >
                            <IconComponent className="h-5 w-5 text-gray-700" />
                          </a>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Donations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Recent Supporters
              </h2>

              {donationsLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 text-pink-500 animate-spin" />
                </div>
              ) : donations.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No donations yet. Be the first to support!
                </p>
              ) : (
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <div
                      key={donation._id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-pink-300 transition"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="font-semibold text-gray-900">
                            {donation.donorName || 'Anonymous'}
                          </span>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(donation.createdAt)}</span>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-pink-500">
                          {formatAmount(donation.amount)}
                        </span>
                      </div>
                      {donation.message && (
                        <p className="text-gray-600 text-sm italic">
                          &ldquo;{donation.message}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Donation Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <DonationForm
                creatorId={creator._id}
                creatorName={creator.displayName}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}