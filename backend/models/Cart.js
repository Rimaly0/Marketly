const mongoose = require("mongoose");

// Cart: one cart per user, holding a list of items
const cartSchema = new mongoose.Schema({
  // The user who owns this cart (only one cart per user)
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  // Each item is a product id and how many the user wants
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      quantity: { type: Number, required: true, min: 1 },
    },
  ],
});

module.exports = mongoose.model("Cart", cartSchema);