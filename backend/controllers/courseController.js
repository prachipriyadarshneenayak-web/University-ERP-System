const Course = require("../models/Course");

// =========================
// CREATE COURSE
// =========================

const createCourse = async (req, res) => {
    try {
        const {
            courseCode,
            courseName,
            department,
            credits,
            semester,
            description
        } = req.body;

        if (
            !courseCode ||
            !courseName ||
            !department ||
            !credits ||
            !semester
        ) {
            return res.status(400).json({
                success: false,
                message: "Course code, name, department, credits and semester are required"
            });
        }

        const existingCourse = await Course.findOne({
            courseCode: courseCode.toUpperCase()
        });

        if (existingCourse) {
            return res.status(400).json({
                success: false,
                message: "Course code already exists"
            });
        }

        const course = await Course.create({
            courseCode,
            courseName,
            department,
            credits,
            semester,
            description
        });

        res.status(201).json({
            success: true,
            message: "Course created successfully",
            course
        });

    } catch (error) {
        console.error("Create Course Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET ALL COURSES
// =========================

const getCourses = async (req, res) => {
    try {
        const courses = await Course.find()
            .sort({ semester: 1, courseCode: 1 });

        res.status(200).json({
            success: true,
            count: courses.length,
            courses
        });

    } catch (error) {
        console.error("Get Courses Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET COURSE BY CODE
// =========================

const getCourseByCode = async (req, res) => {
    try {
        const course = await Course.findOne({
            courseCode: req.params.code.toUpperCase()
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            course
        });

    } catch (error) {
        console.error("Get Course Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// UPDATE COURSE
// =========================

const updateCourse = async (req, res) => {
    try {
        const course = await Course.findOne({
            courseCode: req.params.code.toUpperCase()
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        const allowedFields = [
            "courseName",
            "department",
            "credits",
            "semester",
            "description"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                course[field] = req.body[field];
            }
        });

        await course.save();

        res.status(200).json({
            success: true,
            message: "Course updated successfully",
            course
        });

    } catch (error) {
        console.error("Update Course Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// DEACTIVATE COURSE
// =========================

const deactivateCourse = async (req, res) => {
    try {
        const course = await Course.findOne({
            courseCode: req.params.code.toUpperCase()
        });

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        course.isActive = false;

        await course.save();

        res.status(200).json({
            success: true,
            message: "Course deactivated successfully"
        });

    } catch (error) {
        console.error("Deactivate Course Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


module.exports = {
    createCourse,
    getCourses,
    getCourseByCode,
    updateCourse,
    deactivateCourse
};