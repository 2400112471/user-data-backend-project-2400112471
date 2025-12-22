const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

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

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },

  avatarUrl: {
    type: String
  },

  password: {
    type: String,
    required: [true, "Password không được để trống"],
    minlength: [6, "Password tối thiểu 6 ký tự"],
    select: false 
  },
  
  resetPasswordToken: {
  type: String,
  select: false
},
resetPasswordExpire: {
  type: Date
}

});

// Hash password trước khi lưu
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.getResetPasswordToken = function () {
  const resetToken = crypto.randomBytes(20).toString("hex");

  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  return resetToken;
};


module.exports = mongoose.model("User", userSchema);
