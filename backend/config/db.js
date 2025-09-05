const mongoose = require("mongoose");

/**
 * Connect to MongoDB using Mongoose.
 * Logs success or error messages to console.
 */
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1); // Exit process with failure
  }
}

module.exports = connectDB;
