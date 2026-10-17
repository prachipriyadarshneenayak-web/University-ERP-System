const express = require("express");

const {
    createFaculty,
    getFaculty,
    getFacultyById,
    updateFaculty,
    deactivateFaculty,
    deleteFaculty
} = require("../controllers/facultyController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Create faculty
router.post(
    "/",
    protect,
    authorize("admin"),
    createFaculty
);

// Get all faculty
router.get(
    "/",
    protect,
    authorize("admin", "faculty", "hod"),
    getFaculty
);

// Get faculty by ID
router.get(
    "/:id",
    protect,
    authorize("admin", "faculty", "hod"),
    getFacultyById
);

// Update faculty
router.put(
    "/:id",
    protect,
    authorize("admin"),
    updateFaculty
);

// Deactivate faculty
router.patch(
    "/:id/deactivate",
    protect,
    authorize("admin"),
    deactivateFaculty
);

// Delete faculty
router.delete(
    "/:id",
    protect,
    authorize("admin"),
    deleteFaculty
);

module.exports = router;