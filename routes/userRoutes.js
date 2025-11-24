const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect, authorize } = require("../middleware/authMiddleware");

// ----------------------
// GET /users  (Admin)
// ----------------------
router.get("/", protect, authorize("admin"), async (req, res) => {
  const users = await User.find();
  res.status(200).json({
    message: "Lấy danh sách người dùng (Admin only)",
    count: users.length,
    data: users,
  });
});

// ----------------------
// GET /users/me (User thường)
// ----------------------
router.get("/me", protect, async (req, res) => {
  res.status(200).json({
    message: "Thông tin cá nhân",
    data: req.user,
  });
});

// ----------------------
// GET /users/:id (Admin)
// ----------------------
router.get("/:id", protect, authorize("admin"), async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user)
    return res.status(404).json({ message: "Không tìm thấy user" });

  res.status(200).json({ data: user });
});

// ----------------------
// PUT /users/:id (Admin)
// ----------------------
router.put("/:id", protect, authorize("admin"), async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.status(200).json({ message: "Cập nhật thành công", data: updated });
});

// ----------------------
// DELETE /users/:id (Admin)
// ----------------------
router.delete("/:id", protect, authorize("admin"), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

module.exports = router;
