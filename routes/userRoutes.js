const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const cloudinary = require('../utils/cloudinary');

/**
 * ADMIN: Lấy tất cả user
 */
router.get('/', protect, authorize('admin'), async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json({
      message: 'Lấy danh sách Users thành công (Admin only)',
      count: users.length,
      data: users
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /me - lấy profile của chính người đang login
 */
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    message: 'Lấy thông tin cá nhân thành công',
    data: req.user
  });
});

/**
 * PUT /me - user tự cập nhật hồ sơ
 */
router.put('/me', protect, async (req, res, next) => {
  try {
    const updates = {};

    if (req.body.profile && typeof req.body.profile === 'object') {
      updates.profile = req.body.profile;
    }

    if (Object.keys(updates).length === 0) {
      res.status(400);
      throw new Error('Không có dữ liệu hợp lệ để cập nhật');
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      message: 'Cập nhật hồ sơ thành công',
      data: updatedUser
    });
  } catch (err) {
    next(err);
  }
});

/**
 * ✅ UPLOAD AVATAR
 */
router.post(
  '/upload-avatar',
  protect,
  upload.single('avatar'),
  async (req, res, next) => {
    try {
      if (!req.file) {
        res.status(400);
        throw new Error('Vui lòng chọn ảnh');
      }

      const result = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
        { folder: 'avatars' }
      );

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { avatarUrl: result.secure_url },
        { new: true }
      ).select('-password');

      res.status(200).json({
        message: 'Upload avatar thành công',
        avatarUrl: user.avatarUrl
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * ADMIN: Lấy user theo id
 */
router.get('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const u = await User.findById(req.params.id).select('-password');
    if (!u) {
      res.status(404);
      throw new Error('Không tìm thấy User');
    }
    res.status(200).json({ message: 'Tìm thấy User', data: u });
  } catch (err) {
    next(err);
  }
});

/**
 * ADMIN: Cập nhật user
 */
router.put('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    if (!updated) {
      res.status(404);
      throw new Error('Không tìm thấy User');
    }

    res.status(200).json({
      message: 'Cập nhật User thành công',
      data: updated
    });
  } catch (err) {
    next(err);
  }
});

/**
 * ADMIN: Xóa user
 */
router.delete('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404);
      throw new Error('Không tìm thấy User');
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
