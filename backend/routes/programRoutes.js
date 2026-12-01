const express = require("express");
const router = express.Router();

const {
  getPrograms,
  getProgramById,
  createProgram,
  updateProgram,
  deleteProgram,
} = require("../controllers/programController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Get all programs
router.get(
  "/",
  protect,
  authorize("admin", "faculty", "hod", "student"),
  getPrograms
);

// Get single program
router.get(
  "/:id",
  protect,
  authorize("admin", "faculty", "hod", "student"),
  getProgramById
);

// Create program
router.post(
  "/",
  protect,
  authorize("admin"),
  createProgram
);

// Update program
router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateProgram
);

// Delete program
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteProgram
);

module.exports = router;