const Cart = require("../models/Cart");
const Order = require("../models/Order");

// POST /api/checkout : turn my cart into orders (one order per seller)
async function checkout(req, res) {
  try {
    // Load my cart with the full product details
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product"
    );

    // Cannot check out an empty cart
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    // Check every item first, before creating anything
    for (const item of cart.items) {
      if (!item.product) {
        return res
          .status(400)
          .json({ message: "A product in your cart no longer exists" });
      }
      if (item.quantity > item.product.stock) {
        return res
          .status(400)
          .json({ message: "Not enough stock for " + item.product.title });
      }
    }

    // Group the cart items by seller: { sellerId: { items: [], total: 0 } }
    const groups = {};
    for (const item of cart.items) {
      const sellerId = item.product.seller.toString();

      if (!groups[sellerId]) {
        groups[sellerId] = { items: [], total: 0 };
      }

      // Copy the title and price into the order (they must not change later)
      groups[sellerId].items.push({
        product: item.product._id,
        title: item.product.title,
        price: item.product.price,
        quantity: item.quantity,
      });
      groups[sellerId].total += item.product.price * item.quantity;
    }

    // Create one order for each seller
    const createdOrders = [];
    for (const sellerId in groups) {
      const order = await Order.create({
        buyer: req.user.id,
        seller: sellerId,
        items: groups[sellerId].items,
        total: groups[sellerId].total,
      });
      createdOrders.push(order);
    }

    // Reduce the stock of every product that was bought
    for (const item of cart.items) {
      item.product.stock = item.product.stock - item.quantity;
      await item.product.save();
    }

    // Empty the cart
    cart.items = [];
    await cart.save();

    // Send the new orders back for the confirmation page
    res.status(201).json(createdOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { checkout };