import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Departments() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [editDepartment, setEditDepartment] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const departmentsPerPage = 5;

  const [departmentData, setDepartmentData] = useState([
    {
      code: "CSE",
      name: "Computer Science & Engineering",
      hod: "Dr. Rahul Sharma",
      hodEmail: "rahul.sharma@university.edu",
      contact: "9876543201",
      establishedYear: "2010",
      description:
        "Department of Computer Science and Engineering.",
      faculty: 18,
      students: 320,
      status: "Active",
    },
    {
      code: "ECE",
      name: "Electronics & Communication",
      hod: "Dr. Amit Kumar",
      hodEmail: "amit.kumar@university.edu",
      contact: "9876543202",
      establishedYear: "2011",
      description:
        "Department of Electronics and Communication Engineering.",
      faculty: 15,
      students: 280,
      status: "Active",
    },
    {
      code: "IT",
      name: "Information Technology",
      hod: "Dr. Neha Verma",
      hodEmail: "neha.verma@university.edu",
      contact: "9876543203",
      establishedYear: "2012",
      description:
        "Department of Information Technology.",
      faculty: 14,
      students: 250,
      status: "Active",
    },
    {
      code: "ME",
      name: "Mechanical Engineering",
      hod: "Dr. Suresh Singh",
      hodEmail: "suresh.singh@university.edu",
      contact: "9876543204",
      establishedYear: "2009",
      description:
        "Department of Mechanical Engineering.",
      faculty: 12,
      students: 210,
      status: "Active",
    },
  ]);

  // Search + Filter
  const filteredDepartments = departmentData.filter(
    (department) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        department.code
          .toLowerCase()
          .includes(searchText) ||
        department.name
          .toLowerCase()
          .includes(searchText) ||
        department.hod
          .toLowerCase()
          .includes(searchText);

      const matchesFilter =
        departmentFilter === "" ||
        department.code === departmentFilter;

      return matchesSearch && matchesFilter;
    }
  );

  // Pagination
  const totalPages = Math.ceil(
    filteredDepartments.length /
      departmentsPerPage
  );

  const startIndex =
    (currentPage - 1) * departmentsPerPage;

  const currentDepartments =
    filteredDepartments.slice(
      startIndex,
      startIndex + departmentsPerPage
    );

  // Add Department
  const handleAddDepartment = (e) => {
    e.preventDefault();

    const form = e.target;

    const newDepartment = {
      code: form.departmentCode.value
        .toUpperCase(),
      name: form.departmentName.value,
      hod: form.hodName.value,
      hodEmail: form.hodEmail.value,
      contact: form.contactNumber.value,
      establishedYear:
        form.establishedYear.value,
      description: form.description.value,
      faculty: 0,
      students: 0,
      status: "Active",
    };

    setDepartmentData((prev) => [
      ...prev,
      newDepartment,
    ]);

    setCurrentPage(1);
    setShowModal(false);

    showToast("Department deleted successfully!", "success");
  };

  // Delete Department
  const handleDelete = (department) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${department.name}?`
    );

    if (confirmDelete) {
      setDepartmentData((prev) =>
        prev.filter(
          (item) =>
            item.code !== department.code
        )
      );

      alert(
        "Department deleted successfully!"
      );
    }
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("");
    setCurrentPage(1);
  };

  return (
    <div className="departments-page">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Department Management</h1>
          <p>
            Manage university departments and
            academic information
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add Department
        </button>
      </div>

      {/* Search & Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search by code, department name or HOD..."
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
            setDepartmentFilter(
              e.target.value
            );
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Departments
          </option>

          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="ME">ME</option>
        </select>

        {(search || departmentFilter) && (
          <button
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}

      </div>

      {/* Department Table */}
      <div className="student-table-card">

        <div className="table-header">
          <div>
            <h2>Department List</h2>

            <p>
              {filteredDepartments.length}{" "}
              departments found
            </p>
          </div>
        </div>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Code</th>
                <th>Department Name</th>
                <th>Head of Department</th>
                <th>Faculty</th>
                <th>Students</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {currentDepartments.length > 0 ? (
                currentDepartments.map(
                  (department) => (

                    <tr
                      key={department.code}
                    >

                      <td>
                        <strong>
                          {department.code}
                        </strong>
                      </td>

                      <td>
                        <strong>
                          {department.name}
                        </strong>
                      </td>

                      <td>
                        {department.hod}
                      </td>

                      <td>
                        {department.faculty}
                      </td>

                      <td>
                        {department.students}
                      </td>

                      <td>
                        <span
                          className={`status ${department.status.toLowerCase()}`}
                        >
                          {department.status}
                        </span>
                      </td>

                      <td>

                        <div className="action-buttons">

                          <button
                            onClick={() =>
                              setSelectedDepartment(
                                department
                              )
                            }
                          >
                            View
                          </button>

                          <button
                            onClick={() =>
                              setEditDepartment(
                                department
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                department
                              )
                            }
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )
              ) : (

                <tr>

                  <td
                    colSpan="7"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No departments found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredDepartments.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">

              Showing{" "}
              <strong>
                {startIndex + 1}
              </strong>

              {" - "}

              <strong>
                {Math.min(
                  startIndex +
                    departmentsPerPage,
                  filteredDepartments.length
                )}
              </strong>

              {" of "}

              <strong>
                {filteredDepartments.length}
              </strong>

              {" departments"}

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
                {
                  length: totalPages,
                },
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

      {/* Add Department Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>
                  Add New Department
                </h2>

                <p>
                  Enter department information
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

            <form
              onSubmit={
                handleAddDepartment
              }
            >

              <div className="form-grid">

                <div className="form-field">
                  <label>
                    Department Code *
                  </label>

                  <input
                    name="departmentCode"
                    type="text"
                    placeholder="e.g. CSE"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>
                    Department Name *
                  </label>

                  <input
                    name="departmentName"
                    type="text"
                    placeholder="Enter department name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>
                    HOD Name *
                  </label>

                  <input
                    name="hodName"
                    type="text"
                    placeholder="Enter HOD name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>
                    HOD Email
                  </label>

                  <input
                    name="hodEmail"
                    type="email"
                    placeholder="hod@university.edu"
                  />
                </div>

                <div className="form-field">
                  <label>
                    Contact Number
                  </label>

                  <input
                    name="contactNumber"
                    type="tel"
                    placeholder="Enter contact number"
                  />
                </div>

                <div className="form-field">
                  <label>
                    Established Year
                  </label>

                  <input
                    name="establishedYear"
                    type="number"
                    placeholder="e.g. 2010"
                  />
                </div>

                <div className="form-field full-width">
                  <label>
                    Description
                  </label>

                  <textarea
                    name="description"
                    rows="3"
                    placeholder="Enter department description"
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
                  Add Department
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Department Modal */}
      {selectedDepartment && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">

              <div>
                <h2>
                  Department Details
                </h2>

                <p>
                  View complete department
                  information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedDepartment(null)
                }
              >
                ×
              </button>

            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                {selectedDepartment.code}
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedDepartment.name}
                </h3>

                <p>
                  Department Code{" "}
                  <strong>
                    {selectedDepartment.code}
                  </strong>
                </p>

                <span
                  className={`status ${selectedDepartment.status.toLowerCase()}`}
                >
                  {selectedDepartment.status}
                </span>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>
                  Academic Information
                </h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>
                    Department Code
                  </span>

                  <strong>
                    {selectedDepartment.code}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>
                    Department Name
                  </span>

                  <strong>
                    {selectedDepartment.name}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>
                    Head of Department
                  </span>

                  <strong>
                    {selectedDepartment.hod}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>
                    Established Year
                  </span>

                  <strong>
                    {selectedDepartment.establishedYear ||
                      "Not Available"}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>
                  Department Statistics
                </h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>
                    Total Faculty
                  </span>

                  <strong>
                    {selectedDepartment.faculty}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>
                    Total Students
                  </span>

                  <strong>
                    {selectedDepartment.students}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>
                  Contact Information
                </h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>
                    HOD Email
                  </span>

                  <strong>
                    {selectedDepartment.hodEmail ||
                      "Not Available"}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>
                    Contact Number
                  </span>

                  <strong>
                    {selectedDepartment.contact ||
                      "Not Available"}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>
                    Description
                  </span>

                  <strong>
                    {selectedDepartment.description ||
                      "Not Available"}
                  </strong>
                </div>

              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedDepartment(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Department Modal */}
      {editDepartment && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>
                  Edit Department
                </h2>

                <p>
                  Update department information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditDepartment(null)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const form = e.target;

                const updatedDepartment = {
                  ...editDepartment,
                  name:
                    form.departmentName.value,
                  hod:
                    form.hodName.value,
                  hodEmail:
                    form.hodEmail.value,
                  contact:
                    form.contactNumber.value,
                  establishedYear:
                    form.establishedYear.value,
                  description:
                    form.description.value,
                };

                setDepartmentData((prev) =>
                  prev.map((item) =>
                    item.code ===
                    editDepartment.code
                      ? updatedDepartment
                      : item
                  )
                );

                setEditDepartment(null);

                alert(
                  "Department updated successfully!"
                );
              }}
            >

              <div className="form-grid">

                <div className="form-field">
                  <label>
                    Department Code
                  </label>

                  <input
                    value={
                      editDepartment.code
                    }
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>
                    Department Name *
                  </label>

                  <input
                    name="departmentName"
                    defaultValue={
                      editDepartment.name
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>
                    HOD Name *
                  </label>

                  <input
                    name="hodName"
                    defaultValue={
                      editDepartment.hod
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label>
                    HOD Email
                  </label>

                  <input
                    name="hodEmail"
                    type="email"
                    defaultValue={
                      editDepartment.hodEmail
                    }
                  />
                </div>

                <div className="form-field">
                  <label>
                    Contact Number
                  </label>

                  <input
                    name="contactNumber"
                    defaultValue={
                      editDepartment.contact
                    }
                  />
                </div>

                <div className="form-field">
                  <label>
                    Established Year
                  </label>

                  <input
                    name="establishedYear"
                    type="number"
                    defaultValue={
                      editDepartment.establishedYear
                    }
                  />
                </div>

                <div className="form-field full-width">
                  <label>
                    Description
                  </label>

                  <textarea
                    name="description"
                    rows="3"
                    defaultValue={
                      editDepartment.description
                    }
                  ></textarea>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditDepartment(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Department
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Departments;