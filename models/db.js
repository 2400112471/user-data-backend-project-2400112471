const mongoose = require('mongoose');
require('dotenv').config(); // Ghi chú: Đọc file .env để lấy biến môi trường

const connectDB = async () => {
    try {
        // Sử dụng biến môi trường để kết nối (bảo mật tốt hơn)
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Kết nối MongoDB thành công! Sẵn sàng sử dụng.');
    } catch (err) {
        console.error('❌ Kết nối MongoDB thất bại:', err.message);
        process.exit(1); // Ghi chú: Thoát ứng dụng nếu không thể kết nối Database
    }
};

module.exports = connectDB;
