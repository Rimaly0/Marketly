// Router lets us group related routes in one file
const express = require("express");
const router = express.Router();

// protect checks the token and sets req.user.id
const { protect } = require("../middleware/authMiddleware");

// The functions that do the database work
const {
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
} = require("../controllers/listingController");

// Every route runs protect first, then the controller function
router.get("/", protect, getMyListings); // list my listings
router.post("/", protect, createListing); // add a listing
router.put("/:id", protect, updateListing); // edit one listing
router.delete("/:id", protect, deleteListing); // delete one listing

module.exports = router;