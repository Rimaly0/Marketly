const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createReview,
  getSellerReviews,
  getReviewableOrders,
} = require("../controllers/reviewController");

// Submit a review (login required)
router.post("/", protect, createReview);

// Get delivered orders eligible for reviews
router.get("/eligible", protect, getReviewableOrders);

// View a seller's reviews (public)
router.get("/seller/:sellerId", getSellerReviews);

module.exports = router;
