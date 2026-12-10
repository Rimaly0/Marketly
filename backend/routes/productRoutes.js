const express = require("express");
const router = express.Router();
const { browseProducts } = require("../controllers/productController");

// GET /api/products : anyone can browse products
router.get("/", browseProducts);

module.exports = router;