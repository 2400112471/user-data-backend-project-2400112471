const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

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

// -------------------------------------
// FORGOT PASSWORD
// -------------------------------------
router.post("/forgot-password", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(404).json({ message: "Email không tồn tại" });
    }

    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    const message = `Bạn đã yêu cầu đặt lại mật khẩu.\nTruy cập link sau:\n${resetUrl}`;

    await sendEmail({
      email: user.email,
      subject: "Reset Password",
      message
    });

    res.status(200).json({
      message: "Đã gửi email reset password"
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------------------------
// RESET PASSWORD
// -------------------------------------
router.put("/reset-password/:token", async (req, res) => {
  try {
    const resetPasswordToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() }
    }).select("+password");

    if (!user) {
      return res.status(400).json({ message: "Token không hợp lệ hoặc đã hết hạn" });
    }

    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.status(200).json({
      message: "Đặt lại mật khẩu thành công"
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
