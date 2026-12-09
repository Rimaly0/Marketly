// Import express so we can create a router (a group of related routes)
const express = require("express");
const router = express.Router();

// Import the two controller functions we wrote
const { register, login } = require("../controllers/authController");

// POST /api/auth/register -> runs the register function
router.post("/register", register);

// POST /api/auth/login -> runs the login function
router.post("/login", login);

// Export the router so server.js can use it
module.exports = router;