// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/authMiddleware');

/**
 * Public: GET /api/v1/products
 * Query: optional pagination/filter later
 */
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('categories', 'name');
    res.status(200).json({
      message: 'Lấy danh sách sản phẩm thành công',
      count: products.length,
      data: products
    });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server', error: err.message });
  }
});

/**
 * Public: GET /api/v1/products/:id
 */
router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id).populate('categories', 'name');
    if (!p) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    res.status(200).json({ data: p });
  } catch (err) {
    res.status(400).json({ message: 'ID không hợp lệ', error: err.message });
  }
});

/**
 * Admin: POST /api/v1/products
 */
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ message: 'Tạo sản phẩm thành công', data: product });
  } catch (err) {
    res.status(400).json({ message: 'Tạo sản phẩm thất bại', error: err.message });
  }
});

/**
 * Admin: PUT /api/v1/products/:id
 */
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    res.status(200).json({ message: 'Cập nhật thành công', data: updated });
  } catch (err) {
    res.status(400).json({ message: 'Cập nhật thất bại', error: err.message });
  }
});

/**
 * Admin: DELETE /api/v1/products/:id
 */
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ message: 'Xóa thất bại', error: err.message });
  }
});

module.exports = router;
