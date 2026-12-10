const mongoose = require("mongoose");

// Order: one order per seller, created at checkout
const orderSchema = new mongoose.Schema(
  {
    // The user who bought
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // The user who sells these items
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // A copy of each item's title and price at the time of purchase
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        title: { type: String },
        price: { type: Number },
        quantity: { type: Number },
      },
    ],
    // Total price of this order in EGP
    total: { type: Number, required: true },
    // Order status (the seller changes it later)
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);