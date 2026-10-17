
const Fee = require("../models/Fee");
const Student = require("../models/Student");

// CREATE FEE
const createFee = async (req, res) => {
    try {
        const { student, feeType, amount, dueDate, remarks } = req.body;

        if (!student || !feeType || amount === undefined || !dueDate) {
            return res.status(400).json({
                success: false,
                message: "Student, fee type, amount and due date are required"
            });
        }

        const totalAmount = Number(amount);

        if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Fee amount must be greater than zero"
            });
        }

        const studentExists = await Student.findOne({ studentId: student });

        if (!studentExists) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const fee = await Fee.create({
            student: studentExists._id,
            feeType,
            amount: totalAmount,
            paidAmount: 0,
            pendingAmount: totalAmount,
            dueDate,
            status: "Pending",
            remarks
        });

        return res.status(201).json({
            success: true,
            message: "Fee created successfully",
            fee
        });
    } catch (error) {
        console.error("Create Fee Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// GET ALL FEES
const getFees = async (req, res) => {
    try {
        const fees = await Fee.find()
            .populate("student", "studentId name email department")
            .sort({ dueDate: 1 });

        return res.status(200).json({
            success: true,
            count: fees.length,
            fees
        });
    } catch (error) {
        console.error("Get Fees Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// GET STUDENT FEES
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

        return res.status(200).json({
            success: true,
            count: fees.length,
            fees
        });
    } catch (error) {
        console.error("Get Student Fees Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// RECORD PAYMENT — supports partial payments
const markFeeAsPaid = async (req, res) => {
    try {
        const {
            amount: paymentAmountInput,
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

        const alreadyPaid = Number(
            fee.paidAmount ?? (fee.status === "Paid" ? fee.amount : 0)
        );

        const remaining = Math.max(0, Number(fee.amount) - alreadyPaid);

        // If amount is omitted, pay the remaining balance.
        const paymentAmount = paymentAmountInput === undefined
            ? remaining
            : Number(paymentAmountInput);

        if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Payment amount must be greater than zero"
            });
        }

        if (paymentAmount > remaining) {
            return res.status(400).json({
                success: false,
                message: `Payment cannot exceed the pending amount of ${remaining}`
            });
        }

        if (!paymentMethod) {
            return res.status(400).json({
                success: false,
                message: "Payment method is required"
            });
        }

        const newPaidAmount = alreadyPaid + paymentAmount;
        const newPendingAmount = Math.max(
            0,
            Number(fee.amount) - newPaidAmount
        );

        fee.paidAmount = newPaidAmount;
        fee.pendingAmount = newPendingAmount;
        fee.status = newPendingAmount === 0
            ? "Paid"
            : "Partial";
        fee.paymentDate = paymentDate || new Date();
        fee.paymentMethod = paymentMethod;
        fee.transactionId = transactionId || fee.transactionId;

        await fee.save();

        return res.status(200).json({
            success: true,
            message: newPendingAmount === 0
                ? "Fee fully paid successfully"
                : "Partial payment recorded successfully",
            fee
        });
    } catch (error) {
        console.error("Record Fee Payment Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

// UPDATE OVERDUE FEES
const updateOverdueFees = async (req, res) => {
    try {
        const result = await Fee.updateMany(
            {
                status: { $in: ["Pending", "Partial"] },
                dueDate: { $lt: new Date() }
            },
            {
                $set: { status: "Overdue" }
            }
        );

        return res.status(200).json({
            success: true,
            message: "Overdue fees updated successfully",
            updatedCount: result.modifiedCount
        });
    } catch (error) {
        console.error("Update Overdue Fees Error:", error);
        return res.status(500).json({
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