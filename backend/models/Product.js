// Mongoose lets us describe and query MongoDB documents
const mongoose = require("mongoose");

// The shape of one product (listing) in the database
const productSchema = new mongoose.Schema(
  {
    // id of the user who is selling it (links to the User collection)
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    // price in EGP, cannot be negative
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    imageUrl: { type: String, default: "" },
    // how many units are available, cannot be negative
    stock: { type: Number, required: true, min: 0 },
  },
  // automatically adds createdAt and updatedAt
  { timestamps: true }
);

// Create the "Product" model and export it so other files can use it
module.exports = mongoose.model("Product", productSchema);
