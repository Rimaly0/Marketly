// Order model (buyer, seller, items, total, status)
const Order = require("../models/Order");

// Seller: see the orders that contain MY products
async function getSellerOrders(req, res) {
  try {
    // req.user.id comes from the protect middleware (the logged-in user)
    const orders = await Order.find({ seller: req.user.id })
      .populate("buyer", "name email") // replace the buyer id with name and email
      .sort({ createdAt: -1 }); // newest first
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Buyer: track MY own orders
async function getMyOrders(req, res) {
  try {
    const orders = await Order.find({ buyer: req.user.id })
      .populate("seller", "name") // show the seller's name
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Seller: set an order to shipped or delivered
async function updateOrderStatus(req, res) {
  try {
    const { status } = req.body;

    // Only these two values can be set by the seller
    if (status !== "shipped" && status !== "delivered") {
      return res.status(400).json({ message: "Status must be shipped or delivered" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Only the seller of this order can change it
    if (order.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: "This is not your order" });
    }

    // Keep the right order: pending -> shipped -> delivered
    if (status === "shipped" && order.status !== "pending") {
      return res.status(400).json({ message: "Only a pending order can be shipped" });
    }
    if (status === "delivered" && order.status !== "shipped") {
      return res.status(400).json({ message: "Only a shipped order can be delivered" });
    }

    order.status = status;
    await order.save();
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { getSellerOrders, getMyOrders, updateOrderStatus };