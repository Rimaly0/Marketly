const Product = require("../models/Product");

// BROWSE: get all products that are in stock, with optional filters
async function browseProducts(req, res) {
  try {
    // Filters come from the URL, e.g. /api/products?search=phone&category=Electronics
    const { search, category, minPrice, maxPrice } = req.query;

    // Start with only products that still have stock
    const filter = { stock: { $gt: 0 } };

    // Search by title (case-insensitive)
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Find the products, and replace the seller id with the seller's name and rating
    const products = await Product.find(filter)
      .populate("seller", "name averageRating")
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { browseProducts };