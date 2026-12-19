require("dotenv").config();
const mongoose = require("mongoose");

async function testConnection() {
  try {
    console.log("Testing MongoDB connection...");

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000
    });

    console.log("SUCCESS: MongoDB connected!");
    console.log("Database:", mongoose.connection.name);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.log("FAILED:", error.message);
    console.log("CAUSE:", error.cause);
    process.exit(1);
  }
}

testConnection();