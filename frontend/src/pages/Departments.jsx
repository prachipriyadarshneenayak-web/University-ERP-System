import { useEffect, useState } from "react";
import { useToast } from "../context/ToastContext";
import ConfirmDialog from "../components/ConfirmDialog";

import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment as deleteDepartmentAPI,
} from "../services/departmentService";

import { getSchools } from "../services/schoolService";

function Departments() {
  const { showToast } = useToast();

  useEffect(() => {
    loadDepartments();
    loadSchools();
  }, []);

  const loadDepartments = async () => {
    try {
      setLoading(true);

      const departments = await getDepartments();

      setDepartmentData(
        departments.map((department) => ({
          ...department,
          hodEmail: department.email || "",
          faculty: department.faculty ?? 0,
          students: department.students ?? 0,
          establishedYear: department.establishedYear ?? "",
        }))
      );
    } catch (error) {
      showToast(
        error.message || "Failed to load departments.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const loadSchools = async () => {
    try {
      const data = await getSchools();
      setSchools(data);
    } catch (error) {
      console.error("Failed to load schools:", error);
    }
  };

  const [departmentData, setDepartmentData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [schools, setSchools] = useState([]);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [editDepartment, setEditDepartment] = useState(null);
  const [deleteDepartment, setDeleteDepartment] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const departmentsPerPage = 5;

  const [sortField, setSortField] = useState("code");
  const [sortOrder, setSortOrder] = useState("asc");

  // Search + Filters
  const filteredDepartments = departmentData.filter(
    (department) => {
      const searchText = search.toLowerCase().trim();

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

      const matchesDepartment =
        departmentFilter === "" ||
        department.code === departmentFilter;

      const matchesStatus =
        statusFilter === "" ||
        department.status === statusFilter;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesStatus
      );
    }
  );

  // Sorting
  const sortedDepartments = [...filteredDepartments].sort(
    (a, b) => {
      const valueA = String(
        a[sortField] ?? ""
      ).toLowerCase();

      const valueB = String(
        b[sortField] ?? ""
      ).toLowerCase();

      if (valueA < valueB) {
        return sortOrder === "asc" ? -1 : 1;
      }

      if (valueA > valueB) {
        return sortOrder === "asc" ? 1 : -1;
      }

      return 0;
    }
  );

  // Pagination
  const totalPages = Math.ceil(
    sortedDepartments.length / departmentsPerPage
  );

  const startIndex =
    (currentPage - 1) * departmentsPerPage;

  const currentDepartments =
    sortedDepartments.slice(
      startIndex,
      startIndex + departmentsPerPage
    );

  // Add Department
  const handleAddDepartment = async (e) => {
    e.preventDefault();

    if (saving) return;

    const form = e.target;

    const departmentCode =
      form.departmentCode.value.trim().toUpperCase();

    if (!/^[A-Z]{2,6}$/.test(departmentCode)) {
      showToast(
        "Department code must contain 2-6 letters only, e.g. CSE",
        "error"
      );
      return;
    }

    const duplicateCode = departmentData.some(
      (department) =>
        department.code.toUpperCase() === departmentCode
    );

    if (duplicateCode) {
      showToast("Department code already exists!", "error");
      return;
    }

    const newDepartment = {
      code: departmentCode,
      name: form.departmentName.value.trim(),
      school: form.school.value,
      hod: form.hodName.value.trim(),
      email: form.hodEmail.value.trim(),
      contact: form.contactNumber.value.trim(),
      establishedYear: Number(form.establishedYear.value),
      description: form.description.value.trim(),
      status: "Active",
    };

    try {
      setSaving(true);

      const savedDepartment =
        await createDepartment(newDepartment);

      setDepartmentData((prev) => [
        ...prev,
        {
          ...savedDepartment,
          hodEmail: savedDepartment.email || "",
          faculty: savedDepartment.faculty ?? 0,
          students: savedDepartment.students ?? 0,
          establishedYear:
            savedDepartment.establishedYear ?? "",
        },
      ]);

      setCurrentPage(1);
      setShowModal(false);
      form.reset();

      showToast(
        "Department added successfully!",
        "success"
      );
    } catch (error) {
      showToast(
        error.message || "Failed to add department.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete
  const handleDelete = (department) => {
    setDeleteDepartment(department);
  };

  const confirmDeleteDepartment = async () => {
    if (!deleteDepartment || saving) return;

    try {
      setSaving(true);

      await deleteDepartmentAPI(deleteDepartment._id);

      setDepartmentData((prev) =>
        prev.filter(
          (department) =>
            department._id !== deleteDepartment._id
        )
      );

      setDeleteDepartment(null);

      showToast(
        "Department deleted successfully!",
        "success"
      );
    } catch (error) {
      showToast(
        error.message || "Failed to delete department.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit
  const handleEditDepartment = async (e) => {
    e.preventDefault();

    if (saving || !editDepartment) return;

    const form = e.target;
    const departmentName = form.departmentName.value.trim();
    const hodName = form.hodName.value.trim();

    if (!departmentName || !hodName) {
      showToast(
        "Department name and HOD name are required!",
        "error"
      );
      return;
    }

    const updates = {
      name: departmentName,
      school: form.school.value,
      hod: hodName,
      email: form.hodEmail.value.trim(),
      contact: form.contactNumber.value.trim(),
      establishedYear: form.establishedYear.value
        ? Number(form.establishedYear.value)
        : null,
      description: form.description.value.trim(),
      status: form.status.value,
    };

    try {
      setSaving(true);

      const updatedDepartment = await updateDepartment(
        editDepartment._id,
        updates
      );

      setDepartmentData((prev) =>
        prev.map((department) =>
          department._id === updatedDepartment._id
            ? {
                ...department,
                ...updatedDepartment,
                hodEmail: updatedDepartment.email || "",
                faculty: updatedDepartment.faculty ?? 0,
                students: updatedDepartment.students ?? 0,
                establishedYear:
                  updatedDepartment.establishedYear ?? "",
              }
            : department
        )
      );

      setEditDepartment(null);

      showToast(
        "Department updated successfully!",
        "success"
      );
    } catch (error) {
      showToast(
        error.message || "Failed to update department.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };


  // Export CSV
  const handleExportDepartments = () => {
    if (filteredDepartments.length === 0) {
      showToast(
        "No department data available to export!",
        "error"
      );
      return;
    }

    const headers = [
      "Department Code",
      "Department Name",
      "School",
      "HOD",
      "HOD Email",
      "Contact",
      "Established Year",
      "Faculty",
      "Students",
      "Status",
      "Description",
    ];

    const rows = filteredDepartments.map(
      (department) => [
        department.code,
        department.name,
        department.school?.name || "Not Assigned",
        department.hod,
        department.hodEmail,
        department.contact,
        department.establishedYear,
        department.faculty,
        department.students,
        department.status,
        department.description,
      ]
    );

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? "").replace(
                /"/g,
                '""'
              )}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      "department-data.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    showToast(
      "Department data exported successfully!",
      "success"
    );
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  // Sorting Function
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(
        sortOrder === "asc"
          ? "desc"
          : "asc"
      );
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
          <h1>Departments</h1>
          <p>
            Manage university departments
            and their information.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() =>
            setShowModal(true)
          }
        >
          + Add Department
        </button>
      </div>

      {/* Filters */}
      <div className="filters-container">

        {/* Search */}
        <input
          type="text"
          placeholder="Search by code, name or HOD..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="search-input"
        />

        {/* Department Filter */}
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
          <option value=""> All Departments </option>
          {departmentData.map((department) => (
            <option key={department._id} value={department.code}>
              {department.code}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(
              e.target.value
            );
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Status
          </option>
          <option value="Active">
            Active
          </option>
          <option value="Inactive">
            Inactive
          </option>
        </select>

        {/* Clear */}
        {(search ||
          departmentFilter ||
          statusFilter) && (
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
      {(search ||
        departmentFilter ||
        statusFilter) && (
        <div className="active-filters">
          <strong>
            Active Filters:
          </strong>

          {search && (
            <span className="filter-tag">
              Search: {search}
            </span>
          )}

          {departmentFilter && (
            <span className="filter-tag">
              Department:{" "}
              {departmentFilter}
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
          <h2>
            Department List
          </h2>

          <button
            className="secondary-button"
            onClick={
              handleExportDepartments
            }
          >
            Export CSV
          </button>
        </div>

        <div className="table-wrapper">
          <table className="data-table">

            <thead>
              <tr>
                <th
                  onClick={() =>
                    handleSort("code")
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  Code ↕
                </th>

                <th
                  onClick={() =>
                    handleSort("name")
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  Department Name ↕
                </th>

                <th
                  onClick={() => handleSort("school")}
                  style={{ cursor: "pointer" }}
                >
                  School ↕
                </th>

                <th
                  onClick={() =>
                    handleSort("hod")
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  Head of Department ↕
                </th>

                <th
                  onClick={() =>
                    handleSort("faculty")
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  Faculty ↕
                </th>

                <th
                  onClick={() =>
                    handleSort("students")
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  Students ↕
                </th>

                <th
                  onClick={() =>
                    handleSort("status")
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >
                  Status ↕
                </th>

                <th>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center", padding: "30px" }}>
                    Loading departments...
                  </td>
                </tr>
              ) : currentDepartments.length > 0 ? (
                currentDepartments.map(
                  (department) => (
                    <tr
                      key={
                        department.code
                      }
                    >
                      <td>
                        <strong>
                          {department.code}
                        </strong>
                      </td>

                      <td>
                        {department.name}
                      </td>

                      <td>
                        {department.school?.name || "Not Assigned"}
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
                          className={
                            department.status ===
                            "Active"
                              ? "status-active"
                              : "status-inactive"
                          }
                        >
                          {
                            department.status
                          }
                        </span>
                      </td>

                      <td>
                        <div className="action-buttons">

                          <button
                            className="view-button"
                            onClick={() =>
                              setSelectedDepartment(
                                department
                              )
                            }
                          >
                            View
                          </button>

                          <button
                            className="edit-button"
                            onClick={() =>
                              setEditDepartment(
                                department
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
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
                      textAlign:
                        "center",
                      padding: "30px",
                    }}
                  >
                    No departments found.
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
              disabled={
                currentPage === 1
              }
              onClick={() =>
                setCurrentPage(
                  currentPage - 1
                )
              }
            >
              Previous
            </button>

            <span>
              Page {currentPage} of{" "}
              {totalPages}
            </span>

            <button
              className="secondary-button"
              disabled={
                currentPage ===
                totalPages
              }
              onClick={() =>
                setCurrentPage(
                  currentPage + 1
                )
              }
            >
              Next
            </button>

          </div>
        )}
      </div>

      {/* Add Department Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-header">
              <h2>
                Add Department
              </h2>

              <button
                className="modal-close"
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

              <div className="form-group">
                <label>
                  Department Code
                </label>

                <input
                  name="departmentCode"
                  placeholder="e.g. CSE"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Department Name
                </label>

                <input
                  name="departmentName"
                  placeholder="Department name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="school">Select School</label>
                <select
                  id="school"
                  name="school"
                  defaultValue=""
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
                <label>
                  HOD Name
                </label>

                <input
                  name="hodName"
                  placeholder="HOD name"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  HOD Email
                </label>

                <input
                  type="email"
                  name="hodEmail"
                  placeholder="hod@university.edu"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Contact Number
                </label>

                <input
                  name="contactNumber"
                  placeholder="9876543210"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Established Year
                </label>

                <input
                  type="number"
                  name="establishedYear"
                  placeholder="2020"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Description
                </label>

                <textarea
                  name="description"
                  placeholder="Department description"
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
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
          <div className="modal">

            <div className="modal-header">
              <h2>
                Department Details
              </h2>

              <button
                className="modal-close"
                onClick={() =>
                  setSelectedDepartment(
                    null
                  )
                }
              >
                ×
              </button>
            </div>

            <div className="department-details">

              <p>
                <strong>
                  Department Code:
                </strong>{" "}
                {
                  selectedDepartment.code
                }
              </p>

              <p>
                <strong>
                  Department Name:
                </strong>{" "}
                {
                  selectedDepartment.name
                }
              </p>

              <p>
                <strong>
                  School:
                </strong>{" "}
                {
                  selectedDepartment.school?.name ||
                  "Not Assigned"
                }
              </p>

              <p>
                <strong>
                  HOD:
                </strong>{" "}
                {
                  selectedDepartment.hod
                }
              </p>

              <p>
                <strong>
                  HOD Email:
                </strong>{" "}
                {
                  selectedDepartment.hodEmail
                }
              </p>

              <p>
                <strong>
                  Contact:
                </strong>{" "}
                {
                  selectedDepartment.contact
                }
              </p>

              <p>
                <strong>
                  Established:
                </strong>{" "}
                {
                  selectedDepartment.establishedYear
                }
              </p>

              <p>
                <strong>
                  Faculty:
                </strong>{" "}
                {
                  selectedDepartment.faculty
                }
              </p>

              <p>
                <strong>
                  Students:
                </strong>{" "}
                {
                  selectedDepartment.students
                }
              </p>

              <p>
                <strong>
                  Status:
                </strong>{" "}
                {
                  selectedDepartment.status
                }
              </p>

              <p>
                <strong>
                  Description:
                </strong>{" "}
                {
                  selectedDepartment.description
                }
              </p>

            </div>

            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() =>
                  setSelectedDepartment(
                    null
                  )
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
          <div className="modal">

            <div className="modal-header">
              <h2>
                Edit Department
              </h2>

              <button
                className="modal-close"
                onClick={() =>
                  setEditDepartment(null)
                }
              >
                ×
              </button>
            </div>

            <form
              onSubmit={
                handleEditDepartment
              }
            >

              <div className="form-group">
                <label>
                  Department Code
                </label>

                <input
                  name="departmentCode"
                  defaultValue={editDepartment.code}
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Department Name
                </label>

                <input
                  name="departmentName"
                  defaultValue={
                    editDepartment.name
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Select School
                </label>

                <select
                  name="school"
                  defaultValue={
                    editDepartment.school?._id ||
                    editDepartment.school ||
                    ""
                  }
                  required
                >
                  <option value="">
                    Select School
                  </option>

                  {schools
                    .filter(
                      (school) => school.status === "Active"
                    )
                    .map((school) => (
                      <option
                        key={school._id}
                        value={school._id}
                      >
                        {school.name} ({school.code})
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  HOD Name
                </label>

                <input
                  name="hodName"
                  defaultValue={
                    editDepartment.hod
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  HOD Email
                </label>

                <input
                  type="email"
                  name="hodEmail"
                  defaultValue={
                    editDepartment.hodEmail
                  }
                />
              </div>

              <div className="form-group">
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

              <div className="form-group">
                <label>
                  Established Year
                </label>

                <input
                  type="number"
                  name="establishedYear"
                  defaultValue={
                    editDepartment.establishedYear
                  }
                />
              </div>

              <div className="form-group">
                <label>
                  Status
                </label>

                <select
                  name="status"
                  defaultValue={
                    editDepartment.status
                  }
                >
                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label>
                  Description
                </label>

                <textarea
                  name="description"
                  defaultValue={
                    editDepartment.description
                  }
                  rows="3"
                />
              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    setEditDepartment(
                      null
                    )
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

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={
          !!deleteDepartment
        }
        title="Delete Department"
        message={
          deleteDepartment
            ? `Are you sure you want to delete ${deleteDepartment.name}?`
            : ""
        }
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={
          confirmDeleteDepartment
        }
        onCancel={() =>
          setDeleteDepartment(null)
        }
        danger={true}
      />

    </div>
  );
}

export default Departments;