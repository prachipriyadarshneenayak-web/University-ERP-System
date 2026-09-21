import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Exams() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [editExam, setEditExam] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [examTypeFilter, setExamTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const examsPerPage = 5;

  const [examData, setExamData] = useState([
    {
      id: "EXM001",
      type: "semester",
      name: "End Semester Examination",
      subject: "Data Structures & Algorithms",
      department: "CSE",
      semester: "5",
      date: "2026-09-18",
      time: "10:00",
      duration: "3",
      marks: 100,
      passingMarks: 40,
      room: "Exam Hall 1",
      status: "Scheduled",
    },
    {
      id: "EXM002",
      type: "semester",
      name: "End Semester Examination",
      subject: "Database Management System",
      department: "CSE",
      semester: "5",
      date: "2026-09-21",
      time: "10:00",
      duration: "3",
      marks: 100,
      passingMarks: 40,
      room: "Exam Hall 2",
      status: "Scheduled",
    },
    {
      id: "EXM003",
      type: "semester",
      name: "End Semester Examination",
      subject: "Operating Systems",
      department: "CSE",
      semester: "5",
      date: "2026-09-24",
      time: "10:00",
      duration: "3",
      marks: 100,
      passingMarks: 40,
      room: "Exam Hall 1",
      status: "Scheduled",
    },
    {
      id: "EXM004",
      type: "internal",
      name: "Internal Assessment - II",
      subject: "Computer Networks",
      department: "CSE",
      semester: "5",
      date: "2026-08-28",
      time: "14:00",
      duration: "2",
      marks: 50,
      passingMarks: 20,
      room: "CSE-304",
      status: "Completed",
    },
  ]);

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Not Available";

    const formatted = new Date(
      `${date}T00:00:00`
    );

    return formatted.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Format Time
  const formatTime = (time) => {
    if (!time) return "Not Available";

    const [hour, minute] = time.split(":");
    const hourNumber = Number(hour);

    const suffix =
      hourNumber >= 12 ? "PM" : "AM";

    const formattedHour =
      hourNumber % 12 || 12;

    return `${formattedHour}:${minute} ${suffix}`;
  };

  // Search + Filters
  const filteredExams = examData.filter((exam) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      exam.id.toLowerCase().includes(searchText) ||
      exam.name.toLowerCase().includes(searchText) ||
      exam.subject.toLowerCase().includes(searchText);

    const matchesDepartment =
      departmentFilter === "" ||
      exam.department === departmentFilter;

    const matchesExamType =
      examTypeFilter === "" ||
      exam.type === examTypeFilter;

    const matchesStatus =
      statusFilter === "" ||
      exam.status.toLowerCase() ===
        statusFilter.toLowerCase();

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesExamType &&
      matchesStatus
    );
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredExams.length / examsPerPage
  );

  const startIndex =
    (currentPage - 1) * examsPerPage;

  const currentExams = filteredExams.slice(
    startIndex,
    startIndex + examsPerPage
  );

  // Add Exam
  const handleAddExam = (e) => {
    e.preventDefault();

    const form = e.target;

    const newExam = {
      id: form.examId.value,
      type: form.examType.value,
      name: form.examName.value,
      subject: form.subject.value,
      department: form.department.value,
      semester: form.semester.value,
      date: form.examDate.value,
      time: form.startTime.value,
      duration: form.duration.value || "Not Available",
      marks: Number(form.totalMarks.value),
      passingMarks:
        form.passingMarks.value || "Not Available",
      room: form.examRoom.value || "Not Assigned",
      status: "Scheduled",
    };

    setExamData((prev) => [
      ...prev,
      newExam,
    ]);

    setCurrentPage(1);
    setShowModal(false);

    alert("Examination created successfully!");
  };

  // Delete Exam
  const handleDelete = (exam) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${exam.id}?`
    );

    if (confirmDelete) {
      setExamData((prev) =>
        prev.filter(
          (item) => item.id !== exam.id
        )
      );

      setSelectedExam(null);

      showToast("Examination deleted successfully!", "success");
    }
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("");
    setExamTypeFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  return (
    <div className="exams-page">

      {/* Page Header */}
      <div className="page-header">

        <div>
          <h1>Examination Management</h1>

          <p>
            Create and manage university examinations
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Create Exam
        </button>

      </div>

      {/* Search & Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search exam ID, examination or subject..."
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
          value={examTypeFilter}
          onChange={(e) => {
            setExamTypeFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Exam Types
          </option>

          <option value="internal">
            Internal Assessment
          </option>

          <option value="midterm">
            Mid Term Examination
          </option>

          <option value="semester">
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
            All Status
          </option>

          <option value="scheduled">
            Scheduled
          </option>

          <option value="completed">
            Completed
          </option>

          <option value="cancelled">
            Cancelled
          </option>
        </select>

        {(search ||
          departmentFilter ||
          examTypeFilter ||
          statusFilter) && (
          <button
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}

      </div>

      {/* Examination Table */}
      <div className="student-table-card">

        <div className="table-header">

          <div>
            <h2>Examination Schedule</h2>

            <p>
              {filteredExams.length} examinations found
            </p>
          </div>

        </div>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Exam ID</th>
                <th>Examination</th>
                <th>Subject</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Date</th>
                <th>Time</th>
                <th>Marks</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {currentExams.length > 0 ? (
                currentExams.map((exam) => (

                  <tr key={exam.id}>

                    <td>
                      <strong>{exam.id}</strong>
                    </td>

                    <td>
                      {exam.name}
                    </td>

                    <td>
                      <strong>
                        {exam.subject}
                      </strong>
                    </td>

                    <td>
                      {exam.department}
                    </td>

                    <td>
                      {exam.semester}
                    </td>

                    <td>
                      {formatDate(exam.date)}
                    </td>

                    <td>
                      {formatTime(exam.time)}
                    </td>

                    <td>
                      {exam.marks}
                    </td>

                    <td>

                      <span
                        className={`status ${
                          exam.status ===
                          "Scheduled"
                            ? "active"
                            : exam.status ===
                              "Completed"
                            ? "completed"
                            : "inactive"
                        }`}
                      >
                        {exam.status}
                      </span>

                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            setSelectedExam(exam)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            setEditExam(exam)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(exam)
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
                    No examinations found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredExams.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">

              Showing{" "}
              <strong>{startIndex + 1}</strong>
              {" - "}
              <strong>
                {Math.min(
                  startIndex + examsPerPage,
                  filteredExams.length
                )}
              </strong>
              {" of "}
              <strong>
                {filteredExams.length}
              </strong>
              {" examinations"}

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

      {/* Add Exam Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Create New Examination</h2>

                <p>
                  Enter examination details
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

            <form onSubmit={handleAddExam}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Exam ID *</label>

                  <input
                    name="examId"
                    type="text"
                    placeholder="e.g. EXM005"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Exam Type *</label>

                  <select
                    name="examType"
                    required
                  >
                    <option value="">
                      Select Exam Type
                    </option>

                    <option value="internal">
                      Internal Assessment
                    </option>

                    <option value="midterm">
                      Mid Term Examination
                    </option>

                    <option value="semester">
                      End Semester Examination
                    </option>
                  </select>
                </div>

                <div className="form-field full-width">
                  <label>Exam Name *</label>

                  <input
                    name="examName"
                    type="text"
                    placeholder="Enter examination name"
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

                    <option value="1">
                      Semester 1
                    </option>

                    <option value="2">
                      Semester 2
                    </option>

                    <option value="3">
                      Semester 3
                    </option>

                    <option value="4">
                      Semester 4
                    </option>

                    <option value="5">
                      Semester 5
                    </option>

                    <option value="6">
                      Semester 6
                    </option>

                    <option value="7">
                      Semester 7
                    </option>

                    <option value="8">
                      Semester 8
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
                  <label>Exam Date *</label>

                  <input
                    name="examDate"
                    type="date"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Start Time *</label>

                  <input
                    name="startTime"
                    type="time"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Duration</label>

                  <select name="duration">

                    <option value="">
                      Select Duration
                    </option>

                    <option value="1">
                      1 Hour
                    </option>

                    <option value="2">
                      2 Hours
                    </option>

                    <option value="3">
                      3 Hours
                    </option>

                  </select>
                </div>

                <div className="form-field">
                  <label>Total Marks *</label>

                  <input
                    name="totalMarks"
                    type="number"
                    placeholder="e.g. 100"
                    min="1"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Passing Marks</label>

                  <input
                    name="passingMarks"
                    type="number"
                    placeholder="e.g. 40"
                    min="1"
                  />
                </div>

                <div className="form-field">
                  <label>Exam Room</label>

                  <input
                    name="examRoom"
                    type="text"
                    placeholder="e.g. Exam Hall 1"
                  />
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
                  Create Exam
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Exam Modal */}
      {selectedExam && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">

              <div>
                <h2>Examination Details</h2>

                <p>
                  Complete examination information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedExam(null)
                }
              >
                ×
              </button>

            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                E
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedExam.name}
                </h3>

                <p>
                  Exam ID{" "}
                  <strong>
                    {selectedExam.id}
                  </strong>
                </p>

                <span
                  className={`status ${
                    selectedExam.status ===
                    "Scheduled"
                      ? "active"
                      : selectedExam.status ===
                        "Completed"
                      ? "completed"
                      : "inactive"
                  }`}
                >
                  {selectedExam.status}
                </span>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Examination Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Subject</span>

                  <strong>
                    {selectedExam.subject}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Department</span>

                  <strong>
                    {selectedExam.department}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Semester</span>

                  <strong>
                    {selectedExam.semester}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Exam Date</span>

                  <strong>
                    {formatDate(
                      selectedExam.date
                    )}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Start Time</span>

                  <strong>
                    {formatTime(
                      selectedExam.time
                    )}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Duration</span>

                  <strong>
                    {selectedExam.duration}{" "}
                    Hours
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Total Marks</span>

                  <strong>
                    {selectedExam.marks}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Passing Marks</span>

                  <strong>
                    {selectedExam.passingMarks}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Exam Room</span>

                  <strong>
                    {selectedExam.room}
                  </strong>
                </div>

              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedExam(null)
                }
              >
                Close
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setEditExam(selectedExam);
                  setSelectedExam(null);
                }}
              >
                Edit Exam
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Exam Modal */}
      {editExam && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit Examination</h2>

                <p>
                  Update examination information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditExam(null)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const form = e.target;

                const updatedExam = {
                  ...editExam,

                  name:
                    form.examName.value,

                  subject:
                    form.subject.value,

                  department:
                    form.department.value,

                  semester:
                    form.semester.value,

                  date:
                    form.examDate.value,

                  time:
                    form.startTime.value,

                  duration:
                    form.duration.value,

                  marks:
                    Number(
                      form.totalMarks.value
                    ),

                  passingMarks:
                    form.passingMarks.value,

                  room:
                    form.examRoom.value,
                };

                setExamData((prev) =>
                  prev.map((item) =>
                    item.id === editExam.id
                      ? updatedExam
                      : item
                  )
                );

                setEditExam(null);

                alert(
                  "Examination updated successfully!"
                );
              }}
            >

              <div className="form-grid">

                <div className="form-field">
                  <label>Exam ID</label>

                  <input
                    value={editExam.id}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Exam Name *</label>

                  <input
                    name="examName"
                    defaultValue={
                      editExam.name
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Department *</label>

                  <select
                    name="department"
                    defaultValue={
                      editExam.department
                    }
                    required
                  >
                    <option value="CSE">
                      CSE
                    </option>

                    <option value="IT">
                      IT
                    </option>

                    <option value="ECE">
                      ECE
                    </option>

                    <option value="ME">
                      ME
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Semester *</label>

                  <select
                    name="semester"
                    defaultValue={
                      editExam.semester
                    }
                    required
                  >
                    <option value="1">
                      Semester 1
                    </option>

                    <option value="2">
                      Semester 2
                    </option>

                    <option value="3">
                      Semester 3
                    </option>

                    <option value="4">
                      Semester 4
                    </option>

                    <option value="5">
                      Semester 5
                    </option>

                    <option value="6">
                      Semester 6
                    </option>

                    <option value="7">
                      Semester 7
                    </option>

                    <option value="8">
                      Semester 8
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Subject *</label>

                  <select
                    name="subject"
                    defaultValue={
                      editExam.subject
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
                  <label>Exam Date *</label>

                  <input
                    name="examDate"
                    type="date"
                    defaultValue={
                      editExam.date
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Start Time *</label>

                  <input
                    name="startTime"
                    type="time"
                    defaultValue={
                      editExam.time
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Duration</label>

                  <select
                    name="duration"
                    defaultValue={
                      editExam.duration
                    }
                  >
                    <option value="1">
                      1 Hour
                    </option>

                    <option value="2">
                      2 Hours
                    </option>

                    <option value="3">
                      3 Hours
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Total Marks *</label>

                  <input
                    name="totalMarks"
                    type="number"
                    defaultValue={
                      editExam.marks
                    }
                    min="1"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Passing Marks</label>

                  <input
                    name="passingMarks"
                    type="number"
                    defaultValue={
                      editExam.passingMarks
                    }
                    min="1"
                  />
                </div>

                <div className="form-field">
                  <label>Exam Room</label>

                  <input
                    name="examRoom"
                    defaultValue={
                      editExam.room
                    }
                  />
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditExam(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Exam
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Exams;