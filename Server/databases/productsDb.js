const mongoose = require("mongoose")


const productSchema = mongoose.Schema({
    category : {
        type : String,
        required : true
    },

    Product_Name : {
        type : String,
        required : true
    },

    Price :{
        type : Number,
        required : true
    },

    stock : {
        type : Number,
        required : true
    },

    product_image : {
        type : String,
        required : true
    }

})

    module.exports = mongoose.model("product",productSchema)
