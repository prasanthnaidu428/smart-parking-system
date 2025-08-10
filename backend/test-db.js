require('dotenv').config();
const mongoose = require('mongoose');

const testDbConnection = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/parking-system';
  console.log(`[DB Test] Attempting to connect to: ${mongoUri}`);

  try {
    await mongoose.connect(mongoUri);
    console.log('[DB Test] SUCCESS: MongoDB connection successful!');
    await mongoose.disconnect();
    console.log('[DB Test] SUCCESS: Disconnected successfully.');
    process.exit(0);
  } catch (error) {
    console.error('[DB Test] FAILED: Could not connect to MongoDB.');
    console.error(error);
    process.exit(1);
  }
};

testDbConnection();
