const Student = require("../models/Student");
const User = require("../models/User");

// =========================
// CREATE STUDENT
// =========================

const createStudent = async (req, res) => {
    try {
        const {
            user,
            studentId,
            name,
            email,
            phone,
            dateOfBirth,
            gender,
            department,
            course,
            semester,
            admissionYear,
            address
        } = req.body;

        if (!user || !studentId || !name || !email) {
            return res.status(400).json({
                success: false,
                message: "User, student ID, name and email are required"
            });
        }

        const existingStudent = await Student.findOne({
            $or: [{ studentId }, { email }]
        });

        if (existingStudent) {
            return res.status(400).json({
                success: false,
                message: "Student ID or email already exists"
            });
        }

        const existingUser = await User.findById(user);

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (existingUser.role !== "student") {
            return res.status(400).json({
                success: false,
                message: "The selected user is not a student"
            });
        }

        const student = await Student.create({
            user,
            studentId,
            name,
            email,
            phone,
            dateOfBirth,
            gender,
            department,
            course,
            semester,
            admissionYear,
            address
        });

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            student
        });

    } catch (error) {
        console.error("Create Student Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET ALL STUDENTS
// =========================

const getStudents = async (req, res) => {
    try {
        const students = await Student.find()
            .populate("user", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        console.error("Get Students Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET STUDENT BY ID
// =========================

const getStudentById = async (req, res) => {
    try {
        const student = await Student.findOne({
            studentId: req.params.id
        }).populate("user", "name email role");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        console.error("Get Student Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// UPDATE STUDENT
// =========================

const updateStudent = async (req, res) => {
    try {
       const student = await Student.findOne({ studentId: req.params.id });
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const allowedFields = [
            "name",
            "email",
            "phone",
            "dateOfBirth",
            "gender",
            "department",
            "course",
            "semester",
            "admissionYear",
            "address"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                student[field] = req.body[field];
            }
        });

        await student.save();

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student
        });

    } catch (error) {
        console.error("Update Student Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// DEACTIVATE STUDENT
// =========================

const deactivateStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        student.isActive = false;

        await student.save();

        res.status(200).json({
            success: true,
            message: "Student deactivated successfully"
        });

    } catch (error) {
        console.error("Deactivate Student Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// EXPORT
// =========================

module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deactivateStudent
};