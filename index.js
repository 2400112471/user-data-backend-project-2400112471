// index.js

// 1. Import thư viện Express
const express = require('express');

// 2. Khởi tạo ứng dụng Express
const app = express();
const PORT = 3000; // Cổng Server thường dùng

// Week 3: Tạo các route riêng biệt trong file routes/userRoutes.js
// 1. IMPORT Router
const userRoutes = require('./routes/userRoutes');

// 2. Middleware: cho phép server hiểu được Body JSON từ Request (POST, PUT, PATCH).
app.use(express.json());

// 3. Định tuyến route: tất cả các route trong userRoutes sẽ được bắt đầu bằng /api/v1/users
app.use('/api/v1/users', userRoutes);

// 4. Tạo route/Endpoint đầu tiên cho API
// Phương thức GET, đường dẫn '/', xử lý bằng callback function
app.get('/', (req, res) => {
    res.json({
        message: "Chào mừng đến với API Dữ liệu Người dùng!"
    });
});

// 5. Tạo thêm một route khác
app.get('/user', (req, res) => {
    res.json({
        message: "User Data API",
        status: "Good",
        time: new Date().toISOString() // Thời gian hiện tại
    });
});

// 6. Lắng nghe các yêu cầu tại cổng đã định nghĩa
app.listen(PORT, () => {
    console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
});
