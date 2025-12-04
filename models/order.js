const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const orderSchema = new Schema({
    id: { type: ObjectId },
    fullname: { type: String },
    address: { type: String },
    status: { type: String },
    paymentmethod: { type: String },
    createAt: { type: Date },
});

module.exports = mongoose.models.order || mongoose.model('order', orderSchema);