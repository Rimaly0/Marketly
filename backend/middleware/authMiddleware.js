// jsonwebtoken lets us check that a token is real and not expired
const jwt = require("jsonwebtoken");

// protect: runs before a route and only lets logged-in users through
function protect(req, res, next) {
  // The client sends the header: Authorization: Bearer <token>
  const authHeader = req.headers.authorization;

  // If the header is missing or does not start with "Bearer ", reject the request
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  // Remove the word "Bearer " to keep only the token itself
  const token = authHeader.split(" ")[1];

  try {
    // Verify the token with the secret from .env; this gives back the payload { id: ... }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Save the user's id on the request so later code can use req.user.id
    req.user = { id: decoded.id };

    // next() passes control to the next step (the controller)
    next();
  } catch (error) {
    // Token is fake or expired
    res.status(401).json({ message: "Not authorized, token failed" });
  }
}

// Export it with the name "protect" (the team convention)
module.exports = { protect };