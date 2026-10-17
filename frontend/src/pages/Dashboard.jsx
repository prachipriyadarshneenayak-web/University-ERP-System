import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboardService";

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const role = user?.role || "admin";

  const [dashboardData, setDashboardData] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadDashboardStats() {
      try {
        setStatsLoading(true);
        setStatsError("");

        const data = await getDashboardStats();

        if (!cancelled) {
          setDashboardData(data);
        }
      } catch (error) {
        if (!cancelled) {
          setStatsError(
            error.message || "Unable to load dashboard statistics."
          );
          console.error("Dashboard stats error:", error);
        }
      } finally {
        if (!cancelled) {
          setStatsLoading(false);
        }
      }
    }

    if (role === "admin") {
      loadDashboardStats();
    } else {
      setStatsLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [role]);

  const formatNumber = (value) =>
    Number(value ?? 0).toLocaleString("en-IN");

  const dashboardStats = {
    admin: [
      {
        title: "Total Students",
        value: statsLoading
          ? "..."
          : formatNumber(dashboardData?.totalStudents),
        icon: "👨‍🎓",
      },
      {
        title: "Total Faculty",
        value: statsLoading
          ? "..."
          : formatNumber(dashboardData?.totalFaculty),
        icon: "👨‍🏫",
      },
      {
        title: "Courses",
        value: statsLoading
          ? "..."
          : formatNumber(dashboardData?.totalCourses),
        icon: "📚",
      },
      {
        title: "Exams",
        value: statsLoading
          ? "..."
          : formatNumber(dashboardData?.totalExams),
        icon: "📝",
      },
    ],

    faculty: [
      { title: "My Students", value: "120", icon: "👨‍🎓" },
      { title: "Today's Classes", value: "4", icon: "📚" },
      { title: "Pending Attendance", value: "2", icon: "✓" },
      { title: "Upcoming Exams", value: "3", icon: "📝" },
    ],

    student: [
      { title: "Attendance", value: "87%", icon: "✓" },
      { title: "Current Semester", value: "5", icon: "📚" },
      { title: "Upcoming Exams", value: "3", icon: "📝" },
      { title: "Pending Fees", value: "₹12,500", icon: "₹" },
    ],
  };

  const stats = dashboardStats[role] || dashboardStats.admin;

  const recentNotices = dashboardData?.recentNotices || [];

  const attendancePercentage = Math.min(
    100,
    Math.max(
      0,
      Number.parseFloat(
        dashboardData?.attendance?.percentage || "0"
      ) || 0
    )
  );

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1>Welcome back, {user?.name || "User"} 👋</h1>
          <p>
            Here's what's happening in your university portal today.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            if (role === "admin") {
              navigate("/students");
            } else if (role === "faculty") {
              navigate("/attendance");
            } else {
              navigate("/results");
            }
          }}
        >
          {role === "admin" && "+ Add Student"}
          {role === "faculty" && "+ Mark Attendance"}
          {role === "student" && "View Results"}
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.title}>
            <div className="stat-icon">{stat.icon}</div>
            <h3>{stat.title}</h3>
            <strong>{stat.value}</strong>
            <p>
              {role === "admin" && "University overview"}
              {role === "faculty" && "Current academic activity"}
              {role === "student" && "Your academic information"}
            </p>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Attendance Overview</h2>
            <span>Current Semester</span>
          </div>

          {statsError && role === "admin" ? (
            <p>Unable to load attendance data.</p>
          ) : (
            <>
              <div className="attendance-item">
                <div>
                  <p>Overall Attendance</p>
                  <strong>
                    {statsLoading
                      ? "..."
                      : dashboardData?.attendance?.percentage ?? "0.00%"}
                  </strong>
                </div>

                <div className="progress-container">
                  <div
                    className="progress-bar"
                    style={{
                      width: `${attendancePercentage}%`,
                    }}
                  />
                </div>
              </div>

              <div className="attendance-stats">
                <div>
                  <strong>
                    {statsLoading
                      ? "..."
                      : formatNumber(
                          dashboardData?.attendance?.present
                        )}
                  </strong>
                  <span>Present Records</span>
                </div>

                <div>
                  <strong>
                    {statsLoading
                      ? "..."
                      : formatNumber(
                          dashboardData?.attendance?.absent
                        )}
                  </strong>
                  <span>Absent Records</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h2>Recent Notices</h2>
            <button
              className="dashboard-link-button"
              onClick={() => navigate("/notices")}
            >
              View All
            </button>
          </div>

          {statsLoading ? (
            <p>Loading notices...</p>
          ) : statsError ? (
            <p>Unable to load notices. Please try again.</p>
          ) : recentNotices.length > 0 ? (
            recentNotices.map((notice) => (
              <div
                className="notice-item"
                key={notice._id}
                onClick={() => navigate("/notices")}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <strong>{notice.title}</strong>
                  <p>{notice.category || "General"}</p>
                </div>

                <span>
                  {notice.publishedDate
                    ? new Date(
                        notice.publishedDate
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })
                    : "—"}
                </span>
              </div>
            ))
          ) : (
            <p>No active notices available.</p>
          )}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Upcoming Exams</h2>
            <button
              className="dashboard-link-button"
              onClick={() => navigate("/exams")}
            >
              View All
            </button>
          </div>

          <div
            className="exam-item"
            onClick={() => navigate("/exams")}
            style={{ cursor: "pointer" }}
          >
            <div>
              <strong>Data Structures & Algorithms</strong>
              <p>B.Tech CSE • Semester 5</p>
            </div>
            <span>18 Sep</span>
          </div>

          <div
            className="exam-item"
            onClick={() => navigate("/exams")}
            style={{ cursor: "pointer" }}
          >
            <div>
              <strong>Database Management System</strong>
              <p>B.Tech CSE • Semester 5</p>
            </div>
            <span>21 Sep</span>
          </div>

          <div
            className="exam-item"
            onClick={() => navigate("/exams")}
            style={{ cursor: "pointer" }}
          >
            <div>
              <strong>Operating Systems</strong>
              <p>B.Tech CSE • Semester 5</p>
            </div>
            <span>24 Sep</span>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h2>Today's Schedule</h2>
            <button
              className="dashboard-link-button"
              onClick={() => navigate("/timetable")}
            >
              View Timetable
            </button>
          </div>

          <div
            className="schedule-item"
            onClick={() => navigate("/timetable")}
            style={{ cursor: "pointer" }}
          >
            <div>
              <strong>Data Structures & Algorithms</strong>
              <p>Room 204 • 09:00 AM - 10:00 AM</p>
            </div>
            <span>CSE</span>
          </div>

          <div
            className="schedule-item"
            onClick={() => navigate("/timetable")}
            style={{ cursor: "pointer" }}
          >
            <div>
              <strong>Database Management System</strong>
              <p>Room 301 • 11:00 AM - 12:00 PM</p>
            </div>
            <span>CSE</span>
          </div>

          <div
            className="schedule-item"
            onClick={() => navigate("/timetable")}
            style={{ cursor: "pointer" }}
          >
            <div>
              <strong>Operating Systems</strong>
              <p>Lab 02 • 02:00 PM - 04:00 PM</p>
            </div>
            <span>CSE</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h2>System Overview</h2>
          </div>

          <div className="overview-grid">
            <div>
              <strong>—</strong>
              <span>Departments</span>
            </div>

            <div>
              <strong>
                {statsLoading
                  ? "..."
                  : formatNumber(dashboardData?.totalCourses)}
              </strong>
              <span>Courses</span>
            </div>

            <div>
              <strong>—</strong>
              <span>Subjects</span>
            </div>

            <div>
              <strong>
                {statsLoading
                  ? "..."
                  : formatNumber(dashboardData?.totalActiveNotices)}
              </strong>
              <span>Active Notices</span>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h2>Quick Actions</h2>
          </div>

          <div className="quick-actions">
            {role === "admin" && (
              <>
                <button onClick={() => navigate("/students")}>
                  Add Student
                </button>

                <button onClick={() => navigate("/faculty")}>
                  Add Faculty
                </button>

                <button onClick={() => navigate("/notices")}>
                  Create Notice
                </button>

                <button
                  onClick={() =>
                    alert(
                      "Report generation will be connected with backend."
                    )
                  }
                >
                  Generate Report
                </button>
              </>
            )}

            {role === "faculty" && (
              <>
                <button onClick={() => navigate("/attendance")}>
                  Mark Attendance
                </button>

                <button onClick={() => navigate("/students")}>
                  View Students
                </button>

                <button onClick={() => navigate("/exams")}>
                  View Exams
                </button>

                <button onClick={() => navigate("/results")}>
                  Manage Results
                </button>
              </>
            )}

            {role === "student" && (
              <>
                <button onClick={() => navigate("/attendance")}>
                  View Attendance
                </button>

                <button onClick={() => navigate("/timetable")}>
                  View Timetable
                </button>

                <button onClick={() => navigate("/exams")}>
                  View Exams
                </button>

                <button onClick={() => navigate("/results")}>
                  View Results
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;