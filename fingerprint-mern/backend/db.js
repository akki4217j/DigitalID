const mongoose = require('mongoose');

// ── Your MongoDB Connection String ───────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fingerprint_db';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.error('❌ MongoDB Connection Error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;