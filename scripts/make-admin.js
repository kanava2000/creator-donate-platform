/* eslint-disable @typescript-eslint/no-require-imports */
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  role: String,
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

const makeAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');

    // Показати всіх користувачів
    const users = await User.find({});
    console.log('\n📋 All users in database:');
    users.forEach((user, index) => {
      console.log(`${index + 1}. Email: ${user.email}, Username: ${user.username}, Role: ${user.role}`);
    });

    // ПРАВИЛЬНИЙ EMAIL ↓
    const emailToMakeAdmin = 'kanava20@gmail.com'; 

    const user = await User.findOneAndUpdate(
      { email: emailToMakeAdmin },
      { role: 'admin' },
      { new: true }
    );

    if (user) {
      console.log(`\n✅ SUCCESS! User ${user.email} (${user.username}) is now ADMIN! 🎉`);
    } else {
      console.log(`\n❌ User with email ${emailToMakeAdmin} not found`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

makeAdmin();