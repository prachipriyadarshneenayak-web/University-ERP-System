const express = require("express");

const {
    createCourse,
    getCourses,
    getCourseByCode,
    updateCourse,
    deactivateCourse
} = require("../controllers/courseController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Create course
router.post(
    "/",
    protect,
    authorize("admin"),
    createCourse
);

// Get all courses
router.get(
    "/",
    protect,
    authorize("admin", "faculty", "hod", "student"),
    getCourses
);

// Get course by code
router.get(
    "/:code",
    protect,
    authorize("admin", "faculty", "hod", "student"),
    getCourseByCode
);

// Update course
router.put(
    "/:code",
    protect,
    authorize("admin"),
    updateCourse
);

// Deactivate course
router.patch(
    "/:code/deactivate",
    protect,
    authorize("admin"),
    deactivateCourse
);

module.exports = router;