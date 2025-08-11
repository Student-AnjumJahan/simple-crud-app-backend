const mongoose = require("mongoose")

const ProductSchema = mongoose.Schema({
    name: {type: String, require: [true, "Please enter product name"]},
    quantity: {type: Number, require: true, default: 0},
    price: {type: Number, require: true, default: 0},
    image: {type: String, require: false},
    createdAt:{type: Date, default:Date.now()},
    updatedAt:{type: Date, default:Date.now()},
    
    },
    {
        Timestamp: true
    }
);

const Product = mongoose.model("Product", ProductSchema);

module.exports = Product