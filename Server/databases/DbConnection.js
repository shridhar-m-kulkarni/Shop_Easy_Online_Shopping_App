const mongoose = require("mongoose")
require("dotenv").config();

mongoose.connect(process.env.USER_DB_KEY)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });