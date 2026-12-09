const mongoose = require("mongoose");

// Define how a review is stored in MongoDB
const reviewSchema = new mongoose.Schema(
  {
    // Each order can only have one review
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true,
    },

    // The buyer who writes the review
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // The seller receiving the review
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Rating between 1 and 5
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    // Written feedback
    comment: {
      type: String,
      default: "",
    },
  },

  // Automatically store creation and update dates
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);