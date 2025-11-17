import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import Creator from '@/models/Creator';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

// GET - отримати всіх креаторів
export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const skip = (page - 1) * limit;

    // Фільтри
    const query: Record<string, unknown> = { isActive: true };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { displayName: { $regex: search, $options: 'i' } },
        { bio: { $regex: search, $options: 'i' } },
      ];
    }

    // Запит до БД
    const creators = await Creator.find(query)
      .sort({ totalDonations: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Creator.countDocuments(query);

    return NextResponse.json({
      creators,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasMore: skip + creators.length < total,
      },
    });
  } catch (error) {
    console.error('Error fetching creators:', error);
    return NextResponse.json(
      { error: 'Failed to fetch creators' },
      { status: 500 }
    );
  }
}

// POST - створити профіль креатора
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    // Перевірка чи вже є профіль креатора
    const existingCreator = await Creator.findOne({ user: session.user.id });

    if (existingCreator) {
      return NextResponse.json(
        { error: 'Creator profile already exists' },
        { status: 409 }
      );
    }

    const { displayName, bio, category, socialLinks, avatar } = await request.json();

    // Валідація
    if (!displayName || !category) {
      return NextResponse.json(
        { error: 'Display name and category are required' },
        { status: 400 }
      );
    }

    // Створення профілю креатора
    const creator = await Creator.create({
      user: session.user.id,
      displayName,
      bio: bio || '',
      category,
      socialLinks: socialLinks || {},
      avatar: avatar || '',
    });

    return NextResponse.json(
      {
        message: 'Creator profile created successfully',
        creator,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating creator:', error);
    return NextResponse.json(
      { error: 'Failed to create creator profile' },
      { status: 500 }
    );
  }
}