// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

/**
 * ADMIN: Lấy tất cả user
 */
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      message: 'Lấy danh sách Users thành công (Admin only)',
      count: users.length,
      data: users
    });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi Server', error: err.message });
  }
});

/**
 * GET /me - lấy profile của chính người đang login
 * protect middleware đã gán req.user
 */
router.get('/me', protect, async (req, res) => {
  res.status(200).json({
    message: 'Lấy thông tin cá nhân thành công',
    data: req.user
  });
});

/**
 * PUT /me - user tự cập nhật hồ sơ
 * Chỉ cho phép cập nhật những trường an toàn (vd: profile object)
 * KHÔNG cho phép sửa role hoặc password từ endpoint này
 */
router.put('/me', protect, async (req, res) => {
  try {
    const updates = {};

    // Nếu client gửi profile object thì update
    if (req.body.profile && typeof req.body.profile === 'object') {
      updates.profile = req.body.profile;
    }

    // Có thể cho phép update các trường cụ thể khác nếu cần, ví dụ phone, address
    // Không bao gồm role, password, email (hoặc handle email change qua flow xác thực)

    // Nếu không có gì để cập nhật
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'Không có dữ liệu hợp lệ để cập nhật' });
    }

    const updatedUser = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    }).select('-password');

    res.status(200).json({ message: 'Cập nhật hồ sơ thành công', data: updatedUser });
  } catch (err) {
    res.status(400).json({ message: 'Cập nhật thất bại', error: err.message });
  }
});

/**
 * ADMIN: Lấy user theo id
 */
router.get('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const u = await User.findById(req.params.id);
    if (!u) return res.status(404).json({ message: 'Không tìm thấy User' });
    res.status(200).json({ message: 'Tìm thấy User', data: u });
  } catch (err) {
    res.status(400).json({ message: 'ID không hợp lệ', error: err.message });
  }
});

/**
 * ADMIN: Cập nhật user (toàn quyền admin)
 */
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    // Admin có thể cập nhật nhiều trường (tránh cập nhật password trực tiếp)
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).select('-password');

    if (!updated) return res.status(404).json({ message: 'Không tìm thấy User' });
    res.status(200).json({ message: 'Cập nhật User thành công', data: updated });
  } catch (err) {
    res.status(400).json({ message: 'Cập nhật thất bại', error: err.message });
  }
});

/**
 * ADMIN: Xóa user
 */
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Không tìm thấy User' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: 'Xóa thất bại', error: err.message });
  }
});

module.exports = router;
