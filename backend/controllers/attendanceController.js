const Attendance = require("../models/Attendance");
const Student = require("../models/Student");
const Course = require("../models/Course");
const Faculty = require("../models/Faculty");

// =========================
// MARK ATTENDANCE
// =========================

const markAttendance = async (req, res) => {
    try {
        const {
            student,
            course,
            faculty,
            date,
            status,
            remarks
        } = req.body;

        if (!student || !course || !faculty || !date || !status) {
            return res.status(400).json({
                success: false,
                message: "Student, course, faculty, date and status are required"
            });
        }

        if (!["Present", "Absent"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be Present or Absent"
            });
        }

        const studentExists = await Student.findById(student);

        if (!studentExists) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const courseExists = await Course.findOne({
            courseCode: course.toUpperCase()
        });

        if (!courseExists) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        const facultyExists = await Faculty.findOne({
            facultyId: faculty
        });

        if (!facultyExists) {
            return res.status(404).json({
                success: false,
                message: "Faculty not found"
            });
        }

        const existingAttendance = await Attendance.findOne({
            student,
            course: courseExists._id,
            date
        });

        if (existingAttendance) {
            return res.status(400).json({
                success: false,
                message: "Attendance already marked for this student on this date"
            });
        }

        const attendance = await Attendance.create({
            student,
            course: courseExists._id,
            faculty: facultyExists._id,
            date,
            status,
            remarks
        });

        res.status(201).json({
            success: true,
            message: "Attendance marked successfully",
            attendance
        });

    } catch (error) {
        console.error("Mark Attendance Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET STUDENT ATTENDANCE
// =========================

const getStudentAttendance = async (req, res) => {
    try {
        const student = await Student.findOne({
            studentId: req.params.studentId
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const attendance = await Attendance.find({
            student: student._id
        })
            .populate("course", "courseCode courseName credits")
            .populate("faculty", "facultyId name department")
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            count: attendance.length,
            attendance
        });

    } catch (error) {
        console.error("Get Student Attendance Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET COURSE ATTENDANCE
// =========================

const getCourseAttendance = async (req, res) => {
    try {
        const course = await Course.findOne({
            courseCode: req.params.courseCode.toUpperCase()
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        const attendance = await Attendance.find({
            course: course._id
        })
            .populate("student", "studentId name email department")
            .populate("faculty", "facultyId name department")
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            count: attendance.length,
            attendance
        });

    } catch (error) {
        console.error("Get Course Attendance Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET ATTENDANCE BY DATE
// =========================

const getAttendanceByDate = async (req, res) => {
    try {
        const attendance = await Attendance.find({
            date: req.params.date
        })
            .populate("student", "studentId name email")
            .populate("course", "courseCode courseName")
            .populate("faculty", "facultyId name")
            .sort({ "student.studentId": 1 });

        res.status(200).json({
            success: true,
            count: attendance.length,
            attendance
        });

    } catch (error) {
        console.error("Get Attendance By Date Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


module.exports = {
    markAttendance,
    getStudentAttendance,
    getCourseAttendance,
    getAttendanceByDate
};