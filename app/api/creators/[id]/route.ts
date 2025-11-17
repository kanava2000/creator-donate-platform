import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import dbConnect from '@/lib/db';
import Creator from '@/models/Creator';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import mongoose from 'mongoose';

// GET - отримати одного креатора за ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id } = await params; // ← AWAIT тут!
    
    console.log('🔍 Received ID:', id);
    console.log('🔍 ID type:', typeof id);
    console.log('🔍 ID length:', id?.length);
    console.log('🔍 Is valid?:', mongoose.Types.ObjectId.isValid(id));

    // Валідація ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid creator ID' },
        { status: 400 }
      );
    }

    const creator = await Creator.findById(id).lean();

    if (!creator) {
      return NextResponse.json(
        { error: 'Creator not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ creator });
  } catch (error) {
    console.error('Error fetching creator:', error);
    return NextResponse.json(
      { error: 'Failed to fetch creator' },
      { status: 500 }
    );
  }
}

// PUT - оновити профіль креатора
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { id } = await params; // ← AWAIT тут!

    // Валідація ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid creator ID' },
        { status: 400 }
      );
    }

    const creator = await Creator.findById(id);

    if (!creator) {
      return NextResponse.json(
        { error: 'Creator not found' },
        { status: 404 }
      );
    }

    // Перевірка прав доступу
    if (creator.user.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: You can only edit your own profile' },
        { status: 403 }
      );
    }

    const { displayName, bio, category, socialLinks, avatar, isActive } = await request.json();

    // Оновлення полів
    if (displayName) creator.displayName = displayName;
    if (bio !== undefined) creator.bio = bio;
    if (category) creator.category = category;
    if (socialLinks) creator.socialLinks = socialLinks;
    if (avatar !== undefined) creator.avatar = avatar;
    if (isActive !== undefined && session.user.role === 'admin') {
      creator.isActive = isActive;
    }

    await creator.save();

    return NextResponse.json({
      message: 'Creator profile updated successfully',
      creator,
    });
  } catch (error) {
    console.error('Error updating creator:', error);
    return NextResponse.json(
      { error: 'Failed to update creator profile' },
      { status: 500 }
    );
  }
}

// DELETE - видалити профіль креатора
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { id } = await params; // ← AWAIT тут!

    // Валідація ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid creator ID' },
        { status: 400 }
      );
    }

    const creator = await Creator.findById(id);

    if (!creator) {
      return NextResponse.json(
        { error: 'Creator not found' },
        { status: 404 }
      );
    }

    // Перевірка прав доступу
    if (creator.user.toString() !== session.user.id && session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden: You can only delete your own profile' },
        { status: 403 }
      );
    }

    await Creator.findByIdAndDelete(id);

    return NextResponse.json({
      message: 'Creator profile deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting creator:', error);
    return NextResponse.json(
      { error: 'Failed to delete creator profile' },
      { status: 500 }
    );
  }
}
