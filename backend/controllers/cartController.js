const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Helper: load the user's cart with full product details and calculate the total
async function loadCart(userId) {
  const cart = await Cart.findOne({ user: userId }).populate(
    "items.product",
    "title price stock imageUrl seller"
  );

  // No cart yet means an empty cart
  if (!cart) {
    return { items: [], total: 0 };
  }

  // Keep only items whose product still exists in the database
  const items = cart.items.filter((item) => item.product);

  // Total = sum of price x quantity for every item
  let total = 0;
  items.forEach((item) => {
    total += item.product.price * item.quantity;
  });

  return { items, total };
}

// GET /api/cart : show my cart
async function getCart(req, res) {
  try {
    const cart = await loadCart(req.user.id);
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// POST /api/cart : add a product to my cart
async function addToCart(req, res) {
  try {
    const { productId, quantity } = req.body;
    const qty = Number(quantity) || 1;

    if (qty < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    // Make sure the product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Find my cart, or make a new empty one
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    // Check if this product is already in the cart
    const existing = cart.items.find(
      (item) => item.product.toString() === productId
    );
    const newQuantity = existing ? existing.quantity + qty : qty;

    // Cannot ask for more than the stock
    if (newQuantity > product.stock) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    if (existing) {
      existing.quantity = newQuantity;
    } else {
      cart.items.push({ product: productId, quantity: qty });
    }

    await cart.save();

    const updatedCart = await loadCart(req.user.id);
    res.status(201).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// PUT /api/cart/:productId : change the quantity of an item
async function updateQuantity(req, res) {
  try {
    const { productId } = req.params;
    const qty = Number(req.body.quantity);

    if (!qty || qty < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );
    if (!item) {
      return res.status(404).json({ message: "Item not in cart" });
    }

    // Check the stock before saving the new quantity
    const product = await Product.findById(productId);
    if (!product || qty > product.stock) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    item.quantity = qty;
    await cart.save();

    const updatedCart = await loadCart(req.user.id);
    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// DELETE /api/cart/:productId : remove an item from my cart
async function removeFromCart(req, res) {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Keep every item except the one we remove
    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );
    await cart.save();

    const updatedCart = await loadCart(req.user.id);
    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { getCart, addToCart, updateQuantity, removeFromCart };