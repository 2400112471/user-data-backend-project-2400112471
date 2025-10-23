const mongoose = require('mongoose');

// Định nghĩa schema cho thông báo người dùng
const notificationSchema = new mongoose.Schema({
  // Loại thông báo: đơn hàng, sản phẩm mới, cảnh báo bảo mật
  type: {
    type: String,
    enum: ['order', 'new_product', 'security_alert'],
    required: true
  },

  // Nội dung thông báo
  message: {
    type: String,
    required: true
  },

  // Trạng thái đã đọc hay chưa (phục vụ giao diện người dùng)
  isRead: {
    type: Boolean,
    default: false
  },

  // Đường dẫn liên quan đến thông báo (ví dụ: link đến đơn hàng hoặc sản phẩm)
  link: {
    type: String,
    required: true
  },

  // Người gửi thông báo (tham chiếu đến bảng User)
  from: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true // Tự động tạo createdAt và updatedAt
});

// Ghi chú: Có thể tạo chỉ mục để tăng tốc truy vấn theo người dùng hoặc thời gian
module.exports = mongoose.model('Notification', notificationSchema);
