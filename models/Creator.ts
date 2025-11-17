import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICreator extends Document {
  _id: string;
  user: mongoose.Types.ObjectId;
  displayName: string;
  bio?: string;
  avatar?: string;
  category: string;
  socialLinks?: {
    twitter?: string;
    instagram?: string;
    youtube?: string;
    twitch?: string;
    website?: string;
  };
  totalDonations: number;
  donationsCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CreatorSchema = new Schema<ICreator>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    displayName: {
      type: String,
      required: [true, 'Display name is required'],
      trim: true,
      minlength: [3, 'Display name must be at least 3 characters'],
      maxlength: [50, 'Display name cannot exceed 50 characters'],
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [500, 'Bio cannot exceed 500 characters'],
    },
    avatar: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Artist',
        'Musician',
        'Streamer',
        'Content Creator',
        'Developer',
        'Writer',
        'Podcaster',
        'Other',
      ],
      default: 'Other',
    },
    socialLinks: {
      twitter: { type: String, default: '' },
      instagram: { type: String, default: '' },
      youtube: { type: String, default: '' },
      twitch: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    totalDonations: {
      type: Number,
      default: 0,
      min: 0,
    },
    donationsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Індекс для швидкого пошуку
CreatorSchema.index({ displayName: 'text', bio: 'text' });
CreatorSchema.index({ category: 1 });
CreatorSchema.index({ totalDonations: -1 });

const Creator: Model<ICreator> =
  mongoose.models.Creator || mongoose.model<ICreator>('Creator', CreatorSchema);

export default Creator;