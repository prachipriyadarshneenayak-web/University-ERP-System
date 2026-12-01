const Department = require("../models/Department");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");

// Get all departments

exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find()
      .populate("school", "code name")
      .sort({ createdAt: -1 });

    const departmentsWithCounts = await Promise.all(
      departments.map(async (department) => {
        const [studentCount, facultyCount] =
          await Promise.all([
            Student.countDocuments({
              department: department.code,
            }),
            Faculty.countDocuments({
              department: department.code,
            }),
          ]);

        return {
          ...department.toObject(),
          students: studentCount,
          faculty: facultyCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: departmentsWithCounts.length,
      departments: departmentsWithCounts,
    });
  } catch (error) {
    console.error("Get Departments Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch departments.",
    });
  }
};

// Get one department
exports.getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);

    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Department not found.",
      });
    }

    res.status(200).json({
      success: true,
      department,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch department.",
    });
  }
};

// Create department
exports.createDepartment = async (req, res) => {
  try {
    const {
      code,
      name,
      hod,
      contact,
      email,
      establishedYear,
      description,
      status,
      school,
    } = req.body;

    if (!code || !name) {
      return res.status(400).json({
        success: false,
        message: "Department code and name are required.",
      });
    }

    const normalizedCode = code.trim().toUpperCase();

    const existingDepartment = await Department.findOne({
      code: normalizedCode,
    });

    if (existingDepartment) {
      return res.status(409).json({
        success: false,
        message: "Department code already exists.",
      });
    }

    const department = await Department.create({
      code: normalizedCode,
      name,
      hod,
      contact,
      email,
      establishedYear:
        establishedYear === "" || establishedYear == null
          ? null
          : Number(establishedYear),
      description,
      status,
      school: school || null,
    });

    res.status(201).json({
      success: true,
      message: "Department created successfully.",
      department,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create department.",
    });
  }
};

// Update department
exports.updateDepartment = async (req, res) => {
  try {
    const updates = { ...req.body };

    if (updates.code) {
      updates.code = updates.code.trim().toUpperCase();
    }

    if (updates.establishedYear !== undefined) {
      updates.establishedYear =
        updates.establishedYear === "" ||
        updates.establishedYear === null
          ? null
          : Number(updates.establishedYear);
    }

    const department = await Department.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    ).populate("school", "code name");

    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Department not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Department updated successfully.",
      department,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Department code already exists.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update department.",
    });
  }
};

// Delete department
exports.deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(
      req.params.id
    );

    if (!department) {
      return res.status(404).json({
        success: false,
        message: "Department not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Department deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete department.",
    });
  }
};