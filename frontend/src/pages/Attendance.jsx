import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Attendance() {
  const { showToast } = useToast();
  const [selectedDate, setSelectedDate] = useState("2026-09-12");
  const [selectedDepartment, setSelectedDepartment] = useState("CSE");
  const [selectedSemester, setSelectedSemester] = useState("5");

  const [selectedSubject, setSelectedSubject] = useState(
    "Data Structures & Algorithms"
  );

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 5;

  const [students, setStudents] = useState([
    {
      id: "SU2026001",
      name: "Aarav Sharma",
      rollNo: "01",
      status: "Present",
    },
    {
      id: "SU2026002",
      name: "Priya Verma",
      rollNo: "02",
      status: "Present",
    },
    {
      id: "SU2026003",
      name: "Rahul Kumar",
      rollNo: "03",
      status: "Absent",
    },
    {
      id: "SU2026004",
      name: "Ananya Singh",
      rollNo: "04",
      status: "Present",
    },
    {
      id: "SU2026005",
      name: "Rohan Gupta",
      rollNo: "05",
      status: "Present",
    },
    {
      id: "SU2026006",
      name: "Sneha Sharma",
      rollNo: "06",
      status: "Present",
    },
    {
      id: "SU2026007",
      name: "Karan Verma",
      rollNo: "07",
      status: "Absent",
    },
    {
      id: "SU2026008",
      name: "Simran Gupta",
      rollNo: "08",
      status: "Present",
    },
  ]);

  // Search
  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.id.toLowerCase().includes(searchText) ||
      student.rollNo.toLowerCase().includes(searchText)
    );
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage
  );

  const startIndex =
    (currentPage - 1) * studentsPerPage;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  // Mark Attendance
  const markAttendance = (id, status) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, status }
          : student
      )
    );
  };

  // Mark All Present
  const markAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) => ({
        ...student,
        status: "Present",
      }))
    );
  };

  // Mark All Absent
  const markAllAbsent = () => {
    setStudents((prev) =>
      prev.map((student) => ({
        ...student,
        status: "Absent",
      }))
    );
  };

  // Reset Attendance
  const resetAttendance = () => {
    setStudents((prev) =>
      prev.map((student) => ({
        ...student,
        status: "Present",
      }))
    );

    alert("Attendance has been reset.");
  };

  // Save Attendance
  const saveAttendance = () => {
    showToast("Attendance saved successfully!", "success");
  };

  // Summary
  const presentCount = students.filter(
    (student) => student.status === "Present"
  ).length;

  const absentCount = students.filter(
    (student) => student.status === "Absent"
  ).length;

  const totalStudents = students.length;

  const attendancePercentage =
    totalStudents === 0
      ? 0
      : Math.round(
          (presentCount / totalStudents) * 100
        );

  return (
    <div className="attendance-page">

      {/* Page Header */}
      <div className="page-header">

        <div>
          <h1>Attendance Management</h1>

          <p>
            Mark and monitor student attendance
          </p>
        </div>

        <button
          className="primary-button"
          onClick={saveAttendance}
        >
          Save Attendance
        </button>

      </div>

      {/* Filters */}
      <div className="attendance-filters">

        <div className="form-field">
          <label>Date</label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="form-field">
          <label>Department</label>

          <select
            value={selectedDepartment}
            onChange={(e) => {
              setSelectedDepartment(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="CSE">
              Computer Science & Engineering
            </option>

            <option value="IT">
              Information Technology
            </option>

            <option value="ECE">
              Electronics & Communication
            </option>

            <option value="ME">
              Mechanical Engineering
            </option>
          </select>
        </div>

        <div className="form-field">
          <label>Semester</label>

          <select
            value={selectedSemester}
            onChange={(e) => {
              setSelectedSemester(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
            <option value="4">Semester 4</option>
            <option value="5">Semester 5</option>
            <option value="6">Semester 6</option>
            <option value="7">Semester 7</option>
            <option value="8">Semester 8</option>
          </select>
        </div>

        <div className="form-field">
          <label>Subject</label>

          <select
            value={selectedSubject}
            onChange={(e) =>
              setSelectedSubject(e.target.value)
            }
          >
            <option>
              Data Structures & Algorithms
            </option>

            <option>
              Database Management System
            </option>

            <option>
              Operating Systems
            </option>

            <option>
              Computer Networks
            </option>
          </select>
        </div>

      </div>

      {/* Summary Cards */}
      <div className="attendance-summary">

        <div className="attendance-summary-card">
          <span>Total Students</span>
          <strong>{totalStudents}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Present</span>
          <strong>{presentCount}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Absent</span>
          <strong>{absentCount}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Attendance</span>
          <strong>{attendancePercentage}%</strong>
        </div>

      </div>

      {/* Attendance Table */}
      <div className="student-table-card">

        <div className="table-header">

          <div>
            <h2>Mark Attendance</h2>

            <p>
              {selectedSubject} • {selectedDate}
            </p>
          </div>

          <div className="attendance-header-actions">

            <button
              className="secondary-button"
              onClick={markAllPresent}
            >
              Mark All Present
            </button>

            <button
              className="secondary-button"
              onClick={markAllAbsent}
            >
              Mark All Absent
            </button>

          </div>

        </div>

        {/* Search */}
        <div className="attendance-search-wrapper">

          <input
            type="text"
            className="search-input"
            placeholder="Search student by name, ID or roll number..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          {search && (
            <button
              className="secondary-button"
              onClick={() => {
                setSearch("");
                setCurrentPage(1);
              }}
            >
              Clear Search
            </button>
          )}

        </div>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Roll No.</th>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {currentStudents.length > 0 ? (
                currentStudents.map((student) => (

                  <tr key={student.id}>

                    <td>{student.rollNo}</td>

                    <td>
                      <strong>{student.id}</strong>
                    </td>

                    <td>

                      <div className="student-name">

                        <div className="student-avatar">
                          {student.name.charAt(0)}
                        </div>

                        <span>
                          {student.name}
                        </span>

                      </div>

                    </td>

                    <td>

                      <span
                        className={`status ${student.status.toLowerCase()}`}
                      >
                        {student.status}
                      </span>

                    </td>

                    <td>

                      <div className="attendance-actions">

                        <button
                          className={
                            student.status === "Present"
                              ? "attendance-present active"
                              : "attendance-present"
                          }
                          onClick={() =>
                            markAttendance(
                              student.id,
                              "Present"
                            )
                          }
                        >
                          Present
                        </button>

                        <button
                          className={
                            student.status === "Absent"
                              ? "attendance-absent active"
                              : "attendance-absent"
                          }
                          onClick={() =>
                            markAttendance(
                              student.id,
                              "Absent"
                            )
                          }
                        >
                          Absent
                        </button>

                      </div>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>

                  <td
                    colSpan="5"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No students found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredStudents.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">

              Showing{" "}
              <strong>{startIndex + 1}</strong>
              {" - "}
              <strong>
                {Math.min(
                  startIndex + studentsPerPage,
                  filteredStudents.length
                )}
              </strong>
              {" of "}
              <strong>
                {filteredStudents.length}
              </strong>
              {" students"}

            </div>

            <div className="pagination-controls">

              <button
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(currentPage - 1)
                }
              >
                ← Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (

                <button
                  key={page}
                  className={`pagination-number ${
                    currentPage === page
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setCurrentPage(page)
                  }
                >
                  {page}
                </button>

              ))}

              <button
                className="pagination-button"
                disabled={
                  currentPage === totalPages
                }
                onClick={() =>
                  setCurrentPage(currentPage + 1)
                }
              >
                Next →
              </button>

            </div>

          </div>
        )}

      </div>

      {/* Bottom Actions */}
      <div className="attendance-bottom-actions">

        <button
          className="secondary-button"
          onClick={resetAttendance}
        >
          Reset Attendance
        </button>

        <button
          className="primary-button"
          onClick={saveAttendance}
        >
          Save Attendance
        </button>

      </div>

    </div>
  );
}

export default Attendance;