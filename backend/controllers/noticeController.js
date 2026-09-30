const Notice = require("../models/Notice");

// =========================
// CREATE NOTICE
// =========================

const createNotice = async (req, res) => {
    try {
        const {
            title,
            content,
            category,
            targetAudience,
            publishedDate,
            expiryDate
        } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required"
            });
        }

        const notice = await Notice.create({
            title,
            content,
            category,
            targetAudience,
            publishedDate,
            expiryDate,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Notice created successfully",
            notice
        });

    } catch (error) {
        console.error("Create Notice Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET ALL NOTICES
// =========================

const getNotices = async (req, res) => {
    try {
        const notices = await Notice.find({
            isActive: true
        })
            .populate("createdBy", "name email role")
            .sort({ publishedDate: -1 });

        res.status(200).json({
            success: true,
            count: notices.length,
            notices
        });

    } catch (error) {
        console.error("Get Notices Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET NOTICE BY ID
// =========================

const getNoticeById = async (req, res) => {
    try {
        const notice = await Notice.findById(req.params.id)
            .populate("createdBy", "name email role");

        if (!notice) {
            return res.status(404).json({
                success: false,
                message: "Notice not found"
            });
        }

        res.status(200).json({
            success: true,
            notice
        });

    } catch (error) {
        console.error("Get Notice Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// UPDATE NOTICE
// =========================

const updateNotice = async (req, res) => {
    try {
        const notice = await Notice.findById(req.params.id);

        if (!notice) {
            return res.status(404).json({
                success: false,
                message: "Notice not found"
            });
        }

        const allowedFields = [
            "title",
            "content",
            "category",
            "targetAudience",
            "publishedDate",
            "expiryDate"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                notice[field] = req.body[field];
            }
        });

        await notice.save();

        res.status(200).json({
            success: true,
            message: "Notice updated successfully",
            notice
        });

    } catch (error) {
        console.error("Update Notice Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// DEACTIVATE NOTICE
// =========================

const deactivateNotice = async (req, res) => {
    try {
        const notice = await Notice.findById(req.params.id);

        if (!notice) {
            return res.status(404).json({
                success: false,
                message: "Notice not found"
            });
        }

        notice.isActive = false;

        await notice.save();

        res.status(200).json({
            success: true,
            message: "Notice deactivated successfully"
        });

    } catch (error) {
        console.error("Deactivate Notice Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


module.exports = {
    createNotice,
    getNotices,
    getNoticeById,
    updateNotice,
    deactivateNotice
};