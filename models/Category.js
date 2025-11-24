const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Tên thể loại không được để trống'],
        unique: true,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);
