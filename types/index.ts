export interface Creator {
  _id: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface Donation {
  _id: string;
  creator: string | Creator;
  amount: number;
  currency: string;
  message?: string;
  isAnonymous: boolean;
  donorName?: string;
  status: 'pending' | 'succeeded' | 'failed' | 'refunded';
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'creator' | 'admin';
}

export interface Session {
  user: User;
  expires: string;
}