const express = require("express");
const {
  getProducts,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} = require("../controllers/wishlistController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/products", protect, getProducts); // products I can save
router.get("/", protect, getWishlist); // my saved products
router.post("/:productId", protect, addToWishlist); // save a product
router.delete("/:productId", protect, removeFromWishlist); // remove a product

module.exports = router;