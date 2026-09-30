const User = require("../models/User");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const Course = require("../models/Course");
const Exam = require("../models/Exam");
const Result = require("../models/Result");
const Notice = require("../models/Notice");
const Fee = require("../models/Fee");
const Attendance = require("../models/Attendance");

// =========================
// GET DASHBOARD STATISTICS
// =========================

const getDashboardStats = async (req, res) => {
    try {
        const [
            totalUsers,
            totalStudents,
            totalFaculty,
            totalCourses,
            totalExams,
            totalResults,
            totalNotices,
            paidFees,
            pendingFees,
            overdueFees,
            totalAttendance,
            presentAttendance,
            absentAttendance
        ] = await Promise.all([
            User.countDocuments(),

            Student.countDocuments(),

            Faculty.countDocuments(),

            Course.countDocuments(),

            Exam.countDocuments(),

            Result.countDocuments(),

            Notice.countDocuments({
                isActive: true
            }),

            Fee.aggregate([
                {
                    $match: {
                        status: "Paid"
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: {
                            $sum: "$amount"
                        }
                    }
                }
            ]),

            Fee.aggregate([
                {
                    $match: {
                        status: "Pending"
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: {
                            $sum: "$amount"
                        }
                    }
                }
            ]),

            Fee.aggregate([
                {
                    $match: {
                        status: "Overdue"
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: {
                            $sum: "$amount"
                        }
                    }
                }
            ]),

            Attendance.countDocuments(),

            Attendance.countDocuments({
                status: "Present"
            }),

            Attendance.countDocuments({
                status: "Absent"
            })
        ]);

        // =========================
        // ATTENDANCE PERCENTAGE
        // =========================

        const attendancePercentage =
            totalAttendance > 0
                ? ((presentAttendance / totalAttendance) * 100).toFixed(2)
                : "0.00";


        // =========================
        // RECENT NOTICES
        // =========================

        const recentNotices = await Notice.find({
            isActive: true
        })
            .select(
                "title category targetAudience publishedDate"
            )
            .sort({
                publishedDate: -1
            })
            .limit(5);


        // =========================
        // RESPONSE
        // =========================

        res.status(200).json({
            success: true,

            statistics: {

                // Basic statistics
                totalUsers,
                totalStudents,
                totalFaculty,
                totalCourses,
                totalExams,
                totalResults,
                totalActiveNotices: totalNotices,


                // Fee statistics
                fees: {
                    paid: paidFees[0]?.total || 0,
                    pending: pendingFees[0]?.total || 0,
                    overdue: overdueFees[0]?.total || 0
                },


                // Attendance statistics
                attendance: {
                    totalRecords: totalAttendance,
                    present: presentAttendance,
                    absent: absentAttendance,
                    percentage: `${attendancePercentage}%`
                },


                // Recent notices
                recentNotices
            }
        });

    } catch (error) {

        console.error(
            "Dashboard Stats Error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// =========================
// EXPORT
// =========================

module.exports = {
    getDashboardStats
};