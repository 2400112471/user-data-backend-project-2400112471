const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Tên đăng nhập không được để trống'],
        unique: true,
        trim: true,
        minlength: [3, 'Tên đăng nhập phải có ít nhất 3 ký tự'],
        maxlength: [30, 'Tên đăng nhập không được quá 30 ký tự']
    },
    email: {
        type: String,
        required: [true, 'Email không được để trống'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Vui lòng nhập đúng định dạng email'
        ]
    },
    role: {
        type: String,
        enum: {
            values: ['user', 'admin', 'moderator'],
            message: 'Vai trò "{VALUE}" không hợp lệ'
        },
        default: 'user'
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
