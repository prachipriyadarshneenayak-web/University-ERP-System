import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Subjects() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [editSubject, setEditSubject] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const subjectsPerPage = 5;

  const [subjectData, setSubjectData] = useState([
    {
      code: "CSE301",
      name: "Data Structures & Algorithms",
      department: "CSE",
      semester: "5",
      credits: 4,
      faculty: "Dr. Rahul Sharma",
      courseType: "Core",
      weeklyHours: 4,
      description: "Study of data structures and algorithm design techniques.",
      status: "Active",
    },
    {
      code: "CSE302",
      name: "Database Management System",
      department: "CSE",
      semester: "5",
      credits: 4,
      faculty: "Dr. Neha Verma",
      courseType: "Core",
      weeklyHours: 4,
      description: "Database concepts, SQL and database management techniques.",
      status: "Active",
    },
    {
      code: "CSE303",
      name: "Operating Systems",
      department: "CSE",
      semester: "5",
      credits: 3,
      faculty: "Prof. Amit Kumar",
      courseType: "Core",
      weeklyHours: 3,
      description: "Operating system concepts, processes, memory and file systems.",
      status: "Active",
    },
    {
      code: "ECE301",
      name: "Digital Electronics",
      department: "ECE",
      semester: "5",
      credits: 4,
      faculty: "Dr. Priya Singh",
      courseType: "Core",
      weeklyHours: 4,
      description: "Digital logic, circuits and electronic system fundamentals.",
      status: "Active",
    },
  ]);

  // Search + Filters
  const filteredSubjects = subjectData.filter((subject) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      subject.code.toLowerCase().includes(searchText) ||
      subject.name.toLowerCase().includes(searchText) ||
      subject.faculty.toLowerCase().includes(searchText);

    const matchesDepartment =
      departmentFilter === "" ||
      subject.department === departmentFilter;

    const matchesSemester =
      semesterFilter === "" ||
      subject.semester === semesterFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesSemester
    );
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredSubjects.length / subjectsPerPage
  );

  const startIndex =
    (currentPage - 1) * subjectsPerPage;

  const currentSubjects = filteredSubjects.slice(
    startIndex,
    startIndex + subjectsPerPage
  );

  // Add Subject
  const handleAddSubject = (e) => {
    e.preventDefault();

    const form = e.target;

    const newSubject = {
      code: form.subjectCode.value,
      name: form.subjectName.value,
      department: form.department.value,
      semester: form.semester.value,
      credits: Number(form.credits.value),
      faculty: form.faculty.value || "Not Assigned",
      courseType: form.courseType.value || "Core",
      weeklyHours: form.weeklyHours.value || "Not Available",
      description: form.description.value || "No description available.",
      status: "Active",
    };

    setSubjectData((prev) => [
      ...prev,
      newSubject,
    ]);

    setCurrentPage(1);
    setShowModal(false);

    alert("Subject added successfully!");
  };

  // Delete Subject
  const handleDelete = (subject) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${subject.name}?`
    );

    if (confirmDelete) {
      setSubjectData((prev) =>
        prev.filter(
          (item) => item.code !== subject.code
        )
      );

      showToast("Subject deleted successfully!", "success");
    }
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("");
    setSemesterFilter("");
    setCurrentPage(1);
  };

  return (
    <div className="subjects-page">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Subject Management</h1>
          <p>
            Manage subjects, courses and academic assignments
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add Subject
        </button>
      </div>

      {/* Search & Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search subject by name, code or faculty..."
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
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="ME">ME</option>
        </select>

        <select
          className="filter-select"
          value={semesterFilter}
          onChange={(e) => {
            setSemesterFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Semesters</option>
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
          <option value="3">Semester 3</option>
          <option value="4">Semester 4</option>
          <option value="5">Semester 5</option>
          <option value="6">Semester 6</option>
          <option value="7">Semester 7</option>
          <option value="8">Semester 8</option>
        </select>

        {(search || departmentFilter || semesterFilter) && (
          <button
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}

      </div>

      {/* Subject Table */}
      <div className="student-table-card">

        <div className="table-header">
          <div>
            <h2>Subject List</h2>
            <p>
              {filteredSubjects.length} subjects found
            </p>
          </div>
        </div>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Subject Code</th>
                <th>Subject Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Credits</th>
                <th>Faculty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {currentSubjects.length > 0 ? (
                currentSubjects.map((subject) => (

                  <tr key={subject.code}>

                    <td>
                      <strong>{subject.code}</strong>
                    </td>

                    <td>
                      <strong>{subject.name}</strong>
                    </td>

                    <td>{subject.department}</td>

                    <td>{subject.semester}</td>

                    <td>{subject.credits}</td>

                    <td>{subject.faculty}</td>

                    <td>
                      <span
                        className={`status ${subject.status.toLowerCase()}`}
                      >
                        {subject.status}
                      </span>
                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            setSelectedSubject(subject)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            setEditSubject(subject)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(subject)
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
                    colSpan="8"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No subjects found
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredSubjects.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">
              Showing{" "}
              <strong>{startIndex + 1}</strong>
              {" - "}
              <strong>
                {Math.min(
                  startIndex + subjectsPerPage,
                  filteredSubjects.length
                )}
              </strong>
              {" of "}
              <strong>
                {filteredSubjects.length}
              </strong>
              {" subjects"}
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

      {/* Add Subject Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">
              <div>
                <h2>Add New Subject</h2>
                <p>Enter subject information</p>
              </div>

              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddSubject}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Subject Code *</label>

                  <input
                    name="subjectCode"
                    type="text"
                    placeholder="e.g. CSE301"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Subject Name *</label>

                  <input
                    name="subjectName"
                    type="text"
                    placeholder="Enter subject name"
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
                  <label>Semester *</label>

                  <select
                    name="semester"
                    required
                  >
                    <option value="">
                      Select Semester
                    </option>

                    <option value="1">1st Semester</option>
                    <option value="2">2nd Semester</option>
                    <option value="3">3rd Semester</option>
                    <option value="4">4th Semester</option>
                    <option value="5">5th Semester</option>
                    <option value="6">6th Semester</option>
                    <option value="7">7th Semester</option>
                    <option value="8">8th Semester</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Credits *</label>

                  <select
                    name="credits"
                    required
                  >
                    <option value="">
                      Select Credits
                    </option>

                    <option value="1">1 Credit</option>
                    <option value="2">2 Credits</option>
                    <option value="3">3 Credits</option>
                    <option value="4">4 Credits</option>
                    <option value="5">5 Credits</option>
                    <option value="6">6 Credits</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Assigned Faculty</label>

                  <select name="faculty">
                    <option value="">
                      Select Faculty
                    </option>

                    <option value="Dr. Rahul Sharma">
                      Dr. Rahul Sharma
                    </option>

                    <option value="Dr. Neha Verma">
                      Dr. Neha Verma
                    </option>

                    <option value="Prof. Amit Kumar">
                      Prof. Amit Kumar
                    </option>

                    <option value="Dr. Priya Singh">
                      Dr. Priya Singh
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Course Type</label>

                  <select name="courseType">
                    <option value="">
                      Select Type
                    </option>

                    <option value="Core">
                      Core
                    </option>

                    <option value="Elective">
                      Elective
                    </option>

                    <option value="Practical / Lab">
                      Practical / Lab
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Weekly Hours</label>

                  <input
                    name="weeklyHours"
                    type="number"
                    placeholder="e.g. 4"
                    min="1"
                    max="20"
                  />
                </div>

                <div className="form-field full-width">
                  <label>Description</label>

                  <textarea
                    name="description"
                    rows="3"
                    placeholder="Enter subject description"
                  ></textarea>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Add Subject
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Subject Modal */}
      {selectedSubject && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">
              <div>
                <h2>Subject Details</h2>
                <p>Complete subject information</p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedSubject(null)
                }
              >
                ×
              </button>
            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                {selectedSubject.code
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedSubject.name}
                </h3>

                <p>
                  Subject Code{" "}
                  <strong>
                    {selectedSubject.code}
                  </strong>
                </p>

                <span
                  className={`status ${
                    selectedSubject.status.toLowerCase()
                  }`}
                >
                  {selectedSubject.status}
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
                    {selectedSubject.department}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Semester</span>
                  <strong>
                    {selectedSubject.semester}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Credits</span>
                  <strong>
                    {selectedSubject.credits}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Course Type</span>
                  <strong>
                    {selectedSubject.courseType}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Weekly Hours</span>
                  <strong>
                    {selectedSubject.weeklyHours}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Assigned Faculty</span>
                  <strong>
                    {selectedSubject.faculty}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Subject Description</h3>
              </div>

              <div className="detail-item">
                <strong>
                  {selectedSubject.description}
                </strong>
              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedSubject(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Subject Modal */}
      {editSubject && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit Subject</h2>
                <p>Update subject information</p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditSubject(null)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const form = e.target;

                const updatedSubject = {
                  ...editSubject,
                  name: form.subjectName.value,
                  department: form.department.value,
                  semester: form.semester.value,
                  credits: Number(form.credits.value),
                  faculty:
                    form.faculty.value ||
                    "Not Assigned",
                  courseType:
                    form.courseType.value ||
                    "Core",
                  weeklyHours:
                    form.weeklyHours.value ||
                    "Not Available",
                  description:
                    form.description.value ||
                    "No description available.",
                };

                setSubjectData((prev) =>
                  prev.map((item) =>
                    item.code === editSubject.code
                      ? updatedSubject
                      : item
                  )
                );

                setEditSubject(null);

                alert(
                  "Subject updated successfully!"
                );
              }}
            >

              <div className="form-grid">

                <div className="form-field">
                  <label>Subject Code</label>

                  <input
                    value={editSubject.code}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Subject Name *</label>

                  <input
                    name="subjectName"
                    defaultValue={editSubject.name}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Department *</label>

                  <select
                    name="department"
                    defaultValue={editSubject.department}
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
                    defaultValue={editSubject.semester}
                    required
                  >
                    <option value="1">1st Semester</option>
                    <option value="2">2nd Semester</option>
                    <option value="3">3rd Semester</option>
                    <option value="4">4th Semester</option>
                    <option value="5">5th Semester</option>
                    <option value="6">6th Semester</option>
                    <option value="7">7th Semester</option>
                    <option value="8">8th Semester</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Credits *</label>

                  <select
                    name="credits"
                    defaultValue={editSubject.credits}
                    required
                  >
                    <option value="1">1 Credit</option>
                    <option value="2">2 Credits</option>
                    <option value="3">3 Credits</option>
                    <option value="4">4 Credits</option>
                    <option value="5">5 Credits</option>
                    <option value="6">6 Credits</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Assigned Faculty</label>

                  <select
                    name="faculty"
                    defaultValue={editSubject.faculty}
                  >
                    <option value="Dr. Rahul Sharma">
                      Dr. Rahul Sharma
                    </option>

                    <option value="Dr. Neha Verma">
                      Dr. Neha Verma
                    </option>

                    <option value="Prof. Amit Kumar">
                      Prof. Amit Kumar
                    </option>

                    <option value="Dr. Priya Singh">
                      Dr. Priya Singh
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Course Type</label>

                  <select
                    name="courseType"
                    defaultValue={editSubject.courseType}
                  >
                    <option value="Core">Core</option>
                    <option value="Elective">
                      Elective
                    </option>
                    <option value="Practical / Lab">
                      Practical / Lab
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Weekly Hours</label>

                  <input
                    name="weeklyHours"
                    type="number"
                    min="1"
                    max="20"
                    defaultValue={editSubject.weeklyHours}
                  />
                </div>

                <div className="form-field full-width">
                  <label>Description</label>

                  <textarea
                    name="description"
                    rows="3"
                    defaultValue={editSubject.description}
                  ></textarea>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditSubject(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Subject
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Subjects;