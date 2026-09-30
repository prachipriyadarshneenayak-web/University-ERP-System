const express = require("express");

const {
    createNotice,
    getNotices,
    getNoticeById,
    updateNotice,
    deactivateNotice
} = require("../controllers/noticeController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE NOTICE
router.post(
    "/",
    protect,
    authorize("admin"),
    createNotice
);


// GET ALL NOTICES
router.get(
    "/",
    protect,
    authorize("admin", "faculty", "hod", "student"),
    getNotices
);


// GET NOTICE BY ID
router.get(
    "/:id",
    protect,
    authorize("admin", "faculty", "hod", "student"),
    getNoticeById
);


// UPDATE NOTICE
router.put(
    "/:id",
    protect,
    authorize("admin"),
    updateNotice
);


// DEACTIVATE NOTICE
router.patch(
    "/:id/deactivate",
    protect,
    authorize("admin"),
    deactivateNotice
);


module.exports = router;