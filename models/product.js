const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const productSchema = new Schema({
    id: { type: ObjectId },
    name: { type: String },
    description: { type: String },
    price: { type: Number, default: 0 },
    quantity: { type: Number, default: 1 },
    status: { type: Boolean, default: true },
    createAt: { type: Date },
    updateAt: { type: Date },
    cateID: { type: ObjectId, ref: "category" } //tên của schema tương ứng
});

module.exports = mongoose.models.product || mongoose.model('product', productSchema);