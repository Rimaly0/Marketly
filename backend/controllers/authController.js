// Import the User model so we can read and write users in MongoDB
const User = require("../models/User");
// bcrypt hashes passwords and compares a typed password with the stored hash
const bcrypt = require("bcrypt");
// jsonwebtoken creates the login token (JWT)
const jwt = require("jsonwebtoken");

// Helper: create a token that contains the user's id (the team convention: { id: user._id })
function createToken(userId) {
  // JWT_SECRET comes from the .env file, never hard-coded
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

// REGISTER: POST /api/auth/register with { name, email, password }
async function register(req, res) {
  try {
    // Read the values the client sent in the request body
    const { name, email, password } = req.body;

    // All three fields are required
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    // Check if a user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    // Hash the password (10 = how many rounds of hashing); we never store the plain password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the new user in MongoDB with the hashed password
    const user = await User.create({ name, email, password: hashedPassword });

    // Create a token for the new user
    const token = createToken(user._id);

    // 201 = created. Send the token and the user's public info (no password)
    res.status(201).json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    // Any unexpected error becomes a 500 response
    res.status(500).json({ message: error.message });
  }
}

// LOGIN: POST /api/auth/login with { email, password }
async function login(req, res) {
  try {
    // Read the email and password from the request body
    const { email, password } = req.body;

    // Both fields are required
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Look for the user by email
    const user = await User.findOne({ email });
    if (!user) {
      // 401 = unauthorized. We use the same message for both failures on purpose
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Compare the typed password with the stored hash
    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Correct password: create a token and send it with the user's public info
    const token = createToken(user._id);
    res.status(200).json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Export both functions so the routes file can use them
module.exports = { register, login };