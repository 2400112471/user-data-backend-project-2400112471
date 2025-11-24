const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Tên sản phẩm không được để trống'],
        trim: true,
        maxlength: [100, 'Tên sản phẩm không được vượt quá 100 ký tự']
    },
    author: {
        type: String,
        required: [true, 'Tên tác giả không được để trống'],
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    price: {
        type: Number,
        required: [true, 'Giá sản phẩm không được để trống'],
        min: [0, 'Giá sản phẩm phải >= 0']
    },
    stockQuantity: {
        type: Number,
        required: [true, 'Số lượng tồn kho không được để trống'],
        min: [0, 'Số lượng tồn kho không thể là số âm'],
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
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
