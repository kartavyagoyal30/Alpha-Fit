const express = require("express");
const { login,signup } = require("../controllers/authController")

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

module.exports = router



// router.get("/profile", protect, getUserProfile); // Get user profile
// router.put("/profile",protect, updateUserProfile); // Update profile

