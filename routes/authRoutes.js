const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Tạo token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

// -------------------------------------
// REGISTER (Đăng ký)
// -------------------------------------
router.post("/register", async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    const token = generateToken(newUser._id);

    res.status(201).json({
      message: "Đăng ký thành công",
      token,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// -------------------------------------
// LOGIN (Đăng nhập)
// -------------------------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Tìm user + lấy password (vì select:false)
    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(404).json({ message: "Không tìm thấy user" });

    // So sánh password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Mật khẩu không đúng" });

    // Tạo token
    const token = generateToken(user._id);

    res.status(200).json({
      message: "Đăng nhập thành công",
      token,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
