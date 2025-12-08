// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tên sản phẩm không được để trống'],
    trim: true,
    maxlength: [200, 'Tên sản phẩm không quá 200 ký tự']
  },
  author: {
    type: String,
    trim: true,
    default: ''
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  price: {
    type: Number,
    required: [true, 'Giá sản phẩm không được để trống'],
    min: [0, 'Giá phải >= 0']
  },
  stockQuantity: {
    type: Number,
    required: [true, 'Số lượng tồn kho không được để trống'],
    min: [0, 'Số lượng phải >= 0'],
    default: 0
  },
  categories: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category'
    }
  ],
  imageUrl: {
    type: String,
    trim: true,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
