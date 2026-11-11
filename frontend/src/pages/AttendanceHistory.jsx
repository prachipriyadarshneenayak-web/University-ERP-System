
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

function AttendanceHistory() {
  const { token } = useAuth();
  const { showToast } = useToast();

  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAttendanceHistory = async () => {
      if (!token || !selectedDate) return;

      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:5000/api/attendance/date/${selectedDate}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to fetch attendance history"
          );
        }

        setAttendance(data.attendance || []);
      } catch (error) {
        console.error("Attendance history error:", error);
        showToast(error.message, "error");
        setAttendance([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendanceHistory();
  }, [token, selectedDate]);

  const presentCount = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentCount = attendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const totalCount = attendance.length;

  const attendancePercentage =
  totalCount > 0
    ? ((presentCount / totalCount) * 100).toFixed(1)
    : "0.0";

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Attendance History</h1>
          <p>View saved student attendance records.</p>
        </div>
      </div>

      <div className="attendance-control-bar">
        <div className="attendance-date-control">
          <label>Select Attendance Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(event) =>
              setSelectedDate(event.target.value)
            }
          />
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Records</h3>
          <h2>{totalCount}</h2>
        </div>

        <div className="stat-card">
          <h3>Present</h3>
          <h2>{presentCount}</h2>
        </div>

        <div className="stat-card">
          <h3>Absent</h3>
          <h2>{absentCount}</h2>
        </div>

        <div className="stat-card">
          <h3>Attendance Percentage</h3>
          <h2>{attendancePercentage}%</h2>
        </div>
      </div>

      <div className="table-container">
        <h3>Attendance Records</h3>

        {loading ? (
          <p>Loading attendance records...</p>
        ) : attendance.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Course</th>
                <th>Faculty</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((record) => (
                <tr key={record._id}>
                  <td>{record.student?.studentId || "-"}</td>
                  <td>{record.student?.name || "-"}</td>
                  <td>{record.course?.courseName || "-"}</td>
                  <td>{record.faculty?.name || "-"}</td>
                  <td>{selectedDate}</td>
                  <td>
                    <span
                      className={
                        record.status === "Present"
                          ? "attendance-status-present"
                          : "attendance-status-absent"
                      }
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No attendance records found for this date.</p>
        )}
      </div>
    </div>
  );
}

export default AttendanceHistory;