const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const categorySchema = new Schema({
    id: { type: ObjectId },
    cateName: { type: String },
    parentID: { type: ObjectId, ref: "category" } //tên của schema tương ứng
});

module.exports = mongoose.models.category || mongoose.model('category', categorySchema);
// category -----> categories