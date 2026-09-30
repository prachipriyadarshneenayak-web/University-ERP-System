const express = require("express");

const {
    createResult,
    getResults,
    getStudentResults,
    getExamResults,
    updateResult
} = require("../controllers/resultController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Create result
router.post(
    "/",
    protect,
    authorize("admin", "faculty"),
    createResult
);

// Get all results
router.get(
    "/",
    protect,
    authorize("admin", "faculty", "hod"),
    getResults
);

// Get results of a student
router.get(
    "/student/:studentId",
    protect,
    authorize("admin", "faculty", "hod", "student"),
    getStudentResults
);

// Get results of an exam
router.get(
    "/exam/:examId",
    protect,
    authorize("admin", "faculty", "hod"),
    getExamResults
);

// Update result
router.put(
    "/:id",
    protect,
    authorize("admin", "faculty"),
    updateResult
);

module.exports = router;