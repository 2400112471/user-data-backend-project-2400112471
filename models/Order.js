const mongoose = require('mongoose');

// Schema mặt hàng bên trong đơn hàng
const orderItemSchema = new mongoose.Schema({
  product: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },

  productName: { 
    type: String, 
    required: true 
  }, 

  price: { 
    type: Number, 
    required: true 
  },

  quantity: { 
    type: Number, 
    required: true 
  }
});

// Schema đơn hàng
const orderSchema = new mongoose.Schema(
  {
    user: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },

    items: {
      type: [orderItemSchema],
      required: true
    },

    totalAmount: { 
      type: Number, 
      required: true, 
      min: 0 
    },

    status: {
      type: String,
      enum: ['Pending', 'Delivered', 'Cancelled'],
      default: 'Pending'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
