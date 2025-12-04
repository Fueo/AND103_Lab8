const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const imageSchema = new Schema({
    id: { type: ObjectId },
    url: { type: String },
    productID: { type: ObjectId, ref: "product" } //tên của schema tương ứng
});

module.exports = mongoose.models.image || mongoose.model('image', imageSchema);