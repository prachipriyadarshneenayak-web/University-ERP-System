const Exam = require("../models/Exam");
const Course = require("../models/Course");

// =========================
// CREATE EXAM
// =========================

const createExam = async (req, res) => {
    try {
        const {
            examName,
            examType,
            course,
            examDate,
            maxMarks,
            description
        } = req.body;

        if (
            !examName ||
            !examType ||
            !course ||
            !examDate ||
            !maxMarks
        ) {
            return res.status(400).json({
                success: false,
                message: "Exam name, type, course, date and maximum marks are required"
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

        const exam = await Exam.create({
            examName,
            examType,
            course: courseExists._id,
            examDate,
            maxMarks,
            description
        });

        res.status(201).json({
            success: true,
            message: "Exam created successfully",
            exam
        });

    } catch (error) {
        console.error("Create Exam Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET ALL EXAMS
// =========================

const getExams = async (req, res) => {
    try {
        const exams = await Exam.find()
            .populate("course", "courseCode courseName department credits")
            .sort({ examDate: 1 });

        res.status(200).json({
            success: true,
            count: exams.length,
            exams
        });

    } catch (error) {
        console.error("Get Exams Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET EXAM BY ID
// =========================

const getExamById = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id)
            .populate("course", "courseCode courseName department credits");

        if (!exam) {
            return res.status(404).json({
                success: false,
                message: "Exam not found"
            });
        }

        res.status(200).json({
            success: true,
            exam
        });

    } catch (error) {
        console.error("Get Exam Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// UPDATE EXAM
// =========================

const updateExam = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id);

        if (!exam) {
            return res.status(404).json({
                success: false,
                message: "Exam not found"
            });
        }

        const allowedFields = [
            "examName",
            "examType",
            "examDate",
            "maxMarks",
            "description"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                exam[field] = req.body[field];
            }
        });

        await exam.save();

        res.status(200).json({
            success: true,
            message: "Exam updated successfully",
            exam
        });

    } catch (error) {
        console.error("Update Exam Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// DEACTIVATE EXAM
// =========================

const deactivateExam = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.id);

        if (!exam) {
            return res.status(404).json({
                success: false,
                message: "Exam not found"
            });
        }

        exam.isActive = false;

        await exam.save();

        res.status(200).json({
            success: true,
            message: "Exam deactivated successfully"
        });

    } catch (error) {
        console.error("Deactivate Exam Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


module.exports = {
    createExam,
    getExams,
    getExamById,
    updateExam,
    deactivateExam
};