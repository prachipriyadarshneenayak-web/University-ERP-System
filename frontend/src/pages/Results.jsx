import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Results() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);
  const [editResult, setEditResult] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [examFilter, setExamFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 5;

  const [resultData, setResultData] = useState([
    {
      id: "RES001",
      studentId: "SU2026001",
      student: "Aarav Sharma",
      department: "CSE",
      semester: "5",
      subject: "Data Structures & Algorithms",
      exam: "End Semester",
      maxMarks: 100,
      obtained: 86,
      grade: "A",
      percentage: 86,
      status: "Pass",
      resultDate: "2026-09-05",
      remarks: "Good performance",
    },
    {
      id: "RES002",
      studentId: "SU2026002",
      student: "Priya Verma",
      department: "IT",
      semester: "5",
      subject: "Database Management System",
      exam: "End Semester",
      maxMarks: 100,
      obtained: 91,
      grade: "A+",
      percentage: 91,
      status: "Pass",
      resultDate: "2026-09-05",
      remarks: "Excellent performance",
    },
    {
      id: "RES003",
      studentId: "SU2026003",
      student: "Rahul Kumar",
      department: "CSE",
      semester: "5",
      subject: "Operating Systems",
      exam: "End Semester",
      maxMarks: 100,
      obtained: 38,
      grade: "F",
      percentage: 38,
      status: "Fail",
      resultDate: "2026-09-05",
      remarks: "Needs improvement",
    },
    {
      id: "RES004",
      studentId: "SU2026004",
      student: "Ananya Singh",
      department: "CSE",
      semester: "5",
      subject: "Computer Networks",
      exam: "End Semester",
      maxMarks: 100,
      obtained: 78,
      grade: "B+",
      percentage: 78,
      status: "Pass",
      resultDate: "2026-09-05",
      remarks: "Good performance",
    },
  ]);

  // Calculate Grade
  const calculateGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C";
    if (percentage >= 40) return "D";
    return "F";
  };

  // Calculate Result Status
  const calculateStatus = (obtained, maxMarks) => {
    const percentage = (obtained / maxMarks) * 100;
    return percentage >= 40 ? "Pass" : "Fail";
  };

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Not Available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // Search + Filters
  const filteredResults = resultData.filter((result) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      result.id.toLowerCase().includes(searchText) ||
      result.studentId.toLowerCase().includes(searchText) ||
      result.student.toLowerCase().includes(searchText) ||
      result.subject.toLowerCase().includes(searchText);

    const matchesDepartment =
      departmentFilter === "" ||
      result.department === departmentFilter;

    const matchesExam =
      examFilter === "" ||
      result.exam.toLowerCase() === examFilter.toLowerCase();

    const matchesStatus =
      statusFilter === "" ||
      result.status.toLowerCase() === statusFilter.toLowerCase();

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesExam &&
      matchesStatus
    );
  });

  // Summary
  const totalResults = filteredResults.length;

  const passedResults = filteredResults.filter(
    (item) => item.status === "Pass"
  ).length;

  const failedResults = filteredResults.filter(
    (item) => item.status === "Fail"
  ).length;

  const averageMarks =
    totalResults > 0
      ? Math.round(
          filteredResults.reduce(
            (total, item) => total + item.obtained,
            0
          ) / totalResults
        )
      : 0;

  // Pagination
  const totalPages = Math.ceil(
    filteredResults.length / resultsPerPage
  );

  const startIndex =
    (currentPage - 1) * resultsPerPage;

  const currentResults = filteredResults.slice(
    startIndex,
    startIndex + resultsPerPage
  );

  // Add Result
  const handleAddResult = (e) => {
    e.preventDefault();

    const form = e.target;

    const maxMarks = Number(form.maxMarks.value);
    const obtainedMarks = Number(form.obtainedMarks.value);

    const percentage = Number(
      ((obtainedMarks / maxMarks) * 100).toFixed(2)
    );

    const newResult = {
      id: `RES${String(resultData.length + 1).padStart(3, "0")}`,
      studentId: form.studentId.value,
      student: form.student.value,
      department: form.department.value,
      semester: form.semester.value,
      subject: form.subject.value,
      exam: form.exam.value,
      maxMarks,
      obtained: obtainedMarks,
      grade: calculateGrade(percentage),
      percentage,
      status: calculateStatus(
        obtainedMarks,
        maxMarks
      ),
      resultDate: form.resultDate.value,
      remarks: form.remarks.value || "No remarks",
    };

    setResultData((prev) => [...prev, newResult]);

    setCurrentPage(1);
    setShowModal(false);

    alert("Marks entered successfully!");
  };

  // Delete Result
  const handleDelete = (result) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete result ${result.id}?`
    );

    if (confirmDelete) {
      setResultData((prev) =>
        prev.filter((item) => item.id !== result.id)
      );

      setSelectedResult(null);

      showToast("Result deleted successfully!", "success");
    }
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("");
    setExamFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  // Update Result
  const handleUpdateResult = (e) => {
    e.preventDefault();

    const form = e.target;

    const maxMarks = Number(form.maxMarks.value);
    const obtainedMarks = Number(form.obtainedMarks.value);

    const percentage = Number(
      ((obtainedMarks / maxMarks) * 100).toFixed(2)
    );

    const updatedResult = {
      ...editResult,
      student: form.student.value,
      department: form.department.value,
      semester: form.semester.value,
      subject: form.subject.value,
      exam: form.exam.value,
      maxMarks,
      obtained: obtainedMarks,
      grade: calculateGrade(percentage),
      percentage,
      status: calculateStatus(
        obtainedMarks,
        maxMarks
      ),
      resultDate: form.resultDate.value,
      remarks: form.remarks.value,
    };

    setResultData((prev) =>
      prev.map((item) =>
        item.id === editResult.id
          ? updatedResult
          : item
      )
    );

    setEditResult(null);

    alert("Result updated successfully!");
  };

  return (
    <div className="results-page">

      {/* Page Header */}
      <div className="page-header">

        <div>
          <h1>Results & Marks Management</h1>

          <p>
            Manage student marks, grades and examination results
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Enter Marks
        </button>

      </div>

      {/* Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search result ID, student or subject..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="filter-select"
          value={departmentFilter}
          onChange={(e) => {
            setDepartmentFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Departments
          </option>

          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
        </select>

        <select
          className="filter-select"
          value={examFilter}
          onChange={(e) => {
            setExamFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Examinations
          </option>

          <option value="Internal Assessment">
            Internal Assessment
          </option>

          <option value="Mid Term">
            Mid Term Examination
          </option>

          <option value="End Semester">
            End Semester Examination
          </option>
        </select>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Results
          </option>

          <option value="Pass">Pass</option>
          <option value="Fail">Fail</option>
        </select>

        {(search ||
          departmentFilter ||
          examFilter ||
          statusFilter) && (
          <button
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}

      </div>

      {/* Summary Cards */}
      <div className="attendance-summary">

        <div className="attendance-summary-card">
          <span>Total Results</span>
          <strong>{totalResults}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Passed</span>
          <strong>{passedResults}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Failed</span>
          <strong>{failedResults}</strong>
        </div>

        <div className="attendance-summary-card">
          <span>Average Marks</span>
          <strong>{averageMarks}</strong>
        </div>

      </div>

      {/* Results Table */}
      <div className="student-table-card">

        <div className="table-header">

          <div>
            <h2>Student Results</h2>

            <p>
              {filteredResults.length} result records found
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={() =>
              alert("Result report generated successfully!")
            }
          >
            Generate Report
          </button>

        </div>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Result ID</th>
                <th>Student</th>
                <th>Subject</th>
                <th>Exam</th>
                <th>Max Marks</th>
                <th>Obtained</th>
                <th>Percentage</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {currentResults.length > 0 ? (
                currentResults.map((result) => (

                  <tr key={result.id}>

                    <td>
                      <strong>{result.id}</strong>
                    </td>

                    <td>

                      <div className="student-name">

                        <div className="student-avatar">
                          {result.student.charAt(0)}
                        </div>

                        <div>
                          <strong>
                            {result.student}
                          </strong>

                          <small>
                            {result.studentId}
                          </small>
                        </div>

                      </div>

                    </td>

                    <td>
                      <strong>
                        {result.subject}
                      </strong>
                    </td>

                    <td>{result.exam}</td>

                    <td>{result.maxMarks}</td>

                    <td>
                      <strong>
                        {result.obtained}
                      </strong>
                    </td>

                    <td>
                      {result.percentage}%
                    </td>

                    <td>
                      <strong>
                        {result.grade}
                      </strong>
                    </td>

                    <td>

                      <span
                        className={`status ${
                          result.status === "Pass"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {result.status}
                      </span>

                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            setSelectedResult(result)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            setEditResult(result)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(result)
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>

                  <td
                    colSpan="10"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No result records found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredResults.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">

              Showing{" "}
              <strong>{startIndex + 1}</strong>
              {" - "}
              <strong>
                {Math.min(
                  startIndex + resultsPerPage,
                  filteredResults.length
                )}
              </strong>
              {" of "}
              <strong>
                {filteredResults.length}
              </strong>
              {" results"}

            </div>

            <div className="pagination-controls">

              <button
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(
                    currentPage - 1
                  )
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
                  setCurrentPage(
                    currentPage + 1
                  )
                }
              >
                Next →
              </button>

            </div>

          </div>
        )}

      </div>

      {/* Add Result Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Enter Student Marks</h2>

                <p>
                  Enter examination marks and result details
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setShowModal(false)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleAddResult}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Student ID *</label>

                  <input
                    name="studentId"
                    placeholder="e.g. SU2026005"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Student Name *</label>

                  <input
                    name="student"
                    placeholder="Enter student name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Department *</label>

                  <select
                    name="department"
                    required
                  >
                    <option value="">
                      Select Department
                    </option>

                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Semester *</label>

                  <select
                    name="semester"
                    required
                  >
                    <option value="">
                      Select Semester
                    </option>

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
                  <label>Examination *</label>

                  <select
                    name="exam"
                    required
                  >
                    <option value="">
                      Select Examination
                    </option>

                    <option value="Internal Assessment">
                      Internal Assessment
                    </option>

                    <option value="Mid Term">
                      Mid Term
                    </option>

                    <option value="End Semester">
                      End Semester
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Subject *</label>

                  <select
                    name="subject"
                    required
                  >
                    <option value="">
                      Select Subject
                    </option>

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

                    <option>
                      Web Development
                    </option>

                  </select>
                </div>

                <div className="form-field">
                  <label>Maximum Marks *</label>

                  <input
                    name="maxMarks"
                    type="number"
                    placeholder="e.g. 100"
                    min="1"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Obtained Marks *</label>

                  <input
                    name="obtainedMarks"
                    type="number"
                    placeholder="e.g. 85"
                    min="0"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Result Date</label>

                  <input
                    name="resultDate"
                    type="date"
                  />
                </div>

                <div className="form-field full-width">
                  <label>Remarks</label>

                  <textarea
                    name="remarks"
                    rows="3"
                    placeholder="Enter remarks if required"
                  ></textarea>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Save Marks
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Result Modal */}
      {selectedResult && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">

              <div>
                <h2>Result Details</h2>

                <p>
                  Complete student result information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedResult(null)
                }
              >
                ×
              </button>

            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                {selectedResult.student
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedResult.student}
                </h3>

                <p>
                  Student ID{" "}
                  <strong>
                    {selectedResult.studentId}
                  </strong>
                </p>

                <span
                  className={`status ${
                    selectedResult.status === "Pass"
                      ? "active"
                      : "inactive"
                  }`}
                >
                  {selectedResult.status}
                </span>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Academic Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Department</span>
                  <strong>
                    {selectedResult.department}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Semester</span>
                  <strong>
                    {selectedResult.semester}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Subject</span>
                  <strong>
                    {selectedResult.subject}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Examination</span>
                  <strong>
                    {selectedResult.exam}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Marks & Grade</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Maximum Marks</span>
                  <strong>
                    {selectedResult.maxMarks}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Obtained Marks</span>
                  <strong>
                    {selectedResult.obtained}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Percentage</span>
                  <strong>
                    {selectedResult.percentage}%
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Grade</span>
                  <strong>
                    {selectedResult.grade}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Additional Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Result Date</span>
                  <strong>
                    {formatDate(
                      selectedResult.resultDate
                    )}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Remarks</span>
                  <strong>
                    {selectedResult.remarks ||
                      "No remarks"}
                  </strong>
                </div>

              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedResult(null)
                }
              >
                Close
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setEditResult(selectedResult);
                  setSelectedResult(null);
                }}
              >
                Edit Result
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Result Modal */}
      {editResult && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit Result</h2>

                <p>
                  Update student result information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditResult(null)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleUpdateResult}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Result ID</label>

                  <input
                    value={editResult.id}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Student ID</label>

                  <input
                    value={editResult.studentId}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Student Name *</label>

                  <input
                    name="student"
                    defaultValue={
                      editResult.student
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Department *</label>

                  <select
                    name="department"
                    defaultValue={
                      editResult.department
                    }
                    required
                  >
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Semester *</label>

                  <select
                    name="semester"
                    defaultValue={
                      editResult.semester
                    }
                    required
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
                  <label>Examination *</label>

                  <select
                    name="exam"
                    defaultValue={
                      editResult.exam
                    }
                    required
                  >
                    <option value="Internal Assessment">
                      Internal Assessment
                    </option>

                    <option value="Mid Term">
                      Mid Term
                    </option>

                    <option value="End Semester">
                      End Semester
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Subject *</label>

                  <select
                    name="subject"
                    defaultValue={
                      editResult.subject
                    }
                    required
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

                    <option>
                      Web Development
                    </option>

                  </select>
                </div>

                <div className="form-field">
                  <label>Maximum Marks *</label>

                  <input
                    name="maxMarks"
                    type="number"
                    defaultValue={
                      editResult.maxMarks
                    }
                    min="1"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Obtained Marks *</label>

                  <input
                    name="obtainedMarks"
                    type="number"
                    defaultValue={
                      editResult.obtained
                    }
                    min="0"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Result Date</label>

                  <input
                    name="resultDate"
                    type="date"
                    defaultValue={
                      editResult.resultDate
                    }
                  />
                </div>

                <div className="form-field full-width">
                  <label>Remarks</label>

                  <textarea
                    name="remarks"
                    rows="3"
                    defaultValue={
                      editResult.remarks
                    }
                  ></textarea>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditResult(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Result
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Results;