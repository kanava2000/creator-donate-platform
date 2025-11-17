'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Heart, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface DonationFormProps {
  creatorId: string;
  creatorName: string;
}

export default function DonationForm({ creatorId, creatorName }: DonationFormProps) {
  const { data: session, status } = useSession();
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const presetAmounts = [5, 10, 20, 50];

  const handlePresetClick = (preset: number) => {
    setAmount(preset.toString());
    setCustomAmount('');
    setError('');
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setAmount(value);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const donationAmount = parseFloat(amount);

    // Валідація
    if (!donationAmount || donationAmount < 0.5) {
      setError('Minimum donation amount is $0.50');
      return;
    }

    if (donationAmount > 10000) {
      setError('Maximum donation amount is $10,000');
      return;
    }

    setLoading(true);

    try {
      // Конвертуємо в центи
      const amountInCents = Math.round(donationAmount * 100);

      const response = await fetch('/api/payments/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amountInCents,
          currency: 'usd',
          creatorId,
          message: message.trim(),
          isAnonymous,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Редірект на Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      console.error('Donation error:', err);
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  };

  // Показуємо loading під час перевірки сесії
  if (status === 'loading') {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 text-pink-500 animate-spin" />
        </div>
      </div>
    );
  }

  // Якщо не авторизований - показуємо заглушку
  if (!session) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Heart className="h-8 w-8 text-pink-500" fill="currentColor" />
          <h2 className="text-2xl font-bold text-gray-900">
            Support {creatorName}
          </h2>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 text-center space-y-4">
          <div className="text-gray-400 mb-4">
            <Heart className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            Sign in to support this creator
          </h3>
          <p className="text-gray-600 text-sm">
            Create an account or sign in to make a donation and show your support!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link
              href="/auth/signin"
              className="flex-1 bg-pink-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-pink-600 transition text-center"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="flex-1 bg-white border-2 border-pink-500 text-pink-500 py-3 px-6 rounded-lg font-semibold hover:bg-pink-50 transition text-center"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Якщо авторизований - показуємо форму
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <Heart className="h-8 w-8 text-pink-500" fill="currentColor" />
        <h2 className="text-2xl font-bold text-gray-900">
          Support {creatorName}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Preset Amounts */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choose Amount
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`py-3 px-4 rounded-lg font-semibold transition ${
                  amount === preset.toString()
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                ${preset}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Amount */}
        <div>
          <label htmlFor="customAmount" className="block text-sm font-medium text-gray-700 mb-2">
            Or Enter Custom Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              $
            </span>
            <input
              type="number"
              id="customAmount"
              value={customAmount}
              onChange={(e) => handleCustomAmountChange(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0.50"
              max="10000"
              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Minimum: $0.50 • Maximum: $10,000
          </p>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
            Message (Optional)
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Leave a supportive message..."
            maxLength={500}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition resize-none"
          />
          <p className="text-xs text-gray-500 mt-1 text-right">
            {message.length}/500
          </p>
        </div>

        {/* Anonymous */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="anonymous"
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
            className="h-4 w-4 text-pink-500 focus:ring-pink-500 border-gray-300 rounded"
          />
          <label htmlFor="anonymous" className="ml-2 block text-sm text-gray-700">
            Make this donation anonymous
          </label>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !amount}
          className="w-full bg-pink-500 text-white py-4 rounded-lg font-semibold hover:bg-pink-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Heart className="h-5 w-5" fill="currentColor" />
              <span>Support with ${amount || '0.00'}</span>
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 text-center">
          Secured by Stripe • Your card info is never stored
        </p>
      </form>
    </div>
  );
}