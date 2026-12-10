const express = require("express");
const {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getCart); // show my cart
router.post("/", protect, addToCart); // add a product
router.put("/:productId", protect, updateQuantity); // change quantity
router.delete("/:productId", protect, removeFromCart); // remove a product

module.exports = router;