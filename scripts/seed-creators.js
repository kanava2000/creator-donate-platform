/* eslint-disable @typescript-eslint/no-require-imports */
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

const CreatorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Видалено unique: true
  displayName: String,
  bio: String,
  avatar: String,
  category: String,
  socialLinks: {
    twitter: String,
    instagram: String,
    youtube: String,
    twitch: String,
    website: String,
  },
  totalDonations: { type: Number, default: 0 },
  donationsCount: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Creator = mongoose.models.Creator || mongoose.model('Creator', CreatorSchema);

const testCreators = [
  {
    displayName: 'Alex Music',
    bio: 'Professional musician creating covers and original songs. Join me on my musical journey!',
    category: 'Musician',
    avatar: 'https://i.pravatar.cc/300?img=12',
    socialLinks: {
      youtube: 'https://youtube.com/@alexmusic',
      instagram: 'https://instagram.com/alexmusic',
    },
    totalDonations: 15000,
    donationsCount: 45,
  },
  {
    displayName: 'Sarah Art',
    bio: 'Digital artist specializing in character design and illustrations. Commissions open!',
    category: 'Artist',
    avatar: 'https://i.pravatar.cc/300?img=5',
    socialLinks: {
      twitter: 'https://twitter.com/sarahart',
      instagram: 'https://instagram.com/sarahart',
    },
    totalDonations: 8500,
    donationsCount: 32,
  },
  {
    displayName: 'GameMaster Pro',
    bio: 'Live streaming games daily! Join the community for epic gameplay and chill vibes.',
    category: 'Streamer',
    avatar: 'https://i.pravatar.cc/300?img=33',
    socialLinks: {
      twitch: 'https://twitch.tv/gamemasterpro',
      twitter: 'https://twitter.com/gamemasterpro',
    },
    totalDonations: 25000,
    donationsCount: 120,
  },
  {
    displayName: 'Code with Emma',
    bio: 'Full-stack developer creating tutorials and open-source projects. Let\'s code together!',
    category: 'Developer',
    avatar: 'https://i.pravatar.cc/300?img=9',
    socialLinks: {
      website: 'https://codewithemma.dev',
      youtube: 'https://youtube.com/@codewithemma',
      twitter: 'https://twitter.com/codewithemma',
    },
    totalDonations: 12000,
    donationsCount: 67,
  },
  {
    displayName: 'The Story Pod',
    bio: 'Weekly podcast exploring fascinating stories from around the world. New episodes every Monday!',
    category: 'Podcaster',
    avatar: 'https://i.pravatar.cc/300?img=68',
    socialLinks: {
      website: 'https://thestorypod.com',
      twitter: 'https://twitter.com/thestorypod',
    },
    totalDonations: 6800,
    donationsCount: 28,
  },
];

const seedCreators = async () => {
  try {
    await connectDB();
    
    // Видаляємо колекцію повністю (з індексами)
    await Creator.collection.drop().catch(() => console.log('Collection does not exist yet'));
    console.log('🗑️  Collection dropped');
    
    // Додаємо нові
    await Creator.insertMany(testCreators);
    console.log('✅ 5 test creators added!');
    
    console.log('\n📋 Creators:');
    testCreators.forEach((creator, index) => {
      console.log(`${index + 1}. ${creator.displayName} (${creator.category})`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding creators:', error);
    process.exit(1);
  }
};

seedCreators();