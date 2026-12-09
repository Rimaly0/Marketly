// The Product model lets us read and write the products collection
const Product = require("../models/Product");

// READ: get only the logged-in seller's listings
async function getMyListings(req, res) {
  try {
    // req.user.id was set by the protect middleware; newest first
    const products = await Product.find({ seller: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// CREATE: add a new listing
async function createListing(req, res) {
  try {
    // Take the form values sent by React
    const { title, description, price, category, stock } = req.body;

    // The seller comes from the token, not the form, so nobody can fake it
    const product = await Product.create({
      seller: req.user.id,
      title,
      description,
      price,
      category,
      stock,
    });
    res.status(201).json(product);
  } catch (error) {
    // For example: a required field is missing or the price is negative
    res.status(400).json({ message: error.message });
  }
}

// UPDATE: edit one of my listings
async function updateListing(req, res) {
  try {
    // req.params.id is the product id from the URL; it must also be mine
    const product = await Product.findOne({ _id: req.params.id, seller: req.user.id });
    if (!product) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // Copy the new values onto the product
    const { title, description, price, category, stock } = req.body;
    product.title = title;
    product.description = description;
    product.price = price;
    product.category = category;
    product.stock = stock;

    // save() checks the schema rules, then writes to the database
    await product.save();
    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// DELETE: remove one of my listings
async function deleteListing(req, res) {
  try {
    // Only deletes if the id matches AND I am the seller
    const product = await Product.findOneAndDelete({ _id: req.params.id, seller: req.user.id });
    if (!product) {
      return res.status(404).json({ message: "Listing not found" });
    }
    res.status(200).json({ message: "Listing deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Export the four functions so the routes file can use them
module.exports = { getMyListings, createListing, updateListing, deleteListing };