const mongoose = require("mongoose");

const programSchema = new mongoose.Schema(
  {
    programCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    programName: {
      type: String,
      required: true,
      trim: true,
    },

    school: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
      required: true,
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    degree: {
      type: String,
      required: true,
      trim: true,
    },

    duration: {
      type: Number,
      required: true,
      min: 1,
    },

    totalSemesters: {
      type: Number,
      required: true,
      min: 1,
      max: 16,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Program", programSchema);