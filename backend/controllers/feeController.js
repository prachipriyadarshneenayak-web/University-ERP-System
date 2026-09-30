const Fee = require("../models/Fee");
const Student = require("../models/Student");

// =========================
// CREATE FEE
// =========================

const createFee = async (req, res) => {
    try {
        const {
            student,
            feeType,
            amount,
            dueDate,
            remarks
        } = req.body;

        if (!student || !feeType || amount === undefined || !dueDate) {
            return res.status(400).json({
                success: false,
                message: "Student, fee type, amount and due date are required"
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

        const fee = await Fee.create({
            student: studentExists._id,
            feeType,
            amount,
            dueDate,
            remarks
        });

        res.status(201).json({
            success: true,
            message: "Fee created successfully",
            fee
        });

    } catch (error) {
        console.error("Create Fee Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET ALL FEES
// =========================

const getFees = async (req, res) => {
    try {
        const fees = await Fee.find()
            .populate("student", "studentId name email department")
            .sort({ dueDate: 1 });

        res.status(200).json({
            success: true,
            count: fees.length,
            fees
        });

    } catch (error) {
        console.error("Get Fees Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// GET STUDENT FEES
// =========================

const getStudentFees = async (req, res) => {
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

        const fees = await Fee.find({
            student: student._id
        }).sort({ dueDate: 1 });

        res.status(200).json({
            success: true,
            count: fees.length,
            fees
        });

    } catch (error) {
        console.error("Get Student Fees Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// MARK FEE AS PAID
// =========================

const markFeeAsPaid = async (req, res) => {
    try {
        const {
            paymentDate,
            paymentMethod,
            transactionId
        } = req.body;

        const fee = await Fee.findById(req.params.id);

        if (!fee) {
            return res.status(404).json({
                success: false,
                message: "Fee record not found"
            });
        }

        fee.status = "Paid";
        fee.paymentDate = paymentDate || new Date();
        fee.paymentMethod = paymentMethod;
        fee.transactionId = transactionId;

        await fee.save();

        res.status(200).json({
            success: true,
            message: "Fee marked as paid successfully",
            fee
        });

    } catch (error) {
        console.error("Mark Fee Paid Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// UPDATE OVERDUE FEES
// =========================

const updateOverdueFees = async (req, res) => {
    try {
        const result = await Fee.updateMany(
            {
                status: "Pending",
                dueDate: { $lt: new Date() }
            },
            {
                $set: { status: "Overdue" }
            }
        );

        res.status(200).json({
            success: true,
            message: "Overdue fees updated successfully",
            updatedCount: result.modifiedCount
        });

    } catch (error) {
        console.error("Update Overdue Fees Error:", error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


module.exports = {
    createFee,
    getFees,
    getStudentFees,
    markFeeAsPaid,
    updateOverdueFees
};