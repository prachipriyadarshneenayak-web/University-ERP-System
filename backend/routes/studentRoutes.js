const express = require("express");

const {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deactivateStudent,
    deleteStudent
} = require("../controllers/studentController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Create student
router.post(
    "/",
    protect,
    authorize("admin"),
    createStudent
);

// Get all students
router.get(
    "/",
    protect,
    authorize("admin", "faculty", "hod"),
    getStudents
);

// Get student by ID
router.get(
    "/:id",
    protect,
    authorize("admin", "student", "faculty", "hod"),
    getStudentById
);

// Update student
router.put(
    "/:id",
    protect,
    authorize("admin"),
    updateStudent
);

// Deactivate student
router.patch(
    "/:id/deactivate",
    protect,
    authorize("admin"),
    deactivateStudent
);

router.delete("/:id", protect, authorize("admin"), deleteStudent);

module.exports = router;