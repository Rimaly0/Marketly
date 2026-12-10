const express = require("express");
const { checkout } = require("../controllers/checkoutController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// POST /api/checkout : only logged-in users
router.post("/", protect, checkout);

module.exports = router;