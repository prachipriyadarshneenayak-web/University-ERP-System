const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
    {
        examName: {
            type: String,
            required: true,
            trim: true
        },

        examType: {
            type: String,
            enum: [
                "Mid Semester",
                "End Semester",
                "Internal",
                "Practical",
                "Other"
            ],
            required: true
        },

        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course",
            required: true
        },

        examDate: {
            type: Date,
            required: true
        },

        maxMarks: {
            type: Number,
            required: true,
            min: 1
        },

        description: {
            type: String,
            trim: true
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Exam", examSchema);