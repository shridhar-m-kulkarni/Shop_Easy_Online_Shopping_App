
const mongoose = require("mongoose");
require("dotenv").config();

let connectionPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.USER_DB_KEY) {
    throw new Error("USER_DB_KEY environment variable is missing");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.USER_DB_KEY)
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;

  console.log("MongoDB connected successfully");
};

module.exports = connectDB;
