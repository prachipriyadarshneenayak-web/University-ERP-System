const express = require("express");

const {
    createExam,
    getExams,
    getExamById,
    updateExam,
    deactivateExam
} = require("../controllers/examController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Create exam
router.post(
    "/",
    protect,
    authorize("admin"),
    createExam
);

// Get all exams
router.get(
    "/",
    protect,
    authorize("admin", "faculty", "hod", "student"),
    getExams
);

// Get exam by ID
router.get(
    "/:id",
    protect,
    authorize("admin", "faculty", "hod", "student"),
    getExamById
);

// Update exam
router.put(
    "/:id",
    protect,
    authorize("admin"),
    updateExam
);

// Deactivate exam
router.patch(
    "/:id/deactivate",
    protect,
    authorize("admin"),
    deactivateExam
);

module.exports = router;