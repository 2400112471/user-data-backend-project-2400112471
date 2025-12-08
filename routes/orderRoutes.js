// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/authMiddleware');

// CREATE ORDER
router.post('/', protect, async (req, res) => {
  try {
    const order = await Order.create({
      user: req.user.id,
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      status: req.body.status || 'Pending'
    });

    res.status(201).json({
      message: 'Tạo đơn hàng thành công',
      data: order
    });
  } catch (err) {
    res.status(400).json({ message: 'Tạo đơn thất bại', error: err.message });
  }
});

// GET MY ORDERS
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('user', 'username email')
      .populate('items.product', 'name price');

    res.status(200).json({
      message: 'Lấy đơn hàng cá nhân thành công',
      data: orders
    });
  } catch (err) {
    res.status(400).json({ message: 'Lỗi lấy đơn hàng', error: err.message });
  }
});

// ADMIN: GET ALL ORDERS
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'username email')
      .populate('items.product', 'name price');

    res.status(200).json({
      message: 'Lấy tất cả đơn hàng thành công',
      data: orders
    });
  } catch (err) {
    res.status(400).json({ message: 'Lỗi server', error: err.message });
  }
});

module.exports = router;
