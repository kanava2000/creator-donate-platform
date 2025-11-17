import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IDonation extends Document {
  _id: string;
  donor?: mongoose.Types.ObjectId;
  creator: mongoose.Types.ObjectId;
  amount: number;
  currency: string;
  message?: string;
  isAnonymous: boolean;
  donorName?: string;
  donorEmail?: string;
  status: 'pending' | 'succeeded' | 'failed' | 'refunded';
  stripeSessionId: string;
  stripePaymentIntentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    donor: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: 'Creator',
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [50, 'Minimum donation is $0.50'],
    },
    currency: {
      type: String,
      required: true,
      default: 'usd',
      lowercase: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, 'Message cannot exceed 500 characters'],
    },
    isAnonymous: {
      type: Boolean,
      default: false,
    },
    donorName: {
      type: String,
      trim: true,
    },
    donorEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },
    status: {
      type: String,
      enum: ['pending', 'succeeded', 'failed', 'refunded'],
      default: 'pending',
    },
    stripeSessionId: {
      type: String,
      required: true,
      unique: true,
    },
    stripePaymentIntentId: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Індекси для швидкого пошуку
DonationSchema.index({ creator: 1, createdAt: -1 });
DonationSchema.index({ donor: 1, createdAt: -1 });
DonationSchema.index({ status: 1 });
DonationSchema.index({ stripeSessionId: 1 });

const Donation: Model<IDonation> =
  mongoose.models.Donation || mongoose.model<IDonation>('Donation', DonationSchema);

export default Donation;