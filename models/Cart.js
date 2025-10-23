const mongoose = require('mongoose');

// Schema cho từng sản phẩm trong giỏ hàng
const cartItemSchema = new mongoose.Schema({
  productId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  }, // Tham chiếu đến sản phẩm

  quantity: { 
    type: Number, 
    required: true, 
    default: 1 
  }, // Số lượng sản phẩm

  _id: false // Tắt ID riêng cho từng mục để tối ưu hóa
});

// Schema chính cho giỏ hàng
const cartSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true, 
    unique: true 
  }, // Mỗi người dùng chỉ có một giỏ hàng

  items: [cartItemSchema], // Mảng các sản phẩm trong giỏ

  totalPrice: { 
    type: Number, 
    required: true 
  }, // Tổng giá trị giỏ hàng

  totalQuantity: { 
    type: Number, 
    required: true 
  } // Tổng số lượng sản phẩm
}, { timestamps: true }); // Tự động thêm thời gian tạo và cập nhật

// Xuất mô hình để sử dụng trong ứng dụng
module.exports = mongoose.model('Cart', cartSchema);
