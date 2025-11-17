import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const creatorId = searchParams.get('creatorId');

    // Фільтр
    const matchFilter: Record<string, unknown> = { status: 'succeeded' };
    
    if (creatorId) {
      matchFilter.creator = creatorId;
    }

    // Агрегація для підрахунку загальної суми та кількості
    const result = await Donation.aggregate([
      { $match: matchFilter },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$amount' },
          totalCount: { $sum: 1 },
        },
      },
    ]);

    const summary = result[0] || { totalAmount: 0, totalCount: 0 };

    return NextResponse.json({
      totalAmount: summary.totalAmount,
      totalAmountFormatted: (summary.totalAmount / 100).toFixed(2),
      totalCount: summary.totalCount,
      currency: 'USD',
    });
  } catch (error) {
    console.error('Error fetching payment summary:', error);
    return NextResponse.json(
      { error: 'Failed to fetch payment summary' },
      { status: 500 }
    );
  }
}