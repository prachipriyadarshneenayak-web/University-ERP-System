
import { useEffect, useState } from "react";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/ConfirmDialog";

import {
  getSchools,
  createSchool,
  updateSchool,
  deleteSchool as deleteSchoolAPI,
} from "../services/schoolService";

function Schools() {
  const { showToast } = useToast();

  const [schoolData, setSchoolData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [editSchool, setEditSchool] = useState(null);
  const [deleteSchool, setDeleteSchool] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const schoolsPerPage = 5;

  const [sortField, setSortField] = useState("code");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    loadSchools();
  }, []);

  const loadSchools = async () => {
    try {
      setLoading(true);

      const schools = await getSchools();

      setSchoolData(
        schools.map((school) => ({
          ...school,
          dean: school.dean || "",
          contact: school.contact || "",
          email: school.email || "",
          departmentCount: school.departmentCount ?? 0,
          establishedYear: school.establishedYear ?? "",
          description: school.description || "",
        }))
      );
    } catch (error) {
      showToast(error.message || "Failed to load schools.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Search and Filters
  const filteredSchools = schoolData.filter((school) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      (school.code || "").toLowerCase().includes(searchText) ||
      (school.name || "").toLowerCase().includes(searchText) ||
      (school.dean || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "" || school.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sorting
  const sortedSchools = [...filteredSchools].sort((a, b) => {
    const valueA = String(a[sortField] ?? "").toLowerCase();
    const valueB = String(b[sortField] ?? "").toLowerCase();

    if (valueA < valueB) return sortOrder === "asc" ? -1 : 1;
    if (valueA > valueB) return sortOrder === "asc" ? 1 : -1;

    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedSchools.length / schoolsPerPage);
  const startIndex = (currentPage - 1) * schoolsPerPage;

  const currentSchools = sortedSchools.slice(
    startIndex,
    startIndex + schoolsPerPage
  );

  // Add School
  const handleAddSchool = async (e) => {
    e.preventDefault();

    if (saving) return;

    const form = e.target;
    const schoolCode = form.schoolCode.value.trim().toUpperCase();

    if (!/^[A-Z]{2,6}$/.test(schoolCode)) {
      showToast(
        "School code must contain 2-6 letters only, e.g. SOE",
        "error"
      );
      return;
    }

    if (
      schoolData.some(
        (school) => school.code.toUpperCase() === schoolCode
      )
    ) {
      showToast("School code already exists!", "error");
      return;
    }

    const newSchool = {
      code: schoolCode,
      name: form.schoolName.value.trim(),
      dean: form.deanName.value.trim(),
      email: form.deanEmail.value.trim(),
      contact: form.contactNumber.value.trim(),
      establishedYear: form.establishedYear.value
        ? Number(form.establishedYear.value)
        : null,
      description: form.description.value.trim(),
      status: "Active",
    };

    try {
      setSaving(true);

      const savedSchool = await createSchool(newSchool);

      setSchoolData((prev) => [...prev, {
        ...savedSchool,
        departmentCount: savedSchool.departmentCount ?? 0,
      }]);

      setCurrentPage(1);
      setShowModal(false);
      form.reset();

      showToast("School added successfully!", "success");
    } catch (error) {
      showToast(error.message || "Failed to add school.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Delete School
  const handleDelete = (school) => {
    setDeleteSchool(school);
  };

  const confirmDeleteSchool = async () => {
    if (!deleteSchool || saving) return;

    try {
      setSaving(true);

      await deleteSchoolAPI(deleteSchool._id);

      setSchoolData((prev) =>
        prev.filter((school) => school._id !== deleteSchool._id)
      );

      setDeleteSchool(null);

      showToast("School deleted successfully!", "success");
    } catch (error) {
      showToast(error.message || "Failed to delete school.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Edit School
  const handleEditSchool = async (e) => {
    e.preventDefault();

    if (saving || !editSchool) return;

    const form = e.target;
    const schoolName = form.schoolName.value.trim();

    if (!schoolName) {
      showToast("School name is required!", "error");
      return;
    }

    const updates = {
      name: schoolName,
      dean: form.deanName.value.trim(),
      email: form.deanEmail.value.trim(),
      contact: form.contactNumber.value.trim(),
      establishedYear: form.establishedYear.value
        ? Number(form.establishedYear.value)
        : null,
      description: form.description.value.trim(),
      status: form.status.value,
    };

    try {
      setSaving(true);

      const updatedSchool = await updateSchool(editSchool._id, updates);
      if (!updatedSchool || !updatedSchool._id) {
        throw new Error("Updated school data not received from server.");
      }

      setSchoolData((prev) =>
        prev.map((school) =>
          school._id === updatedSchool._id
            ? {
               ...school,
               ...updatedSchool,
               departmentCount:
                 updatedSchool.departmentCount ?? school.departmentCount,
              }
            : school
        )
      );

      setEditSchool(null);

      showToast("School updated successfully!", "success");
    } catch (error) {
      showToast(error.message || "Failed to update school.", "error");
    } finally {
      setSaving(false);
    }
  };

  // Export CSV
  const handleExportSchools = () => {
    if (filteredSchools.length === 0) {
      showToast("No school data available to export!", "error");
      return;
    }

    const headers = [
      "School Code",
      "School Name",
      "Dean",
      "Dean Email",
      "Contact",
      "Established Year",
      "Departments",
      "Status",
      "Description",
    ];

    const rows = filteredSchools.map((school) => [
      school.code,
      school.name,
      school.dean,
      school.email,
      school.contact,
      school.establishedYear,
      school.departmentCount,
      school.status,
      school.description,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "school-data.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    showToast("School data exported successfully!", "success");
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  // Sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="page-container">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Schools</h1>
          <p>Manage university schools and their information.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add School
        </button>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <input
          type="text"
          placeholder="Search by code, name or dean..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        {(search || statusFilter) && (
          <button
            type="button"
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}
      </div>

      {/* Active Filters */}
      {(search || statusFilter) && (
        <div className="active-filters">
          <strong>Active Filters:</strong>

          {search && (
            <span className="filter-tag">Search: {search}</span>
          )}

          {statusFilter && (
            <span className="filter-tag">Status: {statusFilter}</span>
          )}

          <button
            type="button"
            className="clear-filters-button"
            onClick={resetFilters}
          >
            Clear All
          </button>
        </div>
      )}

      {/* Table */}
      <div className="table-card">
        <div className="table-header">
          <h2>School List</h2>

          <button
            className="secondary-button"
            onClick={handleExportSchools}
          >
            Export CSV
          </button>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th onClick={() => handleSort("code")} style={{ cursor: "pointer" }}>
                  Code ↕
                </th>
                <th onClick={() => handleSort("name")} style={{ cursor: "pointer" }}>
                  School Name ↕
                </th>
                <th onClick={() => handleSort("dean")} style={{ cursor: "pointer" }}>
                  Dean ↕
                </th>
                <th onClick={() => handleSort("departmentCount")} style={{ cursor: "pointer" }}>
                  Departments ↕
                </th>
                <th onClick={() => handleSort("status")} style={{ cursor: "pointer" }}>
                  Status ↕
                </th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "30px" }}>
                    Loading schools...
                  </td>
                </tr>
              ) : currentSchools.length > 0 ? (
                currentSchools.map((school) => (
                  <tr key={school._id}>
                    <td><strong>{school.code}</strong></td>
                    <td>{school.name}</td>
                    <td>{school.dean || "—"}</td>
                    <td>{school.departmentCount}</td>
                    <td>
                      <span
                        className={
                          school.status === "Active"
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {school.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="view-button"
                          onClick={() => setSelectedSchool(school)}
                        >
                          View
                        </button>

                        <button
                          className="edit-button"
                          onClick={() => setEditSchool(school)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(school)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "30px" }}>
                    No schools found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="secondary-button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            <span>Page {currentPage} of {totalPages}</span>

            <button
              className="secondary-button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Add School Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Add School</h2>

              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddSchool}>
              <div className="form-group">
                <label>School Code</label>
                <input
                  name="schoolCode"
                  placeholder="e.g. SOE"
                  required
                />
              </div>

              <div className="form-group">
                <label>School Name</label>
                <input
                  name="schoolName"
                  placeholder="School name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Dean Name</label>
                <input
                  name="deanName"
                  placeholder="Dean name"
                />
              </div>

              <div className="form-group">
                <label>Dean Email</label>
                <input
                  type="email"
                  name="deanEmail"
                  placeholder="dean@university.edu"
                />
              </div>

              <div className="form-group">
                <label>Contact Number</label>
                <input
                  name="contactNumber"
                  placeholder="9876543210"
                />
              </div>

              <div className="form-group">
                <label>Established Year</label>
                <input
                  type="number"
                  name="establishedYear"
                  placeholder="2020"
                  min="1900"
                  max={new Date().getFullYear()}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="School description"
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowModal(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Add School"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View School Modal */}
      {selectedSchool && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>School Details</h2>

              <button
                className="modal-close"
                onClick={() => setSelectedSchool(null)}
              >
                ×
              </button>
            </div>

            <div className="department-details">
              <p><strong>School Code:</strong> {selectedSchool.code}</p>
              <p><strong>School Name:</strong> {selectedSchool.name}</p>
              <p><strong>Dean:</strong> {selectedSchool.dean || "—"}</p>
              <p><strong>Dean Email:</strong> {selectedSchool.email || "—"}</p>
              <p><strong>Contact:</strong> {selectedSchool.contact || "—"}</p>
              <p><strong>Established:</strong> {selectedSchool.establishedYear || "—"}</p>
              <p><strong>Departments:</strong> {selectedSchool.departmentCount}</p>
              <p><strong>Status:</strong> {selectedSchool.status}</p>
              <p><strong>Description:</strong> {selectedSchool.description || "—"}</p>
            </div>

            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() => setSelectedSchool(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit School Modal */}
      {editSchool && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Edit School</h2>

              <button
                className="modal-close"
                onClick={() => setEditSchool(null)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleEditSchool}>
              <div className="form-group">
                <label>School Code</label>
                <input
                  name="schoolCode"
                  defaultValue={editSchool.code}
                  required
                />
              </div>

              <div className="form-group">
                <label>School Name</label>
                <input
                  name="schoolName"
                  defaultValue={editSchool.name}
                  required
                />
              </div>

              <div className="form-group">
                <label>Dean Name</label>
                <input
                  name="deanName"
                  defaultValue={editSchool.dean}
                />
              </div>

              <div className="form-group">
                <label>Dean Email</label>
                <input
                  type="email"
                  name="deanEmail"
                  defaultValue={editSchool.email}
                />
              </div>

              <div className="form-group">
                <label>Contact Number</label>
                <input
                  name="contactNumber"
                  defaultValue={editSchool.contact}
                />
              </div>

              <div className="form-group">
                <label>Established Year</label>
                <input
                  type="number"
                  name="establishedYear"
                  defaultValue={editSchool.establishedYear}
                  min="1900"
                  max={new Date().getFullYear()}
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
                  name="status"
                  defaultValue={editSchool.status}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  defaultValue={editSchool.description}
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setEditSchool(null)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Updating..." : "Update School"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteSchool}
        title="Delete School"
        message={
          deleteSchool
            ? `Are you sure you want to delete ${deleteSchool.name}?`
            : ""
        }
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDeleteSchool}
        onCancel={() => setDeleteSchool(null)}
        danger={true}
      />

    </div>
  );
}

export default Schools;