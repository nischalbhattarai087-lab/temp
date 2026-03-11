const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { findUserByEmail, findUserById, createUser, updateUser } = require("../models/userModel");

const signToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const user = await createUser(name, email, hashed);
    const token = signToken(user.user_id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: { user: { user_id: user.user_id, name: user.name, email: user.email }, token }
    });
  } catch (err) {
    console.error("[AUTH] Register error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = signToken(user.user_id);
    res.json({
      success: true,
      message: "Login successful",
      data: { user: { user_id: user.user_id, name: user.name, email: user.email }, token }
    });
  } catch (err) {
    console.error("[AUTH] Login error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const { password, ...clean } = user;
    res.json({ success: true, message: "User profile retrieved", data: { user: clean } });
  } catch (err) {
    console.error("[AUTH] Get profile error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user.id;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Name and email required" });
    }

    const existing = await findUserByEmail(email);
    if (existing && existing.user_id !== userId) {
      return res.status(409).json({ success: false, message: "Email already in use" });
    }

    const user = await updateUser(userId, name, email);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const { password, ...clean } = user;
    res.json({ success: true, message: "Profile updated successfully", data: { user: clean } });
  } catch (err) {
    console.error("[AUTH] Update profile error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { register, login, getMe, updateUserProfile };