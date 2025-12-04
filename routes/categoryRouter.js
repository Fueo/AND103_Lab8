var express = require('express');
var router = express.Router();
var categoryModel = require("../models/category");

// GET: Lấy tất cả danh mục
router.get("/", async function (req, res) {
    try {
        const list = await categoryModel.find();
        res.status(200).json({ status: true, message: "Thành công", data: list });
    } catch (e) {
        // Lỗi thường gặp: Lỗi kết nối DB
        res.status(500).json({ status: false, message: e.message });
    }
});

// POST: Thêm danh mục
router.post("/add", async function (req, res) {
    try {
        const { cateName, parentID } = req.body;

        // Tạo object để lưu dữ liệu
        const newCate = { cateName, parentID };

        // Lưu vào DB
        await categoryModel.create(newCate);
        res.status(200).json({ status: true, message: "Thành công" });
    } catch (e) {
        // Lỗi thường gặp: Trùng tên (nếu có unique), sai kiểu dữ liệu
        res.status(500).json({ status: false, message: e.message });
    }
});

// PUT: Cập nhật danh mục
router.put("/update", async function (req, res) {
    try {
        const { id, cateName, parentID } = req.body;

        // Tìm danh mục theo ID
        const item = await categoryModel.findById(id);

        if (item) {
            item.cateName = cateName ? cateName : item.cateName;
            item.parentID = parentID ? parentID : item.parentID;

            // Lưu thay đổi
            await item.save();
            res.status(200).json({ status: true, message: "Thành công" });
        } else {
            res.status(200).json({ status: false, message: "Không tìm thấy danh mục để sửa" });
        }
    } catch (e) {
        // Lỗi thường gặp: ID gửi lên không đúng định dạng ObjectId
        res.status(500).json({ status: false, message: e.message });
    }
});

// DELETE: Xóa danh mục
router.delete("/delete/:id", async function (req, res) {
    try {
        const { id } = req.params;

        // Kiểm tra xem có tồn tại không trước khi xóa
        const item = await categoryModel.findById(id);

        if (item) {
            await categoryModel.findByIdAndDelete(id);
            res.status(200).json({ status: true, message: "Thành công" });
        } else {
            res.status(200).json({ status: false, message: "Không tìm thấy danh mục để xóa" });
        }
    } catch (e) {
        // Lỗi thường gặp: ID sai định dạng
        res.status(500).json({ status: false, message: e.message });
    }
});

module.exports = router;