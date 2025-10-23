const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // Tên đăng nhập: duy nhất, viết thường, loại bỏ khoảng trắng
  username: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true, 
    lowercase: true 
  },

  // Mật khẩu đã mã hóa: yêu cầu độ dài tối thiểu và tối đa
  passwordHash: { 
    type: String, 
    required: true, 
    minLength: 8, 
    maxLength: 20 
  },

  // Thông tin hồ sơ cá nhân
  profile: {
    fullName: { type: String, default: '' }, // Họ tên
    email: { type: String, default: '' },    // Email
    phone: { type: String, default: '' }     // Số điện thoại
  },

  // Tham chiếu 1-1: Liên kết đến giỏ hàng
  cart: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Cart' 
  },

  // Tham chiếu N-N: Mảng các đơn hàng đã đặt
  orders: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Order' 
  }],

  // Tham chiếu 1-1: Liên kết đến danh sách yêu thích
  wishList: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'WishList' 
  },

  // Vai trò người dùng: có thể là một hoặc nhiều vai trò
  roles: { 
    type: [String], 
    enum: ['user', 'admin'], 
    default: ['user'] 
  }
}, { timestamps: true }); // Tự động thêm createdAt và updatedAt

// Xuất mô hình để sử dụng trong ứng dụng
module.exports = mongoose.model('User', userSchema);
