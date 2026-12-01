
const School = require("../models/School");
const Department = require("../models/Department");

// Get all schools
const getSchools = async (req, res) => {
  try {
    const schools = await School.find().sort({ createdAt: -1 });

    const schoolsWithCounts = await Promise.all(
      schools.map(async (school) => {
        const departmentCount = await Department.countDocuments({
          school: school._id,
        });

        return {
          ...school.toObject(),
          departmentCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: schools.length,
      data: schoolsWithCounts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get school by ID
const getSchoolById = async (req, res) => {
  try {
    const school = await School.findById(req.params.id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    res.status(200).json({
      success: true,
      data: school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create school
const createSchool = async (req, res) => {
  try {
    const { code, name, dean, contact, email, establishedYear, description } =
      req.body;

    const existingSchool = await School.findOne({
      code: code?.trim().toUpperCase(),
    });

    if (existingSchool) {
      return res.status(400).json({
        success: false,
        message: "School code already exists",
      });
    }

    const school = await School.create({
      code,
      name,
      dean,
      contact,
      email,
      establishedYear,
      description,
    });

    res.status(201).json({
      success: true,
      message: "School created successfully",
      data: school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update school
const updateSchool = async (req, res) => {
  try {
    const school = await School.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "School updated successfully",
      data: school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete school
const deleteSchool = async (req, res) => {
  try {
    const school = await School.findById(req.params.id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found",
      });
    }

    const linkedDepartments = await Department.countDocuments({
      school: school._id,
    });

    if (linkedDepartments > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete school. Departments are linked to it.",
      });
    }

    await school.deleteOne();

    res.status(200).json({
      success: true,
      message: "School deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getSchools,
  getSchoolById,
  createSchool,
  updateSchool,
  deleteSchool,
};