const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username không được để trống"],
    minlength: [3, "Username tối thiểu 3 ký tự"],
    trim: true,
  },

  email: {
    type: String,
    required: [true, "Email không được để trống"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Email không hợp lệ"],
  },

  password: {
    type: String,
    required: [true, "Password không được để trống"],
    minlength: [6, "Password tối thiểu 6 ký tự"],
    select: false // Không bao giờ trả password ra ngoài
  }
});

// ---------------------------------------------
// Hook tự động Hash mật khẩu trước khi lưu
// ---------------------------------------------
userSchema.pre("save", async function (next) {
  // Nếu password chưa thay đổi → bỏ qua
  if (!this.isModified("password")) return next();

  // Tạo salt (muối)
  const salt = await bcrypt.genSalt(10);

  // Hash password
  this.password = await bcrypt.hash(this.password, salt);

  next();
});

module.exports = mongoose.model("User", userSchema);
