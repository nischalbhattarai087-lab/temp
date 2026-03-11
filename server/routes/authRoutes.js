const express = require("express");
const router = express.Router();

const { register, login, getMe, updateUserProfile } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
// a simple endpoint to check token validity / fetch logged-in user
router.get("/me", authMiddleware, getMe);
// update user profile
router.put("/me", authMiddleware, updateUserProfile);

module.exports = router;