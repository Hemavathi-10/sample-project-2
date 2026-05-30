const mongoose = require("mongoose");

const FoodOrderSchema = new mongoose.Schema({
  foodName: String,
  quantity: Number,
  location: String,
  price: Number
});

module.exports = mongoose.model("FoodOrder", FoodOrderSchema);