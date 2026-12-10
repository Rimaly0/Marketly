const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getSellerOrders,
  getMyOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

// All order routes need a logged-in user
router.get("/seller", protect, getSellerOrders); // orders for my products
router.get("/mine", protect, getMyOrders); // my own orders as a buyer
router.put("/:id/status", protect, updateOrderStatus); // set shipped or delivered

module.exports = router;