const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        feeType: {
            type: String,
            enum: [
                "Tuition",
                "Hostel",
                "Examination",
                "Library",
                "Transport",
                "Other"
            ],
            required: true
        },

        amount: {
            type: Number,
            required: true,
            min: 0
        },

        dueDate: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["Pending", "Paid", "Overdue"],
            default: "Pending"
        },

        paymentDate: {
            type: Date
        },

        paymentMethod: {
            type: String,
            enum: ["Cash", "Online", "Card", "UPI", "Bank Transfer"]
        },

        transactionId: {
            type: String,
            trim: true
        },

        remarks: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Fee", feeSchema);