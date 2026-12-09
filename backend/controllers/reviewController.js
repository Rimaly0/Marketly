const mongoose = require("mongoose");
const Review = require("../models/Review");
const Order = require("../models/Order");
const User = require("../models/User");

// Create a new review
async function createReview(req, res) {
  try {
    const { orderId, rating, comment } = req.body;
    const reviewerId = req.user.id;

    // Validate the order ID
    if (!mongoose.isValidObjectId(orderId)) {
      return res.status(400).json({ message: "Invalid order ID" });
    }

    // Check that the rating is between 1 and 5
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be from 1 to 5" });
    }

    // Find the order
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Only the buyer can review the order
    if (order.buyer.toString() !== reviewerId) {
      return res.status(403).json({ message: "You cannot review this order" });
    }

    // Only delivered orders can be reviewed
    if (order.status !== "delivered") {
      return res.status(400).json({ message: "Order is not delivered yet" });
    }

    // Prevent duplicate reviews
    const existingReview = await Review.findOne({ order: orderId });

    if (existingReview) {
      return res.status(400).json({ message: "Order already reviewed" });
    }

    // Save the review
    const review = await Review.create({
      order: orderId,
      reviewer: reviewerId,
      seller: order.seller,
      rating: rating,
      comment: comment || "",
    });

    // Find all reviews for this seller
    const reviews = await Review.find({ seller: order.seller });

    // Calculate the seller's average rating
    let total = 0;

    for (const item of reviews) {
      total += item.rating;
    }

    const averageRating = total / reviews.length;

    // Update the seller's rating information
    await User.findByIdAndUpdate(order.seller, {
      averageRating: averageRating,
      ratingCount: reviews.length,
    });

    res.status(201).json(review);

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Order already reviewed" });
    }

    res.status(500).json({ message: "Failed to create review" });
  }
}

// Get all reviews for a seller
async function getSellerReviews(req, res) {
  try {
    const sellerId = req.params.sellerId;

    if (!mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ message: "Invalid seller ID" });
    }

    // Get the seller's public rating information
    const seller = await User.findById(sellerId)
      .select("name averageRating ratingCount");

    if (!seller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    // Get reviews with the reviewers' names
    const reviews = await Review.find({ seller: sellerId })
      .populate("reviewer", "name")
      .sort({ createdAt: -1 });

    res.json({ seller, reviews });

  } catch (error) {
    res.status(500).json({ message: "Failed to load reviews" });
  }
}

// Get delivered orders that the buyer has not reviewed
async function getReviewableOrders(req, res) {
  try {
    const reviewerId = req.user.id;

    const reviews = await Review.find({ reviewer: reviewerId });

    const reviewedOrderIds = reviews.map((review) => review.order);

    const orders = await Order.find({
      buyer: reviewerId,
      status: "delivered",
      _id: { $nin: reviewedOrderIds },
    }).populate("seller", "name");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: "Failed to load orders" });
  }
}

module.exports = {
  createReview,
  getSellerReviews,
  getReviewableOrders,
};