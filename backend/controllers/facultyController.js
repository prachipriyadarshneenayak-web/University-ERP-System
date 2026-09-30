const Faculty = require("../models/Faculty");
const User = require("../models/User");

// =========================
// CREATE FACULTY
// =========================

const createFaculty = async (req, res) => {
    try {
        const {
            user,
            facultyId,
            name,
            email,
            phone,
            department,
            designation,
            qualification,
            joiningDate
        } = req.body;

        if (!user || !facultyId || !name || !email || !department) {
            return res.status(400).json({
                success: false,
                message: "User, faculty ID, name, email and department are required"
            });
        }

        const existingFaculty = await Faculty.findOne({
            $or: [{ facultyId }, { email }]
        });

        if (existingFaculty) {
            return res.status(400).json({
                success: false,
                message: "Faculty ID or email already exists"
            });
        }

        const existingUser = await User.findById(user);

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (existingUser.role !== "faculty") {
            return res.status(400).json({
                success: false,
                message: "The selected user is not a faculty member"
            });
        }

        const faculty = await Faculty.create({
            user,
            facultyId,
            name,
            email,
            phone,
            department,
            designation,
            qualification,
            joiningDate
        });

        res.status(201).json({
            success: true,
            message: "Faculty created successfully",
            faculty
        });

    } catch (error) {
        console.error("Create Faculty Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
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
// EXPORT
// =========================

module.exports = {
    createFaculty,
    getFaculty,
    getFacultyById,
    updateFaculty,
    deactivateFaculty
};