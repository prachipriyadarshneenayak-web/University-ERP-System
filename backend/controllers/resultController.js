const Result = require("../models/Result");
const Student = require("../models/Student");
const Exam = require("../models/Exam");

// =========================
// CREATE RESULT
// =========================

const createResult = async (req, res) => {
    try {
        const {
            student,
            exam,
            marksObtained,
            grade,
            remarks
        } = req.body;

        if (
            !student ||
            !exam ||
            marksObtained === undefined ||
            !grade
        ) {
            return res.status(400).json({
                success: false,
                message: "Student, exam, marks and grade are required"
            });
        }

        const studentExists = await Student.findOne({
            studentId: student
        });

        if (!studentExists) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const examExists = await Exam.findById(exam);

        if (!examExists) {
            return res.status(404).json({
                success: false,
                message: "Exam not found"
            });
        }

        if (marksObtained < 0 || marksObtained > examExists.maxMarks) {
            return res.status(400).json({
                success: false,
                message: `Marks must be between 0 and ${examExists.maxMarks}`
            });
        }

        const existingResult = await Result.findOne({
            student: studentExists._id,
            exam: examExists._id
        });

        if (existingResult) {
            return res.status(400).json({
                success: false,
                message: "Result already exists for this student"
            });
        }

        const result = await Result.create({
            student: studentExists._id,
            exam: examExists._id,
            marksObtained,
            grade,
            remarks
        });

        res.status(201).json({
            success: true,
            message: "Result created successfully",
            result
        });

    } catch (error) {
        console.error("Create Result Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET ALL RESULTS
// =========================

const getResults = async (req, res) => {
    try {
        const results = await Result.find()
            .populate("student", "studentId name email department")
            .populate(
                "exam",
                "examName examType examDate maxMarks course"
            )
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: results.length,
            results
        });

    } catch (error) {
        console.error("Get Results Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET STUDENT RESULTS
// =========================

const getStudentResults = async (req, res) => {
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

        const results = await Result.find({
            student: student._id
        })
            .populate(
                "exam",
                "examName examType examDate maxMarks course"
            )
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: results.length,
            results
        });

    } catch (error) {
        console.error("Get Student Results Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET RESULTS BY EXAM
// =========================

const getExamResults = async (req, res) => {
    try {
        const exam = await Exam.findById(req.params.examId);

        if (!exam) {
            return res.status(404).json({
                success: false,
                message: "Exam not found"
            });
        }

        const results = await Result.find({
            exam: exam._id
        })
            .populate("student", "studentId name email department")
            .sort({ marksObtained: -1 });

        res.status(200).json({
            success: true,
            count: results.length,
            results
        });

    } catch (error) {
        console.error("Get Exam Results Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// UPDATE RESULT
// =========================

const updateResult = async (req, res) => {
    try {
        const result = await Result.findById(req.params.id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Result not found"
            });
        }

        const allowedFields = [
            "marksObtained",
            "grade",
            "remarks"
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                result[field] = req.body[field];
            }
        });

        const exam = await Exam.findById(result.exam);

        if (
            result.marksObtained < 0 ||
            result.marksObtained > exam.maxMarks
        ) {
            return res.status(400).json({
                success: false,
                message: `Marks must be between 0 and ${exam.maxMarks}`
            });
        }

        await result.save();

        res.status(200).json({
            success: true,
            message: "Result updated successfully",
            result
        });

    } catch (error) {
        console.error("Update Result Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


module.exports = {
    createResult,
    getResults,
    getStudentResults,
    getExamResults,
    updateResult
};