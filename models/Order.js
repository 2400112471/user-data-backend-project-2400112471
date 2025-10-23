const mongoose = require('mongoose');

// Schema cho mặt hàng (Schema nhúng)
const orderItemSchema = new mongoose.Schema({
  productName: { type: String, required: true }, // Tên sản phẩm
  price: { type: Number, required: true },       // Giá sản phẩm
  quantity: { type: Number, required: true },    // Số lượng mua
  _id: { type: mongoose.Schema.Types.ObjectId, required: false } // ID riêng (có thể tắt để tối ưu)
  // Ghi chú: _id: false – Tắt ID riêng cho tài liệu nhúng để tối ưu hóa
});

// Schema cho đơn hàng
const orderSchema = new mongoose.Schema({
  // Tham chiếu: User đến bảng người dùng
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Danh sách các mặt hàng đã mua (nhúng để tối ưu việc đọc dữ liệu)
  items: {
    type: [orderItemSchema],
    required: true
  },

  totalAmount: { type: Number, required: true, min: 0 }, // Tổng tiền đơn hàng

  // Trạng thái đơn hàng với các giá trị cố định
  status: {
    type: String,
    enum: ['Pending', 'Delivered', 'Cancelled'], // Chờ xử lý, Đã giao, Đã hủy
    default: 'Pending'
  }
});

// Xuất mô hình để sử dụng trong ứng dụng
module.exports = mongoose.model('Order', orderSchema);
