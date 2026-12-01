
import { useEffect, useState } from "react";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/ConfirmDialog";

import {
  getPrograms,
  createProgram,
  updateProgram,
  deleteProgram as deleteProgramAPI,
} from "../services/programService";

import { getSchools } from "../services/schoolService";
import { getDepartments } from "../services/departmentService";

function Programs() {
  const { showToast } = useToast();

  const [programData, setProgramData] = useState([]);
  const [schools, setSchools] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [editProgram, setEditProgram] = useState(null);
  const [deleteProgram, setDeleteProgram] = useState(null);

  const [addSchool, setAddSchool] = useState("");
  const [editSchool, setEditSchool] = useState("");

  const [search, setSearch] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const programsPerPage = 5;

  const [sortField, setSortField] = useState("programCode");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const [programs, schoolList, departmentList] =
        await Promise.all([
          getPrograms(),
          getSchools(),
          getDepartments(),
        ]);

      setProgramData(programs);
      setSchools(schoolList);
      setDepartments(departmentList);
    } catch (error) {
      showToast(
        error.message || "Failed to load programs.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // Get department ID
  const getDepartmentId = (department) => {
    return department?._id || department || "";
  };

  // Get school ID
  const getSchoolId = (school) => {
    return school?._id || school || "";
  };

  // Filter departments according to selected school
  const addSchoolDepartments = departments.filter(
    (department) =>
      getSchoolId(department.school) === addSchool &&
      department.status === "Active"
  );

  const editSchoolDepartments = departments.filter(
    (department) =>
      getSchoolId(department.school) === editSchool &&
      department.status === "Active"
  );

  // Search and Filters
  const filteredPrograms = programData.filter((program) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      (program.programCode || "")
        .toLowerCase()
        .includes(searchText) ||
      (program.programName || "")
        .toLowerCase()
        .includes(searchText) ||
      (program.degree || "")
        .toLowerCase()
        .includes(searchText);

    const matchesSchool =
      schoolFilter === "" ||
      getSchoolId(program.school) === schoolFilter;

    const matchesStatus =
      statusFilter === "" ||
      program.status === statusFilter;

    return matchesSearch && matchesSchool && matchesStatus;
  });

  // Sorting
  const sortedPrograms = [...filteredPrograms].sort((a, b) => {
    let valueA = a[sortField] ?? "";
    let valueB = b[sortField] ?? "";

    if (sortField === "school") {
      valueA = a.school?.name || "";
      valueB = b.school?.name || "";
    }

    if (sortField === "department") {
      valueA = a.department?.name || "";
      valueB = b.department?.name || "";
    }

    valueA = String(valueA).toLowerCase();
    valueB = String(valueB).toLowerCase();

    if (valueA < valueB) {
      return sortOrder === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return sortOrder === "asc" ? 1 : -1;
    }

    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(
    sortedPrograms.length / programsPerPage
  );

  const startIndex = (currentPage - 1) * programsPerPage;

  const currentPrograms = sortedPrograms.slice(
    startIndex,
    startIndex + programsPerPage
  );

  // Add Program
  const handleAddProgram = async (e) => {
    e.preventDefault();

    if (saving) return;

    const form = e.target;

    const programCode =
      form.programCode.value.trim().toUpperCase();

    if (!/^[A-Z0-9-]{2,20}$/.test(programCode)) {
      showToast(
        "Program code must contain 2-20 letters, numbers or hyphens.",
        "error"
      );
      return;
    }

    const duplicateCode = programData.some(
      (program) =>
        program.programCode.toUpperCase() === programCode
    );

    if (duplicateCode) {
      showToast("Program code already exists!", "error");
      return;
    }

    const newProgram = {
      programCode,
      programName: form.programName.value.trim(),
      school: form.school.value,
      department: form.department.value,
      degree: form.degree.value.trim(),
      duration: Number(form.duration.value),
      totalSemesters: Number(form.totalSemesters.value),
      description: form.description.value.trim(),
      status: "Active",
    };

    if (!newProgram.department) {
      showToast("Please select a department.", "error");
      return;
    }

    try {
      setSaving(true);

      await createProgram(newProgram);

      await loadProgramsOnly();

      setCurrentPage(1);
      setShowModal(false);
      setAddSchool("");

      showToast("Program added successfully!", "success");
    } catch (error) {
      showToast(
        error.message || "Failed to add program.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Load programs after CRUD
  const loadProgramsOnly = async () => {
    const programs = await getPrograms();
    setProgramData(programs);
  };

  // Open Edit Modal
  const openEditModal = (program) => {
    setEditSchool(getSchoolId(program.school));
    setEditProgram(program);
  };

  // Edit Program
  const handleEditProgram = async (e) => {
    e.preventDefault();

    if (saving || !editProgram) return;

    const form = e.target;

    const programCode =
      form.programCode.value.trim().toUpperCase();

    const duplicateCode = programData.some(
      (program) =>
        program._id !== editProgram._id &&
        program.programCode.toUpperCase() === programCode
    );

    if (duplicateCode) {
      showToast("Program code already exists!", "error");
      return;
    }

    const updates = {
      programCode,
      programName: form.programName.value.trim(),
      school: form.school.value,
      department: form.department.value,
      degree: form.degree.value.trim(),
      duration: Number(form.duration.value),
      totalSemesters: Number(form.totalSemesters.value),
      description: form.description.value.trim(),
      status: form.status.value,
    };

    if (!updates.department) {
      showToast("Please select a department.", "error");
      return;
    }

    try {
      setSaving(true);

      await updateProgram(editProgram._id, updates);

      await loadProgramsOnly();

      setEditProgram(null);
      setEditSchool("");

      showToast("Program updated successfully!", "success");
    } catch (error) {
      showToast(
        error.message || "Failed to update program.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete
  const handleDelete = (program) => {
    setDeleteProgram(program);
  };

  const confirmDeleteProgram = async () => {
    if (!deleteProgram || saving) return;

    try {
      setSaving(true);

      await deleteProgramAPI(deleteProgram._id);

      setProgramData((prev) =>
        prev.filter(
          (program) => program._id !== deleteProgram._id
        )
      );

      setDeleteProgram(null);

      showToast("Program deleted successfully!", "success");
    } catch (error) {
      showToast(
        error.message || "Failed to delete program.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Export CSV
  const handleExportPrograms = () => {
    if (filteredPrograms.length === 0) {
      showToast("No program data available to export!", "error");
      return;
    }

    const headers = [
      "Program Code",
      "Program Name",
      "School",
      "Department",
      "Degree",
      "Duration (Years)",
      "Total Semesters",
      "Status",
      "Description",
    ];

    const rows = filteredPrograms.map((program) => [
      program.programCode,
      program.programName,
      program.school?.name || "",
      program.department?.name || "",
      program.degree,
      program.duration,
      program.totalSemesters,
      program.status,
      program.description,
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

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "program-data.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    showToast("Program data exported successfully!", "success");
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setSchoolFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  // Sorting Function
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
          <h1>Programs</h1>
          <p>
            Manage university programs and their information.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setAddSchool("");
            setShowModal(true);
          }}
        >
          + Add Program
        </button>
      </div>

      {/* Filters */}
      <div className="filters-container">

        <input
          type="text"
          placeholder="Search by code, name or degree..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />

        <select
          className="filter-select"
          value={schoolFilter}
          onChange={(e) => {
            setSchoolFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Schools</option>

          {schools.map((school) => (
            <option key={school._id} value={school._id}>
              {school.code}
            </option>
          ))}
        </select>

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

        {(search || schoolFilter || statusFilter) && (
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
      {(search || schoolFilter || statusFilter) && (
        <div className="active-filters">
          <strong>Active Filters:</strong>

          {search && (
            <span className="filter-tag">
              Search: {search}
            </span>
          )}

          {schoolFilter && (
            <span className="filter-tag">
              School:{" "}
              {schools.find((s) => s._id === schoolFilter)?.code}
            </span>
          )}

          {statusFilter && (
            <span className="filter-tag">
              Status: {statusFilter}
            </span>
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

      {/* Table Card */}
      <div className="table-card">

        <div className="table-header">
          <h2>Program List</h2>

          <button
            className="secondary-button"
            onClick={handleExportPrograms}
          >
            Export CSV
          </button>
        </div>

        <div className="table-wrapper">
          <table className="data-table">

            <thead>
              <tr>
                <th onClick={() => handleSort("programCode")}
                    style={{ cursor: "pointer" }}>
                  Code ↕
                </th>

                <th onClick={() => handleSort("programName")}
                    style={{ cursor: "pointer" }}>
                  Program Name ↕
                </th>

                <th onClick={() => handleSort("school")}
                    style={{ cursor: "pointer" }}>
                  School ↕
                </th>

                <th onClick={() => handleSort("department")}
                    style={{ cursor: "pointer" }}>
                  Department ↕
                </th>

                <th>Degree</th>

                <th onClick={() => handleSort("duration")}
                    style={{ cursor: "pointer" }}>
                  Duration ↕
                </th>

                <th>Semesters</th>

                <th>Status</th>

                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" style={{
                    textAlign: "center",
                    padding: "30px"
                  }}>
                    Loading programs...
                  </td>
                </tr>
              ) : currentPrograms.length > 0 ? (
                currentPrograms.map((program) => (
                  <tr key={program._id}>
                    <td>
                      <strong>{program.programCode}</strong>
                    </td>

                    <td>{program.programName}</td>

                    <td>{program.school?.name || "Not Assigned"}</td>

                    <td>{program.department?.name || "Not Assigned"}</td>

                    <td>{program.degree}</td>

                    <td>{program.duration} Years</td>

                    <td>{program.totalSemesters}</td>

                    <td>
                      <span className={
                        program.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }>
                        {program.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">

                        <button
                          className="view-button"
                          onClick={() => setSelectedProgram(program)}
                        >
                          View
                        </button>

                        <button
                          className="edit-button"
                          onClick={() => openEditModal(program)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(program)}
                        >
                          Delete
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" style={{
                    textAlign: "center",
                    padding: "30px"
                  }}>
                    No programs found.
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

            <span>
              Page {currentPage} of {totalPages}
            </span>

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

      {/* Add Program Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-header">
              <h2>Add Program</h2>

              <button
                className="modal-close"
                onClick={() => {
                  setShowModal(false);
                  setAddSchool("");
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddProgram}>

              <div className="form-group">
                <label>Program Code</label>
                <input
                  name="programCode"
                  placeholder="e.g. BTECH-CSE"
                  required
                />
              </div>

              <div className="form-group">
                <label>Program Name</label>
                <input
                  name="programName"
                  placeholder="e.g. B.Tech Computer Science"
                  required
                />
              </div>

              <div className="form-group">
                <label>Select School</label>

                <select
                  name="school"
                  value={addSchool}
                  onChange={(e) => setAddSchool(e.target.value)}
                  required
                >
                  <option value="">Select School</option>

                  {schools
                    .filter((school) => school.status === "Active")
                    .map((school) => (
                      <option key={school._id} value={school._id}>
                        {school.name} ({school.code})
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-group">
                <label>Select Department</label>

                <select
                  name="department"
                  defaultValue=""
                  required
                  disabled={!addSchool}
                >
                  <option value="">Select Department</option>

                  {addSchoolDepartments.map((department) => (
                    <option key={department._id} value={department._id}>
                      {department.name} ({department.code})
                    </option>
                  ))}
                </select>

                {addSchool && addSchoolDepartments.length === 0 && (
                  <small>No active departments found in this school.</small>
                )}
              </div>

              <div className="form-group">
                <label>Degree</label>
                <input
                  name="degree"
                  placeholder="e.g. Bachelor's Degree"
                  required
                />
              </div>

              <div className="form-group">
                <label>Duration (Years)</label>
                <input
                  type="number"
                  name="duration"
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label>Total Semesters</label>
                <input
                  type="number"
                  name="totalSemesters"
                  min="1"
                  max="16"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Program description"
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setShowModal(false);
                    setAddSchool("");
                  }}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Add Program"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* View Program Modal */}
      {selectedProgram && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-header">
              <h2>Program Details</h2>

              <button
                className="modal-close"
                onClick={() => setSelectedProgram(null)}
              >
                ×
              </button>
            </div>

            <div className="department-details">

              <p>
                <strong>Program Code:</strong>{" "}
                {selectedProgram.programCode}
              </p>

              <p>
                <strong>Program Name:</strong>{" "}
                {selectedProgram.programName}
              </p>

              <p>
                <strong>School:</strong>{" "}
                {selectedProgram.school?.name || "Not Assigned"}
              </p>

              <p>
                <strong>Department:</strong>{" "}
                {selectedProgram.department?.name || "Not Assigned"}
              </p>

              <p>
                <strong>Degree:</strong>{" "}
                {selectedProgram.degree}
              </p>

              <p>
                <strong>Duration:</strong>{" "}
                {selectedProgram.duration} Years
              </p>

              <p>
                <strong>Total Semesters:</strong>{" "}
                {selectedProgram.totalSemesters}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedProgram.status}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {selectedProgram.description || "N/A"}
              </p>

            </div>

            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() => setSelectedProgram(null)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Edit Program Modal */}
      {editProgram && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-header">
              <h2>Edit Program</h2>

              <button
                className="modal-close"
                onClick={() => {
                  setEditProgram(null);
                  setEditSchool("");
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleEditProgram}>

              <div className="form-group">
                <label>Program Code</label>
                <input
                  name="programCode"
                  defaultValue={editProgram.programCode}
                  required
                />
              </div>

              <div className="form-group">
                <label>Program Name</label>
                <input
                  name="programName"
                  defaultValue={editProgram.programName}
                  required
                />
              </div>

              <div className="form-group">
                <label>Select School</label>

                <select
                  name="school"
                  value={editSchool}
                  onChange={(e) => setEditSchool(e.target.value)}
                  required
                >
                  <option value="">Select School</option>

                  {schools
                    .filter((school) => school.status === "Active")
                    .map((school) => (
                      <option key={school._id} value={school._id}>
                        {school.name} ({school.code})
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-group">
                <label>Select Department</label>

                <select
                  name="department"
                  key={`${editProgram._id}-${editSchool}`}
                  defaultValue={
                    getSchoolId(editProgram.school) === editSchool
                      ? getDepartmentId(editProgram.department)
                      : ""
                  }
                  required
                >
                  <option value="">Select Department</option>

                  {editSchoolDepartments.map((department) => (
                    <option key={department._id} value={department._id}>
                      {department.name} ({department.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Degree</label>
                <input
                  name="degree"
                  defaultValue={editProgram.degree}
                  required
                />
              </div>

              <div className="form-group">
                <label>Duration (Years)</label>
                <input
                  type="number"
                  name="duration"
                  min="1"
                  defaultValue={editProgram.duration}
                  required
                />
              </div>

              <div className="form-group">
                <label>Total Semesters</label>
                <input
                  type="number"
                  name="totalSemesters"
                  min="1"
                  max="16"
                  defaultValue={editProgram.totalSemesters}
                  required
                />
              </div>

              <div className="form-group">
                <label>Status</label>

                <select
                  name="status"
                  defaultValue={editProgram.status}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  defaultValue={editProgram.description}
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setEditProgram(null);
                    setEditSchool("");
                  }}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Updating..." : "Update Program"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteProgram}
        title="Delete Program"
        message={
          deleteProgram
            ? `Are you sure you want to delete ${deleteProgram.programName}?`
            : ""
        }
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDeleteProgram}
        onCancel={() => setDeleteProgram(null)}
        danger={true}
      />

    </div>
  );
}

export default Programs;