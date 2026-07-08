// config/db.js
// Handles MongoDB connection using Mongoose

const mongoose = require('mongoose');

/**
 * Connects to MongoDB using the URI defined in .env
 * Exits process on failure since the app cannot function without DB
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
