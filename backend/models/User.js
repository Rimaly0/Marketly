// Import mongoose so we can define a schema (the shape of a User document)
const mongoose = require("mongoose");

// The schema lists every field a User has, with its type and rules
const userSchema = new mongoose.Schema({
  // The user's display name, must be provided
  name: { type: String, required: true },

  // Email must be provided and no two users can share it (unique)
  email: { type: String, required: true, unique: true },

  // This will hold the bcrypt HASH of the password, never the plain password
  password: { type: String, required: true },

  // Used by the Reviews use case: the seller's average rating (starts at 0)
  averageRating: { type: Number, default: 0 },

  // Used by the Reviews use case: how many ratings the seller received
  ratingCount: { type: Number, default: 0 },
});

// Create the model named "User" from the schema and export it for other files
module.exports = mongoose.model("User", userSchema);