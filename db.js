const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/productsdb");
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("Database connection failed:", error.message);
  }
}

module.exports = connectDB;
