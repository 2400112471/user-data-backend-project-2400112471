const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema({
  // Tham chiếu 1-1: Mỗi người dùng chỉ có một danh sách yêu thích (unique: true)
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },

  // Nhúng & Tham chiếu: Mảng các ID sản phẩm được yêu thích
  products: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],

  // Tổng số sản phẩm trong danh sách
  itemCount: { 
    type: Number, 
    default: 0 
  }
}, { timestamps: true }); // Tự động thêm thời gian tạo và cập nhật

// Xuất mô hình để sử dụng trong ứng dụng
module.exports = mongoose.model('Wishlist', wishlistSchema);
