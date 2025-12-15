const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const cloudinary = require('../utils/cloudinary');

/**
 * Public: GET /api/v1/products
 * Filtering + Sorting + Pagination
 */
router.get('/', async (req, res, next) => {
  try {
    let queryObj = { ...req.query };

    const removeFields = ['sort', 'page', 'limit'];
    removeFields.forEach(f => delete queryObj[f]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(
      /\b(gt|gte|lt|lte|in)\b/g,
      (m) => `$${m}`
    );

    let query = Product.find(JSON.parse(queryStr))
      .populate('categories', 'name');

    if (req.query.sort) {
      query = query.sort(req.query.sort.split(',').join(' '));
    } else {
      query = query.sort('-createdAt');
    }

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
    next(err);
  }
});

/**
 * Public: GET /api/v1/products/:id
 */
router.get('/:id', async (req, res, next) => {
  try {
    const p = await Product.findById(req.params.id)
      .populate('categories', 'name');

    if (!p) {
      res.status(404);
      throw new Error('Không tìm thấy sản phẩm');
    }

    res.status(200).json({ data: p });
  } catch (err) {
    next(err);
  }
});

/**
 * Admin: POST /api/v1/products (UPLOAD ẢNH)
 */
router.post(
  '/',
  protect,
  authorize('admin'),
  upload.single('image'),
  async (req, res, next) => {
    try {
      let imageUrl = '';

      if (req.file) {
        const result = await cloudinary.uploader.upload(
          `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
          { folder: 'products' }
        );
        imageUrl = result.secure_url;
      }

      const product = await Product.create({
        ...req.body,
        imageUrl
      });

      res.status(201).json({
        message: 'Tạo sản phẩm thành công',
        data: product
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * Admin: PUT /api/v1/products/:id (CẬP NHẬT + ĐỔI ẢNH)
 */
router.put(
  '/:id',
  protect,
  authorize('admin'),
  upload.single('image'),
  async (req, res, next) => {
    try {
      let updateData = { ...req.body };

      if (req.file) {
        const result = await cloudinary.uploader.upload(
          `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
          { folder: 'products' }
        );
        updateData.imageUrl = result.secure_url;
      }

      const updated = await Product.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );

      if (!updated) {
        res.status(404);
        throw new Error('Không tìm thấy sản phẩm');
      }

      res.status(200).json({
        message: 'Cập nhật thành công',
        data: updated
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * Admin: DELETE /api/v1/products/:id
 */
router.delete('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404);
      throw new Error('Không tìm thấy sản phẩm');
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
