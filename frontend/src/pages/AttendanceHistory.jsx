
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

  const [studentReport, setStudentReport] = useState([]);
  const [reportLoading, setReportLoading] = useState(false);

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


  useEffect(() => {
    const fetchStudentReport = async () => {
      if (!token) return;

      try {
        setReportLoading(true);

        const response = await fetch(
          "http://localhost:5000/api/attendance/course/CSE501",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load student report");
        }

        const reportMap = {};

        (data.attendance || []).forEach((record) => {
          const student = record.student;

          if (!student?._id) return;

          if (!reportMap[student._id]) {
            reportMap[student._id] = {
              id: student._id,
              studentId: student.studentId,
              name: student.name,
              present: 0,
              absent: 0,
            };
          }

          if (record.status === "Present") {
            reportMap[student._id].present += 1;
          } else if (record.status === "Absent") {
            reportMap[student._id].absent += 1;
          }
        });

        setStudentReport(Object.values(reportMap));
      } catch (error) {
        console.error("Student report error:", error);
        showToast(error.message, "error");
      } finally {
        setReportLoading(false);
      }
    };

    fetchStudentReport();
  }, [token]);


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

      <div className="table-container">
        <h3>Student-wise Attendance Report</h3>

        {reportLoading ? (
          <p>Loading student report...</p>
        ) : studentReport.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Total Classes</th>
                <th>Attendance %</th>
              </tr>
            </thead>

            <tbody>
              {studentReport.map((student) => {
                const total = student.present + student.absent;

                const percentage =
                  total > 0
                    ? ((student.present / total) * 100).toFixed(1)
                    : "0.0";

                return (
                  <tr key={student.id}>
                    <td>{student.studentId}</td>
                    <td>{student.name}</td>
                    <td>{student.present}</td>
                    <td>{student.absent}</td>
                    <td>{total}</td>
                    <td>{percentage}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p>No student attendance records found.</p>
        )}
      </div>
    </div>
  );
}

export default AttendanceHistory;