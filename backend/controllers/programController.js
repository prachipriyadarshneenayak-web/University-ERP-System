const Program = require("../models/Program");
const School = require("../models/School");
const Department = require("../models/Department");

// Get all programs
exports.getPrograms = async (req, res) => {
  try {
    const programs = await Program.find()
      .populate("school", "code name")
      .populate("department", "code name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: programs.length,
      programs,
    });
  } catch (error) {
    console.error("Get Programs Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch programs.",
    });
  }
};

// Get single program
exports.getProgramById = async (req, res) => {
  try {
    const program = await Program.findById(req.params.id)
      .populate("school", "code name")
      .populate("department", "code name");

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    res.status(200).json({
      success: true,
      program,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch program.",
    });
  }
};

// Create program
exports.createProgram = async (req, res) => {
  try {
    const {
      programCode,
      programName,
      school,
      department,
      degree,
      duration,
      totalSemesters,
      description,
      status,
    } = req.body;

    if (
      !programCode ||
      !programName ||
      !school ||
      !department ||
      !degree ||
      !duration ||
      !totalSemesters
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required program details.",
      });
    }

    const normalizedCode = programCode.trim().toUpperCase();

    const existingProgram = await Program.findOne({
      programCode: normalizedCode,
    });

    if (existingProgram) {
      return res.status(409).json({
        success: false,
        message: "Program code already exists.",
      });
    }

    const schoolExists = await School.findById(school);

    if (!schoolExists) {
      return res.status(404).json({
        success: false,
        message: "School not found.",
      });
    }

    const departmentExists = await Department.findOne({
      _id: department,
      school: school,
    });

    if (!departmentExists) {
      return res.status(400).json({
        success: false,
        message: "Department does not belong to the selected school.",
      });
    }

    const program = await Program.create({
      programCode: normalizedCode,
      programName,
      school,
      department,
      degree,
      duration: Number(duration),
      totalSemesters: Number(totalSemesters),
      description,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Program created successfully.",
      program,
    });
  } catch (error) {
    console.error("Create Program Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create program.",
    });
  }
};

// Update program
exports.updateProgram = async (req, res) => {
  try {
    const updates = { ...req.body };

    if (updates.programCode) {
      updates.programCode = updates.programCode.trim().toUpperCase();
    }

    if (updates.duration !== undefined) {
      updates.duration = Number(updates.duration);
    }

    if (updates.totalSemesters !== undefined) {
      updates.totalSemesters = Number(updates.totalSemesters);
    }

    const currentProgram = await Program.findById(req.params.id);

    if (!currentProgram) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    const school = updates.school || currentProgram.school;
    const department = updates.department || currentProgram.department;

    const departmentExists = await Department.findOne({
      _id: department,
      school: school,
    });

    if (!departmentExists) {
      return res.status(400).json({
        success: false,
        message: "Department does not belong to the selected school.",
      });
    }

    const program = await Program.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("school", "code name")
      .populate("department", "code name");

    res.status(200).json({
      success: true,
      message: "Program updated successfully.",
      program,
    });
  } catch (error) {
    console.error("Update Program Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Program code already exists.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update program.",
    });
  }
};

// Delete program
exports.deleteProgram = async (req, res) => {
  try {
    const program = await Program.findByIdAndDelete(req.params.id);

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Program deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete program.",
    });
  }
};