const mongoose = require("mongoose")
require("dotenv").config();

mongoose.connect(process.env.USER_DB_KEY)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

const userSchema = mongoose.Schema({
    username : {
        type : String,
        required : true
        
    },

    email:{
        type : String,
        required : true,
        unique : true
    },
    password : {
        type:String,
        required : true
    }

})

module.exports = mongoose.model("user",userSchema)