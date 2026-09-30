const express = require("express");

const {
    createFee,
    getFees,
    getStudentFees,
    markFeeAsPaid,
    updateOverdueFees
} = require("../controllers/feeController");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Create fee
router.post(
    "/",
    protect,
    authorize("admin"),
    createFee
);

// Get all fees
router.get(
    "/",
    protect,
    authorize("admin", "faculty", "hod"),
    getFees
);

// Get fees of a student
router.get(
    "/student/:studentId",
    protect,
    authorize("admin", "faculty", "student"),
    getStudentFees
);

// Mark fee as paid
router.patch(
    "/:id/pay",
    protect,
    authorize("admin"),
    markFeeAsPaid
);

// Update overdue fees
router.patch(
    "/update-overdue",
    protect,
    authorize("admin"),
    updateOverdueFees
);

module.exports = router;