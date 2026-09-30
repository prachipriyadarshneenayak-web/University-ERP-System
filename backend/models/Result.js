const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        exam: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Exam",
            required: true
        },

        marksObtained: {
            type: Number,
            required: true,
            min: 0
        },

        grade: {
            type: String,
            required: true,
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

// One result per student for each exam
resultSchema.index(
    { student: 1, exam: 1 },
    { unique: true }
);

module.exports = mongoose.model("Result", resultSchema);