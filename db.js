require('dotenv').config(); // This must be at the very top
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Database connected successfully');
  } catch (err) {
    console.error('Connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;