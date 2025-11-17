import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';
import mongoose from 'mongoose';

// GET - отримати донати конкретного креатора
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id } = await params; // ✅ Додали await!
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;

    console.log('🔍 Fetching donations for creator ID:', id);

    // Валідація ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.error('❌ Invalid ObjectId:', id);
      return NextResponse.json(
        { error: 'Invalid creator ID' },
        { status: 400 }
      );
    }

    // Запит тільки успішних донатів
    const query = {
      creator: new mongoose.Types.ObjectId(id),
      status: 'succeeded',
    };

    console.log('📦 Query:', query);

    const donations = await Donation.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('donor', 'username')
      .lean();

    console.log('✅ Found donations:', donations.length);

    const total = await Donation.countDocuments(query);

    // Приховати особисту інформацію для анонімних донатів
    const sanitizedDonations = donations.map((donation) => ({
      _id: donation._id,
      amount: donation.amount,
      currency: donation.currency,
      message: donation.message,
      isAnonymous: donation.isAnonymous,
      donorName: donation.isAnonymous ? 'Anonymous' : donation.donorName,
      createdAt: donation.createdAt,
    }));

    return NextResponse.json({
      donations: sanitizedDonations,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasMore: skip + donations.length < total,
      },
    });
  } catch (error) {
    console.error('Error fetching donations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch donations' },
      { status: 500 }
    );
  }
}