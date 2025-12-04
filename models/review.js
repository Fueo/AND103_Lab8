const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const reviewSchema = new Schema({
    id: { type: ObjectId },
    userId: { type: ObjectId, ref: 'user', required: true },
    productId: { type: ObjectId, ref: 'product', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    description: { type: String, default: '' },
    createAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.review || mongoose.model('review', reviewSchema);