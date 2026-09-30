const express = require("express");

const {
    markAttendance,
    getStudentAttendance,
    getCourseAttendance,
    getAttendanceByDate
} = require("../controllers/attendanceController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Mark attendance
router.post(
    "/",
    protect,
    authorize("admin", "faculty"),
    markAttendance
);

// Get attendance of a student
router.get(
    "/student/:studentId",
    protect,
    authorize("admin", "faculty", "student"),
    getStudentAttendance
);

// Get attendance of a course
router.get(
    "/course/:courseCode",
    protect,
    authorize("admin", "faculty", "hod"),
    getCourseAttendance
);

// Get attendance by date
router.get(
    "/date/:date",
    protect,
    authorize("admin", "faculty", "hod"),
    getAttendanceByDate
);

module.exports = router;