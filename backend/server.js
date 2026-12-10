require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", require("./routes/authRoutes"));
// My listings routes (use case 2)
app.use("/api/listings", require("./routes/listingRoutes"));
// Wishlist routes (use case 6)
app.use("/api/wishlist", require("./routes/wishlistRoutes"));
// Browse products (use case 3)
app.use("/api/products", require("./routes/productRoutes"));
// Cart routes (use case 3)
app.use("/api/cart", require("./routes/cartRoutes"));
// Checkout route (use case 3)
app.use("/api/checkout", require("./routes/checkoutRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
});