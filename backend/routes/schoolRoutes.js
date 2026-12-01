
const express = require("express");
const router = express.Router();

const {
  getSchools,
  getSchoolById,
  createSchool,
  updateSchool,
  deleteSchool,
} = require("../controllers/schoolController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Get all schools
router.get("/", protect, authorize("admin", "faculty", "hod", "student"), getSchools);

// Get school by ID
router.get("/:id", protect, authorize("admin", "faculty", "hod", "student"), getSchoolById);

// Create school
router.post("/", protect, authorize("admin"), createSchool);

// Update school
router.put("/:id", protect, authorize("admin"), updateSchool);

// Delete school
router.delete("/:id", protect, authorize("admin"), deleteSchool);

module.exports = router;