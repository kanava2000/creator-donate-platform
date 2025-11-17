'use client';

import Link from 'next/link';
import { Heart, Users } from 'lucide-react';
import { Creator } from '@/types';
import Image from 'next/image';

interface CreatorCardProps {
  creator: Creator;
}

export default function CreatorCard({ creator }: CreatorCardProps) {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount / 100);
  };

  return (
    <Link href={`/creators/${creator._id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer">
        {/* Avatar */}
        <div className="relative h-48 bg-linear-to-br from-pink-400 to-purple-500 flex items-center justify-center">
          {creator.avatar ? (
            <Image
              src={creator.avatar}
              alt={creator.displayName}
              fill
              className="object-cover"
            />
          ) : (
            <div className="text-white text-6xl font-bold">
              {creator.displayName.charAt(0).toUpperCase()}
            </div>
          )}
          
          {/* Category Badge */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
            {creator.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Display Name */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-pink-500 transition">
            {creator.displayName}
          </h3>

          {/* Bio */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 min-h-10">
            {creator.bio || 'No bio available'}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-2 text-pink-500">
              <Heart className="h-5 w-5" fill="currentColor" />
              <span className="font-semibold">
                {formatAmount(creator.totalDonations)}
              </span>
            </div>

            <div className="flex items-center space-x-2 text-gray-500">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">
                {creator.donationsCount} {creator.donationsCount === 1 ? 'supporter' : 'supporters'}
              </span>
            </div>
          </div>

          {/* Support Button */}
          <button className="mt-4 w-full bg-pink-500 text-white py-2.5 rounded-lg font-medium hover:bg-pink-600 transition-colors group-hover:shadow-lg">
            Support Creator
          </button>
        </div>
      </div>
    </Link>
  );
}