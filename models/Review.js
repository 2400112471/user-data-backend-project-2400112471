const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  product: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  }, // Tham chiếu đến sản phẩm được đánh giá

  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  }, // Tham chiếu đến người dùng đã đánh giá

  username: { 
    type: String, 
    required: true 
  }, // Ghi chú: username để tối ưu hiển thị

  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  }, // Điểm đánh giá từ 1 đến 5

  comment: { 
    type: String, 
    trim: true 
  } // Nội dung bình luận (tự động loại bỏ khoảng trắng đầu/cuối)
}, { timestamps: true }); // Tự động thêm thời gian tạo và cập nhật

// Ghi chú: Tạo chỉ mục để đảm bảo mỗi người dùng chỉ đánh giá 1 sản phẩm 1 lần
reviewSchema.index({ product: 1, user: 1 }, { unique: true });

// Xuất mô hình để sử dụng trong ứng dụng
module.exports = mongoose.model('Review', reviewSchema);
