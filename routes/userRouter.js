var express = require('express');
var router = express.Router();
var userModel = require("../models/user");
var sendMail = require("../utils/Mail");
var createNotificationTemplate = require("../utils/emailTemplate");
// --- API ---

// 1. Đăng ký / Thêm người dùng (POST)
router.post("/add", async function (req, res) {
    try {
        const { name, email, password, phone, role, status } = req.body;

        // Kiểm tra xem email đã tồn tại chưa
        const existingUser = await userModel.findOne({ email: email });
        if (existingUser) {
            return res.status(200).json({ status: false, message: "Email đã tồn tại" });
        }

        // Tạo object user mới
        const newUser = { name, email, password, phone, role, status };

        // Lưu vào DB
        await userModel.create(newUser);
        res.status(200).json({ status: true, message: "Đăng ký thành công" });
    } catch (e) {
        res.status(500).json({ status: false, message: "Lỗi: " + e.message });
    }
});

// 2. Đăng nhập (POST)
router.post("/login", async function (req, res) {
    try {
        const { email, password } = req.body;

        // Tìm user theo email và password
        // Lưu ý: Thực tế nên mã hóa password (bcrypt), ở đây làm demo so sánh string gốc
        const user = await userModel.findOne({ email: email, password: password });

        if (user) {
            res.status(200).json({
                status: true,
                message: "Đăng nhập thành công",
                data: user
            });
        } else {
            res.status(200).json({ status: false, message: "Sai email hoặc mật khẩu" });
        }
    } catch (e) {
        res.status(500).json({ status: false, message: "Lỗi: " + e.message });
    }
});

// 3. Cập nhật thông tin User (PUT)
router.put("/update", async function (req, res) {
    try {
        const { id, name, email, password, phone, role, status } = req.body;

        // Tìm user theo ID
        const item = await userModel.findById(id);

        if (item) {
            item.name = name ? name : item.name;
            item.email = email ? email : item.email;
            item.password = password ? password : item.password;
            item.phone = phone ? phone : item.phone;
            item.role = role ? role : item.role;
            // Lưu ý với boolean: kiểm tra khác undefined để nhận giá trị false
            item.status = status !== undefined ? status : item.status;

            await item.save();
            res.status(200).json({ status: true, message: "Cập nhật thành công" });
        } else {
            res.status(200).json({ status: false, message: "Không tìm thấy người dùng" });
        }
    } catch (e) {
        res.status(500).json({ status: false, message: "Lỗi: " + e.message });
    }
});

// 4. Xóa User (DELETE)
router.delete("/delete/:id", async function (req, res) {
    try {
        const { id } = req.params;
        const item = await userModel.findById(id);

        if (item) {
            await userModel.findByIdAndDelete(id);
            res.status(200).json({ status: true, message: "Xóa thành công" });
        } else {
            res.status(200).json({ status: false, message: "Không tìm thấy người dùng" });
        }
    } catch (e) {
        res.status(500).json({ status: false, message: "Lỗi: " + e.message });
    }
});

// 5. Lấy danh sách User (GET)
router.get("/list", async function (req, res) {
    try {
        const users = await userModel.find();
        res.status(200).json({ status: true, message: "Thành công", data: users });
    } catch (e) {
        res.status(500).json({ status: false, message: "Lỗi: " + e.message });
    }
});

router.post("/send-mail", async function (req, res, next) {
    try {
        const { to, subject, content } = req.body;

        const htmlContent = createNotificationTemplate(to, content, "http://google.com");

        const mailOptions = {
            from: "Thiên Hạo <lieuthienhao2006@gmail.com>",
            to: to,
            subject: subject,
            html: htmlContent
        };

        await sendMail.transporter.sendMail(mailOptions);
        res.json({ status: 1, message: "Gửi mail thành công" });
    } catch (err) {
        // --- QUAN TRỌNG: In lỗi ra console để debug ---
        console.error("Lỗi gửi mail:", err);
        // ---------------------------------------------
        res.json({ status: 0, message: "Gửi mail thất bại", error: err.message });
    }
});


module.exports = router;