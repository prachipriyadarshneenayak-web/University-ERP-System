const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        content: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            enum: [
                "Academic",
                "Examination",
                "Fees",
                "Event",
                "General",
                "Emergency"
            ],
            default: "General"
        },

        targetAudience: {
            type: String,
            enum: [
                "All",
                "Students",
                "Faculty",
                "HOD"
            ],
            default: "All"
        },

        publishedDate: {
            type: Date,
            default: Date.now
        },

        expiryDate: {
            type: Date
        },

        isActive: {
            type: Boolean,
            default: true
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Notice", noticeSchema);