import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  return (
    <div className="dashboard">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to  Sharda University Agra Management Portal</p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/students")}
        >
          + Add New
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon">S</div>
          <h3>Total Students</h3>
          <strong>1,250</strong>
          <p>↑ 8.2% from last semester</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">F</div>
          <h3>Total Faculty</h3>
          <strong>85</strong>
          <p>↑ 4.5% from last semester</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">D</div>
          <h3>Departments</h3>
          <strong>12</strong>
          <p>Academic departments</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">C</div>
          <h3>Total Courses</h3>
          <strong>48</strong>
          <p>Active academic courses</p>
        </div>

      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">

        {/* Attendance */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Attendance Overview</h2>
            <span>Current Semester</span>
          </div>

          <div className="attendance-item">
            <div>
              <p>Overall Attendance</p>
              <strong>82%</strong>
            </div>

            <div className="progress-container">
              <div
                className="progress-bar"
                style={{ width: "82%" }}
              ></div>
            </div>
          </div>

          <div className="attendance-stats">
            <div>
              <strong>1,025</strong>
              <span>Students Meeting Requirement</span>
            </div>

            <div>
              <strong>225</strong>
              <span>Below Requirement</span>
            </div>
          </div>
        </div>

        {/* Recent Notices */}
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

          <div className="notice-item">
            <div>
              <strong>Semester Examination</strong>
              <p>End semester examination schedule released.</p>
            </div>
            <span>Today</span>
          </div>

          <div className="notice-item">
            <div>
              <strong>Holiday Notice</strong>
              <p>University will remain closed on the upcoming holiday.</p>
            </div>
            <span>2 days ago</span>
          </div>

          <div className="notice-item">
            <div>
              <strong>Assignment Submission</strong>
              <p>Students are requested to submit assignments.</p>
            </div>
            <span>4 days ago</span>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="dashboard-grid">

        {/* Upcoming Exams */}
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

          <div className="exam-item">
            <div>
              <strong>Data Structures & Algorithms</strong>
              <p>B.Tech CSE • Semester 5</p>
            </div>
            <span>18 Sep</span>
          </div>

          <div className="exam-item">
            <div>
              <strong>Database Management System</strong>
              <p>B.Tech CSE • Semester 5</p>
            </div>
            <span>21 Sep</span>
          </div>

          <div className="exam-item">
            <div>
              <strong>Operating Systems</strong>
              <p>B.Tech CSE • Semester 5</p>
            </div>
            <span>24 Sep</span>
          </div>
        </div>

        {/* Today's Schedule */}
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

          <div className="schedule-item">
            <div>
              <strong>Data Structures & Algorithms</strong>
              <p>Room 204 • 09:00 AM - 10:00 AM</p>
            </div>
            <span>CSE</span>
          </div>

          <div className="schedule-item">
            <div>
              <strong>Database Management System</strong>
              <p>Room 301 • 11:00 AM - 12:00 PM</p>
            </div>
            <span>CSE</span>
          </div>

          <div className="schedule-item">
            <div>
              <strong>Operating Systems</strong>
              <p>Lab 02 • 02:00 PM - 04:00 PM</p>
            </div>
            <span>CSE</span>
          </div>
        </div>

      </div>

      {/* System Overview */}
      <div className="dashboard-grid">

        <div className="dashboard-card">
          <div className="card-header">
            <h2>System Overview</h2>
          </div>

          <div className="overview-grid">
            <div>
              <strong>12</strong>
              <span>Departments</span>
            </div>

            <div>
              <strong>48</strong>
              <span>Courses</span>
            </div>

            <div>
              <strong>156</strong>
              <span>Subjects</span>
            </div>

            <div>
              <strong>34</strong>
              <span>Active Notices</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2>Quick Actions</h2>
          </div>

          <div className="quick-actions">
            <button onClick={() => navigate("/students")}>
              Add Student
            </button>

            <button onClick={() => navigate("/faculty")}>
              Add Faculty
            </button>

            <button onClick={() => navigate("/notices")}>
              Create Notice
            </button>

            <button onClick={() => alert("Report generation will be connected with backend.")}>
              Generate Report
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;