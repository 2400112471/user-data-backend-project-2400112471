// routes/userRoutes.js
const express = require("express");
const router = express.Router();

// 1. HTTP GET: Lấy Danh Sách Người dùng (READ ALL)
// Phương thức: GET, Đường dẫn cuối cùng (/api/v1/users/)
router.get("/", (req, res) => {
  const userList = [
    { id: 1, username: "Alice" },
    { id: 2, username: "Bob" },
  ];

  // Trả về 200 OK khi đọc thành công
  res.status(200).json({
    message: "Lấy danh sách người dùng thành công (200 OK)",
    data: userList,
  });
});

// 2. HTTP POST: Tạo Người dùng Mới (CREATE)
// Phương thức: POST, Đường dẫn cuối cùng (/api/v1/users/)
router.post("/", (req, res) => {
  // Lấy dữ liệu người dùng từ Client thông qua req.body (nhờ app.use(express.json()))
  const userData = req.body;

  // Trả về 201 Created khi tạo mới thành công
  res.status(201).json({
    message: "Người dùng mới đã tạo mới thành công (201 Created)",
    receivedData: userData,
  });
});

// routes/userRoutes.js (Phần thêm vào)

// ----------------------------------------
// 3. ENDPOINT: Lấy Chi tiết Người dùng (READ One)
// Phương thức: GET | Đường dẫn URL: /users/:id
router.get('/:id', (req, res) => {
    // Trích xuất ID từ URL (req.params.id)
    const userId = req.params.id;

    // [LOGIC A0]: Giả định ID hợp lệ là 1, các ID khác trả về lỗi 404
    if (userId == '1') {
        res.status(200).json({
            message: `GET: Chi tiết người dùng ID: ${userId} thành công`,
            data: {
                id: userId,
                username: "Alice",
                status: "active",
                email: "alice@dev.com"
            }
        });
    } else {
        // Trả về 404 NOT FOUND nếu không tìm thấy User
        res.status(404).json({
            message: `GET: Không tìm thấy người dùng có ID: ${userId}`
        });
    }
});
// 4. ENDPOINT: Cập nhật Người dùng (UPDATE)
// Phương thức: PUT/PATCH | Đường dẫn cuối cùng: /api/v1/users/:id
router.put('/:id', (req, res) => {
    const userId = req.params.id; // ID người dùng cần cập nhật
    const updateData = req.body; // Dữ liệu cần cập nhật (từ BODY JSON)

    // [LOGIC 4]: Giả định luôn thành công nếu như ID được gửi lên.
    res.status(200).json({
        message: `PUT: Cập nhật người dùng ID ${userId} thành công (200 OK)`,
        updatedData: updateData
    });
});

// 5. ENDPOINT: Xóa Người dùng (DELETE)
// Phương thức: DELETE | Đường dẫn cuối cùng: /api/v1/users/:id
router.delete('/:id', (req, res) => {
    const userId = req.params.id; // ID người dùng cần xóa

    // [LOGIC 5]: Giả định luôn thành công nếu như ID được gửi lên.
    // Trả về 204 No Content là chuẩn mực RESTful cho lệnh DELETE thành công
    res.status(204).send();
});

module.exports = router;
