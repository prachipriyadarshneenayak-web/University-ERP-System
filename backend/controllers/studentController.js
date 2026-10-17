const Student = require("../models/Student");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// =========================
// CREATE STUDENT
// =========================

const createStudent = async (req, res) => {
    try {
        const {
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

        // Required fields
        if (!studentId || !name || !email) {
            return res.status(400).json({
                success: false,
                message: "Student ID, name and email are required"
            });
        }

        // Check duplicate student
        const existingStudent = await Student.findOne({
            $or: [{ studentId }, { email }]
        });

        if (existingStudent) {
            return res.status(400).json({
                success: false,
                message: "Student ID or email already exists"
            });
        }

        // Check duplicate user email
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "A user with this email already exists"
            });
        }

        // Generate initial password
        const initialPassword = `${studentId}@123`;

        const hashedPassword = await bcrypt.hash(
            initialPassword,
            10
        );

        // Create student user account
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "student"
        });

        // Create student record
        const student = await Student.create({
            user: user._id,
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
            "address",
            "isActive"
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
// DELETE STUDENT
// =========================

const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        // Delete linked user account
        if (student.user) {
            await User.findByIdAndDelete(student.user);
        }

        // Delete student record
        await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        console.error("Delete Student Error:", error);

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
    deactivateStudent,
    deleteStudent
};