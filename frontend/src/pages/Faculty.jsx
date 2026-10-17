
import { useEffect, useMemo, useState } from "react";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/ConfirmDialog";
import {
  getFaculty,
  createFaculty,
  updateFaculty,
  deleteFaculty,
} from "../services/facultyService";

function Faculty() {
  const { showToast } = useToast();

  const [facultyData, setFacultyData] = useState([]);
  const [loadingFaculty, setLoadingFaculty] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [editFaculty, setEditFaculty] = useState(null);
  const [facultyToDelete, setFacultyToDelete] = useState(null);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [saving, setSaving] = useState(false);

  const facultyPerPage = 5;

  const formatFaculty = (item) => ({
    id: item.facultyId,
    name: item.name,
    email: item.email,
    phone: item.phone || "",
    department: item.department || "",
    designation: item.designation || "",
    qualification: item.qualification || "",
    joiningDate: item.joiningDate
      ? item.joiningDate.slice(0, 10)
      : "",
    address: item.address || "",
    status: item.isActive ? "Active" : "Inactive",
  });

  // Load faculty records from MongoDB through the backend.
  const loadFaculty = async () => {
    try {
      setLoadingFaculty(true);
      const response = await getFaculty();
      setFacultyData((response.faculty || []).map(formatFaculty));
    } catch (error) {
      console.error("Load Faculty Error:", error);
      showToast(error.message || "Failed to load faculty.", "error");
    } finally {
      setLoadingFaculty(false);
    }
  };

  useEffect(() => {
    loadFaculty();
  }, []);

  // Search and filters.
  const filteredFaculty = facultyData.filter((faculty) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      faculty.name.toLowerCase().includes(searchText) ||
      faculty.email.toLowerCase().includes(searchText) ||
      faculty.id.toLowerCase().includes(searchText);

    const matchesDepartment =
      !department || faculty.department === department;

    const matchesDesignation =
      !designation || faculty.designation === designation;

    return matchesSearch && matchesDepartment && matchesDesignation;
  });

  // Sorting.
  const sortedFaculty = useMemo(() => {
    return [...filteredFaculty].sort((a, b) => {
      const valueA = String(a[sortField] || "").toLowerCase();
      const valueB = String(b[sortField] || "").toLowerCase();

      if (valueA < valueB) return sortOrder === "asc" ? -1 : 1;
      if (valueA > valueB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredFaculty, sortField, sortOrder]);

  // Pagination.
  const totalPages = Math.ceil(filteredFaculty.length / facultyPerPage);
  const startIndex = (currentPage - 1) * facultyPerPage;

  const currentFaculty = sortedFaculty.slice(
    startIndex,
    startIndex + facultyPerPage
  );

  const changeSort = (field) => {
    if (sortField === field) {
      setSortOrder((previous) =>
        previous === "asc" ? "desc" : "asc"
      );
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const resetFilters = () => {
    setSearch("");
    setDepartment("");
    setDesignation("");
    setCurrentPage(1);
    setSortField("name");
    setSortOrder("asc");
  };

  // Add faculty: creates a linked faculty login account in the backend.
  const handleAddFaculty = async (e) => {
    e.preventDefault();
    if (saving) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const facultyId = String(formData.get("facultyId") || "").trim();
    const name = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "")
      .trim()
      .toLowerCase();
    const password = String(formData.get("password") || "");
    const phone = String(formData.get("phone") || "").trim();
    const departmentValue = String(formData.get("department") || "");
    const designationValue = String(formData.get("designation") || "");
    const qualification = String(
      formData.get("qualification") || ""
    ).trim();
    const joiningDate = String(formData.get("joiningDate") || "");

    if (!/^FAC\d{3}$/.test(facultyId)) {
      showToast("Faculty ID must be in format FAC001.", "error");
      return;
    }

    if (password.length < 6) {
      showToast("Password must be at least 6 characters.", "error");
      return;
    }

    try {
      setSaving(true);

      const response = await createFaculty({
        facultyId,
        name,
        email,
        password,
        phone,
        department: departmentValue,
        designation: designationValue,
        qualification,
        joiningDate: joiningDate || undefined,
      });

      if (!response.faculty) {
        throw new Error("Faculty was not returned by the server.");
      }

      setFacultyData((previous) => [
        ...previous,
        formatFaculty(response.faculty),
      ]);

      setCurrentPage(1);
      setShowModal(false);
      showToast("Faculty added successfully!", "success");
      form.reset();
    } catch (error) {
      console.error("Add Faculty Error:", error);
      showToast(error.message || "Failed to add faculty.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Update faculty through the backend.
  const handleUpdateFaculty = async (e) => {
    e.preventDefault();
    if (saving || !editFaculty) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("fullName") || "").trim(),
      email: String(formData.get("email") || "").trim().toLowerCase(),
      phone: String(formData.get("phone") || "").trim(),
      department: String(formData.get("department") || ""),
      designation: String(formData.get("designation") || ""),
      qualification: String(
        formData.get("qualification") || ""
      ).trim(),
      joiningDate: String(formData.get("joiningDate") || "") || undefined,
    };

    try {
      setSaving(true);

      const response = await updateFaculty(editFaculty.id, payload);

      // The API may return the updated record as `faculty`.
      if (response.faculty) {
        const updated = formatFaculty(response.faculty);

        setFacultyData((previous) =>
          previous.map((item) =>
            item.id === editFaculty.id ? updated : item
          )
        );
      } else {
        await loadFaculty();
      }

      setEditFaculty(null);
      showToast("Faculty updated successfully!", "success");
    } catch (error) {
      console.error("Update Faculty Error:", error);
      showToast(error.message || "Failed to update faculty.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Delete faculty from the backend and then update the list.
  const confirmDeleteFaculty = async () => {
    if (!facultyToDelete || saving) return;

    const deletingId = facultyToDelete.id;

    try {
      setSaving(true);
      await deleteFaculty(deletingId);

      setFacultyData((previous) =>
        previous.filter((item) => item.id !== deletingId)
      );

      setFacultyToDelete(null);
      setCurrentPage(1);
      showToast("Faculty deleted successfully!", "success");
    } catch (error) {
      console.error("Delete Faculty Error:", error);
      showToast(error.message || "Failed to delete faculty.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Export filtered faculty records to CSV.
  const handleExportFaculty = () => {
    if (!filteredFaculty.length) {
      showToast("No faculty data available to export.", "error");
      return;
    }

    const headers = [
      "Faculty ID",
      "Name",
      "Email",
      "Phone",
      "Department",
      "Designation",
      "Qualification",
      "Joining Date",
      "Address",
      "Status",
    ];

    const rows = filteredFaculty.map((faculty) => [
      faculty.id,
      faculty.name,
      faculty.email,
      faculty.phone,
      faculty.department,
      faculty.designation,
      faculty.qualification,
      faculty.joiningDate,
      faculty.address,
      faculty.status,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "faculty-data.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast("Faculty data exported successfully!", "success");
  };

  return (
    <div className="faculty-page">
      <div className="page-header">
        <div>
          <h1>Faculty Management</h1>
          <p>Manage university faculty members and their information</p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add Faculty
        </button>
      </div>

      {/* Search and filters */}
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
          <option value="CSE">Computer Science & Engineering</option>
          <option value="IT">Information Technology</option>
          <option value="ECE">Electronics & Communication</option>
          <option value="ME">Mechanical Engineering</option>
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
          <option value="Professor">Professor</option>
          <option value="Associate Professor">Associate Professor</option>
          <option value="Assistant Professor">Assistant Professor</option>
        </select>

        {(search || department || designation) && (
          <button
            type="button"
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}
      </div>

      {/* Faculty table */}
      <div className="student-table-card">
        <div className="table-header">
          <div>
            <h2>Faculty List</h2>
            <p>{filteredFaculty.length} faculty members found</p>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={handleExportFaculty}
          >
            ↓ Export CSV
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th onClick={() => changeSort("id")}>Faculty ID</th>
                <th onClick={() => changeSort("name")}>Faculty Name</th>
                <th>Email</th>
                <th onClick={() => changeSort("department")}>
                  Department
                </th>
                <th onClick={() => changeSort("designation")}>
                  Designation
                </th>
                <th onClick={() => changeSort("status")}>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loadingFaculty ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", padding: "30px" }}>
                    Loading faculty records...
                  </td>
                </tr>
              ) : currentFaculty.length ? (
                currentFaculty.map((faculty) => (
                  <tr key={faculty.id}>
                    <td>{faculty.id}</td>

                    <td>
                      <div className="student-name">
                        <div className="student-avatar">
                          {faculty.name.charAt(0).toUpperCase()}
                        </div>
                        <span>{faculty.name}</span>
                      </div>
                    </td>

                    <td>{faculty.email}</td>
                    <td>{faculty.department}</td>
                    <td>{faculty.designation}</td>

                    <td>
                      <span className={`status ${faculty.status.toLowerCase()}`}>
                        {faculty.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          type="button"
                          onClick={() => setSelectedFaculty(faculty)}
                        >
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditFaculty(faculty)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => setFacultyToDelete(faculty)}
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

        {filteredFaculty.length > 0 && !loadingFaculty && (
          <div className="pagination">
            <div className="pagination-info">
              Showing{" "}
              <strong>{startIndex + 1}</strong>
              {" - "}
              <strong>
                {Math.min(startIndex + facultyPerPage, filteredFaculty.length)}
              </strong>
              {" of "}
              <strong>{filteredFaculty.length}</strong>
              {" faculty members"}
            </div>

            <div className="pagination-controls">
              <button
                type="button"
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
              >
                ← Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    type="button"
                    key={page}
                    className={`pagination-number ${
                      currentPage === page ? "active" : ""
                    }`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                className="pagination-button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Faculty modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="student-modal">
            <div className="modal-header">
              <div>
                <h2>Add New Faculty</h2>
                <p>Enter faculty information</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowModal(false)}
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
                    pattern="FAC[0-9]{3}"
                    title="Enter an ID like FAC005"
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
                    placeholder="Enter faculty email"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Initial Password *</label>
                  <input
                    name="password"
                    type="password"
                    placeholder="Minimum 6 characters"
                    minLength={6}
                    autoComplete="new-password"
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
                  <select name="department" required defaultValue="">
                    <option value="" disabled>Select Department</option>
                    <option value="CSE">Computer Science & Engineering</option>
                    <option value="IT">Information Technology</option>
                    <option value="ECE">Electronics & Communication</option>
                    <option value="ME">Mechanical Engineering</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Designation *</label>
                  <select name="designation" required defaultValue="">
                    <option value="" disabled>Select Designation</option>
                    <option value="Professor">Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                    <option value="Assistant Professor">Assistant Professor</option>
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
                  <input name="joiningDate" type="date" />
                </div>

                <div className="form-field full-width">
                  <label>Address</label>
                  <textarea
                    name="address"
                    placeholder="Enter faculty address"
                    rows="3"
                  />
                  <small>Address is not saved by the current backend model.</small>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  disabled={saving}
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Add Faculty"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Faculty modal */}
      {selectedFaculty && (
        <div className="modal-overlay">
          <div className="student-details-modal">
            <div className="modal-header">
              <div>
                <h2>Faculty Details</h2>
                <p>View faculty information</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setSelectedFaculty(null)}
              >
                ×
              </button>
            </div>

            <div className="student-profile-header">
              <div className="large-student-avatar">
                {selectedFaculty.name.charAt(0).toUpperCase()}
              </div>

              <div className="student-profile-info">
                <h3>{selectedFaculty.name}</h3>
                <p>
                  Faculty ID <strong>{selectedFaculty.id}</strong>
                </p>
                <span className={`status ${selectedFaculty.status.toLowerCase()}`}>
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
                  <strong>{selectedFaculty.department}</strong>
                </div>
                <div className="detail-item">
                  <span>Designation</span>
                  <strong>{selectedFaculty.designation}</strong>
                </div>
                <div className="detail-item">
                  <span>Qualification</span>
                  <strong>{selectedFaculty.qualification || "Not Available"}</strong>
                </div>
                <div className="detail-item">
                  <span>Joining Date</span>
                  <strong>{selectedFaculty.joiningDate || "Not Available"}</strong>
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
                  <strong>{selectedFaculty.email}</strong>
                </div>
                <div className="detail-item">
                  <span>Phone Number</span>
                  <strong>{selectedFaculty.phone || "Not Available"}</strong>
                </div>
                <div className="detail-item">
                  <span>Address</span>
                  <strong>{selectedFaculty.address || "Not Available"}</strong>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => setSelectedFaculty(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Faculty modal */}
      {editFaculty && (
        <div className="modal-overlay">
          <div className="student-modal">
            <div className="modal-header">
              <div>
                <h2>Edit Faculty</h2>
                <p>Update faculty information</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setEditFaculty(null)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleUpdateFaculty}>
              <div className="form-grid">
                <div className="form-field">
                  <label>Faculty ID</label>
                  <input value={editFaculty.id} disabled />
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
                  <input name="phone" defaultValue={editFaculty.phone} />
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
                    defaultValue={editFaculty.designation}
                    required
                  >
                    <option value="Professor">Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                    <option value="Assistant Professor">Assistant Professor</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Qualification</label>
                  <input
                    name="qualification"
                    defaultValue={editFaculty.qualification}
                  />
                </div>

                <div className="form-field">
                  <label>Joining Date</label>
                  <input
                    name="joiningDate"
                    type="date"
                    defaultValue={editFaculty.joiningDate}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  disabled={saving}
                  onClick={() => setEditFaculty(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Update Faculty"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={!!facultyToDelete}
        title="Delete Faculty"
        message={
          facultyToDelete
            ? `Are you sure you want to delete ${facultyToDelete.name}? This action cannot be undone.`
            : ""
        }
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDeleteFaculty}
        onCancel={() => setFacultyToDelete(null)}
      />
    </div>
  );
}

export default Faculty;