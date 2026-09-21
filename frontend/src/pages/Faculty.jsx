import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Faculty() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [editFaculty, setEditFaculty] = useState(null);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const facultyPerPage = 5;

  const [facultyData, setFacultyData] = useState([
    {
      id: "FAC001",
      name: "Dr. Rahul Sharma",
      email: "rahul.sharma@university.edu",
      phone: "9876543210",
      department: "CSE",
      designation: "Professor",
      qualification: "Ph.D.",
      joiningDate: "2020-07-15",
      address: "Agra, Uttar Pradesh",
      status: "Active",
    },
    {
      id: "FAC002",
      name: "Dr. Neha Verma",
      email: "neha.verma@university.edu",
      phone: "9876543211",
      department: "CSE",
      designation: "Assistant Professor",
      qualification: "Ph.D.",
      joiningDate: "2022-08-10",
      address: "Agra, Uttar Pradesh",
      status: "Active",
    },
    {
      id: "FAC003",
      name: "Prof. Amit Kumar",
      email: "amit.kumar@university.edu",
      phone: "9876543212",
      department: "ECE",
      designation: "Associate Professor",
      qualification: "M.Tech",
      joiningDate: "2019-07-20",
      address: "Agra, Uttar Pradesh",
      status: "Active",
    },
    {
      id: "FAC004",
      name: "Dr. Priya Singh",
      email: "priya.singh@university.edu",
      phone: "9876543213",
      department: "IT",
      designation: "Assistant Professor",
      qualification: "Ph.D.",
      joiningDate: "2023-01-12",
      address: "Agra, Uttar Pradesh",
      status: "Inactive",
    },
  ]);

  // Search + Filters
  const filteredFaculty = facultyData.filter((faculty) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      faculty.name.toLowerCase().includes(searchText) ||
      faculty.email.toLowerCase().includes(searchText) ||
      faculty.id.toLowerCase().includes(searchText);

    const matchesDepartment =
      department === "" ||
      faculty.department === department;

    const matchesDesignation =
      designation === "" ||
      faculty.designation === designation;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesDesignation
    );
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredFaculty.length / facultyPerPage
  );

  const startIndex =
    (currentPage - 1) * facultyPerPage;

  const currentFaculty = filteredFaculty.slice(
    startIndex,
    startIndex + facultyPerPage
  );

  // Add Faculty
  const handleAddFaculty = (e) => {
    e.preventDefault();

    const form = e.target;

    const newFaculty = {
      id: form.facultyId.value,
      name: form.fullName.value,
      email: form.email.value,
      phone: form.phone.value,
      department: form.department.value,
      designation: form.designation.value,
      qualification: form.qualification.value,
      joiningDate: form.joiningDate.value,
      address: form.address.value,
      status: "Active",
    };

    setFacultyData((prev) => [
      ...prev,
      newFaculty,
    ]);

    setCurrentPage(1);
    setShowModal(false);

    alert("Faculty added successfully!");
  };

  // Delete Faculty
  const handleDelete = (faculty) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${faculty.name}?`
    );

    if (confirmDelete) {
      setFacultyData((prev) =>
        prev.filter(
          (item) => item.id !== faculty.id
        )
      );

      showToast("Faculty deleted successfully!", "success");
    }
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setDepartment("");
    setDesignation("");
    setCurrentPage(1);
  };

  return (
    <div className="faculty-page">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Faculty Management</h1>
          <p>
            Manage university faculty members and
            their information
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add Faculty
        </button>
      </div>

      {/* Search & Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search faculty by name, email or ID..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="filter-select"
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Departments</option>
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

        <select
          className="filter-select"
          value={designation}
          onChange={(e) => {
            setDesignation(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Designations</option>
          <option value="Professor">
            Professor
          </option>
          <option value="Associate Professor">
            Associate Professor
          </option>
          <option value="Assistant Professor">
            Assistant Professor
          </option>
        </select>

        {(search || department || designation) && (
          <button
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}

      </div>

      {/* Faculty Table */}
      <div className="student-table-card">

        <div className="table-header">
          <div>
            <h2>Faculty List</h2>
            <p>
              {filteredFaculty.length} faculty members
              found
            </p>
          </div>
        </div>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Faculty ID</th>
                <th>Faculty Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {currentFaculty.length > 0 ? (
                currentFaculty.map((faculty) => (

                  <tr key={faculty.id}>

                    <td>{faculty.id}</td>

                    <td>
                      <div className="student-name">

                        <div className="student-avatar">
                          {faculty.name.charAt(0)}
                        </div>

                        <span>
                          {faculty.name}
                        </span>

                      </div>
                    </td>

                    <td>{faculty.email}</td>

                    <td>{faculty.department}</td>

                    <td>{faculty.designation}</td>

                    <td>
                      <span
                        className={`status ${
                          faculty.status.toLowerCase()
                        }`}
                      >
                        {faculty.status}
                      </span>
                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            setSelectedFaculty(faculty)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            setEditFaculty(faculty)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(faculty)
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
                    colSpan="7"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No faculty members found
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredFaculty.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">
              Showing{" "}
              <strong>{startIndex + 1}</strong>
              {" - "}
              <strong>
                {Math.min(
                  startIndex + facultyPerPage,
                  filteredFaculty.length
                )}
              </strong>
              {" of "}
              <strong>
                {filteredFaculty.length}
              </strong>
              {" faculty members"}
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

      {/* Add Faculty Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">
              <div>
                <h2>Add New Faculty</h2>
                <p>
                  Enter faculty information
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

            <form onSubmit={handleAddFaculty}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Faculty ID *</label>
                  <input
                    name="facultyId"
                    type="text"
                    placeholder="e.g. FAC005"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Full Name *</label>
                  <input
                    name="fullName"
                    type="text"
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="faculty@university.edu"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Phone Number</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Enter phone number"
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
                  <label>Designation *</label>

                  <select
                    name="designation"
                    required
                  >
                    <option value="">
                      Select Designation
                    </option>

                    <option value="Professor">
                      Professor
                    </option>

                    <option value="Associate Professor">
                      Associate Professor
                    </option>

                    <option value="Assistant Professor">
                      Assistant Professor
                    </option>

                  </select>

                </div>

                <div className="form-field">
                  <label>Qualification</label>

                  <input
                    name="qualification"
                    type="text"
                    placeholder="e.g. Ph.D., M.Tech"
                  />

                </div>

                <div className="form-field">
                  <label>Joining Date</label>

                  <input
                    name="joiningDate"
                    type="date"
                  />

                </div>

                <div className="form-field full-width">
                  <label>Address</label>

                  <textarea
                    name="address"
                    placeholder="Enter faculty address"
                    rows="3"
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
                  Add Faculty
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Faculty Modal */}
      {selectedFaculty && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">
              <div>
                <h2>Faculty Details</h2>
                <p>
                  View complete faculty information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedFaculty(null)
                }
              >
                ×
              </button>
            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                {selectedFaculty.name
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedFaculty.name}
                </h3>

                <p>
                  Faculty ID{" "}
                  <strong>
                    {selectedFaculty.id}
                  </strong>
                </p>

                <span
                  className={`status ${
                    selectedFaculty.status.toLowerCase()
                  }`}
                >
                  {selectedFaculty.status}
                </span>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Professional Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Department</span>
                  <strong>
                    {selectedFaculty.department}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Designation</span>
                  <strong>
                    {selectedFaculty.designation}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Qualification</span>
                  <strong>
                    {selectedFaculty.qualification ||
                      "Not Available"}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Joining Date</span>
                  <strong>
                    {selectedFaculty.joiningDate ||
                      "Not Available"}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Contact Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Email Address</span>
                  <strong>
                    {selectedFaculty.email}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Phone Number</span>
                  <strong>
                    {selectedFaculty.phone ||
                      "Not Available"}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Address</span>
                  <strong>
                    {selectedFaculty.address ||
                      "Not Available"}
                  </strong>
                </div>

              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedFaculty(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Faculty */}
      {editFaculty && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit Faculty</h2>
                <p>
                  Update faculty information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditFaculty(null)
                }
              >
                ×
              </button>

            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const form = e.target;

                const updatedFaculty = {
                  ...editFaculty,
                  name: form.fullName.value,
                  email: form.email.value,
                  phone: form.phone.value,
                  department: form.department.value,
                  designation: form.designation.value,
                  qualification:
                    form.qualification.value,
                  joiningDate:
                    form.joiningDate.value,
                  address: form.address.value,
                };

                setFacultyData((prev) =>
                  prev.map((item) =>
                    item.id === editFaculty.id
                      ? updatedFaculty
                      : item
                  )
                );

                setEditFaculty(null);

                alert(
                  "Faculty updated successfully!"
                );
              }}
            >

              <div className="form-grid">

                <div className="form-field">
                  <label>Faculty ID</label>

                  <input
                    value={editFaculty.id}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Full Name *</label>

                  <input
                    name="fullName"
                    defaultValue={editFaculty.name}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Email Address *</label>

                  <input
                    name="email"
                    type="email"
                    defaultValue={editFaculty.email}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Phone Number</label>

                  <input
                    name="phone"
                    defaultValue={editFaculty.phone}
                  />
                </div>

                <div className="form-field">
                  <label>Department *</label>

                  <select
                    name="department"
                    defaultValue={editFaculty.department}
                    required
                  >
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Designation *</label>

                  <select
                    name="designation"
                    defaultValue={
                      editFaculty.designation
                    }
                    required
                  >
                    <option value="Professor">
                      Professor
                    </option>

                    <option value="Associate Professor">
                      Associate Professor
                    </option>

                    <option value="Assistant Professor">
                      Assistant Professor
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Qualification</label>

                  <input
                    name="qualification"
                    defaultValue={
                      editFaculty.qualification
                    }
                  />
                </div>

                <div className="form-field">
                  <label>Joining Date</label>

                  <input
                    name="joiningDate"
                    type="date"
                    defaultValue={
                      editFaculty.joiningDate
                    }
                  />
                </div>

                <div className="form-field full-width">
                  <label>Address</label>

                  <textarea
                    name="address"
                    rows="3"
                    defaultValue={
                      editFaculty.address
                    }
                  ></textarea>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditFaculty(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Faculty
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Faculty;