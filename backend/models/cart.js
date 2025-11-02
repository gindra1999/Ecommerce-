const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  productId: {
    type: Number, // since your product has id: 120 (not ObjectId)
    required: true,
  },
  title: String,
  price: Number,
  description: String,
  category: {
    id: Number,
    name: String,
    slug: String,
    image: String,
  },
  images: [String],
  quantity: {
    type: Number,
    default: 1,
    min: 1,
  },
});

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // keep if you have users
      required: true,
      unique: true,
    },
    items: [cartItemSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart", cartSchema);
