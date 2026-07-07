const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const makeAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOneAndUpdate(
      { email: 'rufaidasalman@gmail.com' },  
      { role: 'admin' },
      { new: true }
    );

    if (user) {
      console.log(' User updated to admin:', user.email, user.role);
    } else {
      console.log('User not found');
    }

    process.exit();
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

makeAdmin();