const mongoose = require("mongoose");
let usingMemoryStore = false;

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.warn("[DB] No MONGO_URI set. Using in-memory storage.");
    usingMemoryStore = true;
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("[DB] MongoDB connected.");
  } catch (err) {
    console.error("[DB] Connection failed:", err.message);
    usingMemoryStore = true;
  }
};

const isUsingMemoryStore = () => usingMemoryStore;
module.exports = { connectDB, isUsingMemoryStore };