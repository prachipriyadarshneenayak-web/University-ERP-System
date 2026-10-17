const Faculty = require("../models/Faculty");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// =========================
// CREATE FACULTY
// =========================


const createFaculty = async (req, res) => {
    let createdUser = null;

    try {
        const {
            facultyId,
            name,
            email,
            password,
            phone,
            department,
            designation,
            qualification,
            joiningDate
        } = req.body;

        if (!facultyId || !name || !email || !department || !password) {
            return res.status(400).json({
                success: false,
                message: "Faculty ID, name, email, department and password are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "This email is already registered"
            });
        }

        const existingFaculty = await Faculty.findOne({
            facultyId: facultyId.trim()
        });

        if (existingFaculty) {
            return res.status(400).json({
                success: false,
                message: "Faculty ID already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        createdUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "faculty"
        });

        const faculty = await Faculty.create({
            user: createdUser._id,
            facultyId: facultyId.trim(),
            name: name.trim(),
            email: normalizedEmail,
            phone,
            department,
            designation,
            qualification,
            joiningDate: joiningDate || undefined
        });

        return res.status(201).json({
            success: true,
            message: "Faculty created successfully",
            faculty
        });

    } catch (error) {
        // Roll back the newly created user if faculty creation fails.
        if (createdUser) {
            try {
                await User.findByIdAndDelete(createdUser._id);
            } catch (cleanupError) {
                console.error("User cleanup error:", cleanupError);
            }
        }

        console.error("Create Faculty Error:", error);

        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Faculty ID or email already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create faculty"
        });
    }
};


// =========================
// GET ALL FACULTY
// =========================

const getFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.find()
            .populate("user", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: faculty.length,
            faculty
        });

    } catch (error) {
        console.error("Get Faculty Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET FACULTY BY ID
// =========================

const getFacultyById = async (req, res) => {
    try {
        const faculty = await Faculty.findOne({
            facultyId: req.params.id
        }).populate("user", "name email role");

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: "Faculty not found"
            });
        }

        res.status(200).json({
            success: true,
            faculty
        });

    } catch (error) {
        console.error("Get Faculty Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// UPDATE FACULTY
// =========================

const updateFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findOne({
            facultyId: req.params.id
        });

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: "Faculty not found"
            });
        }

        const allowedFields = [
            "name",
            "email",
            "phone",
            "department",
            "designation",
            "qualification",
            "joiningDate"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                faculty[field] = req.body[field];
            }
        });

        await faculty.save();

        res.status(200).json({
            success: true,
            message: "Faculty updated successfully",
            faculty
        });

    } catch (error) {
        console.error("Update Faculty Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// DEACTIVATE FACULTY
// =========================

const deactivateFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findOne({
            facultyId: req.params.id
        });

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: "Faculty not found"
            });
        }

        faculty.isActive = false;

        await faculty.save();

        res.status(200).json({
            success: true,
            message: "Faculty deactivated successfully"
        });

    } catch (error) {
        console.error("Deactivate Faculty Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// =========================
// DELETE FACULTY
// =========================

const deleteFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findOne({
            facultyId: req.params.id
        });

        if (!faculty) {
            return res.status(404).json({
                success: false,
                message: "Faculty not found"
            });
        }

        // Delete linked user account
        if (faculty.user) {
            await User.findByIdAndDelete(faculty.user);
        }

        // Delete faculty record
        await Faculty.findByIdAndDelete(faculty._id);

        res.status(200).json({
            success: true,
            message: "Faculty deleted successfully"
        });

    } catch (error) {
        console.error("Delete Faculty Error:", error);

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
    createFaculty,
    getFaculty,
    getFacultyById,
    updateFaculty,
    deactivateFaculty,
    deleteFaculty
};