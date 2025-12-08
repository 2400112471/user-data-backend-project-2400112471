// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/authMiddleware');

/**
 * Public: GET /api/v1/products
 * Filtering + Sorting + Pagination
 */
router.get('/', async (req, res) => {
  try {
    let queryObj = { ...req.query };

    // Loại bỏ các field không phải filter
    const removeFields = ['sort', 'page', 'limit'];
    removeFields.forEach(f => delete queryObj[f]);

    // Chuyển price[gte] -> { price: { $gte: 50000 } }
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(
      /\b(gt|gte|lt|lte|in)\b/g,
      (m) => `$${m}`
    );

    let query = Product.find(JSON.parse(queryStr)).populate('categories', 'name');

    // Sorting
    if (req.query.sort) {
      query = query.sort(req.query.sort.split(',').join(' '));
    } else {
      query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    const products = await query;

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
