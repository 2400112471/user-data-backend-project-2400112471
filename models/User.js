const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username không được để trống"],
    minlength: [3, "Username phải có ít nhất 3 ký tự"],
    trim: true
  },
  email: {
    type: String,
    required: [true, "Email không được để trống"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Email không hợp lệ"]
  },
  passwordHash: {
    type: String,
    required: [true, "Password không được để trống"],
    minlength: [6, "Password phải ≥ 6 ký tự"]
  }
});

module.exports = mongoose.model("User", userSchema);
