import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Users() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editUser, setEditUser] = useState(null);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  const [userData, setUserData] = useState([
    {
      id: "USR001",
      name: "Admin User",
      email: "admin@university.edu",
      phone: "+91 9876543210",
      role: "Admin",
      department: "Administration",
      status: "Active",
      lastLogin: "2026-09-12 09:30 AM",
    },
    {
      id: "USR002",
      name: "Dr. Rajesh Kumar",
      email: "rajesh@university.edu",
      phone: "+91 9876543211",
      role: "HOD",
      department: "Computer Science",
      status: "Active",
      lastLogin: "2026-09-12 08:45 AM",
    },
    {
      id: "USR003",
      name: "Dr. Neha Singh",
      email: "neha@university.edu",
      phone: "+91 9876543212",
      role: "Faculty",
      department: "Computer Science",
      status: "Active",
      lastLogin: "2026-09-11 04:20 PM",
    },
    {
      id: "USR004",
      name: "Aman Verma",
      email: "aman@university.edu",
      phone: "+91 9876543213",
      role: "Student",
      department: "Computer Science",
      status: "Active",
      lastLogin: "2026-09-12 10:15 AM",
    },
    {
      id: "USR005",
      name: "Riya Sharma",
      email: "riya@university.edu",
      phone: "+91 9876543214",
      role: "Student",
      department: "Electronics",
      status: "Inactive",
      lastLogin: "2026-09-05 01:10 PM",
    },
  ]);

  // Role CSS
  const getRoleClass = (role) => {
    if (role === "Admin") return "admin";
    if (role === "HOD") return "hod";
    if (role === "Faculty") return "faculty";
    return "student";
  };

  // Search + Filters
  const filteredUsers = userData.filter((user) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      user.id.toLowerCase().includes(searchText) ||
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText);

    const matchesRole =
      roleFilter === "" ||
      user.role === roleFilter;

    const matchesDepartment =
      departmentFilter === "" ||
      user.department === departmentFilter;

    const matchesStatus =
      statusFilter === "" ||
      user.status === statusFilter;

    return (
      matchesSearch &&
      matchesRole &&
      matchesDepartment &&
      matchesStatus
    );
  });

  // Summary
  const adminCount = filteredUsers.filter(
    (user) => user.role === "Admin"
  ).length;

  const facultyHodCount = filteredUsers.filter(
    (user) =>
      user.role === "Faculty" ||
      user.role === "HOD"
  ).length;

  const studentCount = filteredUsers.filter(
    (user) => user.role === "Student"
  ).length;

  // Pagination
  const totalPages = Math.ceil(
    filteredUsers.length / usersPerPage
  );

  const startIndex =
    (currentPage - 1) * usersPerPage;

  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  // Add User
  const handleAddUser = (e) => {
    e.preventDefault();

    const form = e.target;

    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match.");
      return;
    }

    const newUser = {
      id: `USR${String(userData.length + 1).padStart(
        3,
        "0"
      )}`,
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value || "Not Available",
      role: form.role.value,
      department:
        form.department.value || "Administration",
      status: form.status.value,
      lastLogin: "Never",
    };

    setUserData((prev) => [...prev, newUser]);

    setCurrentPage(1);
    setShowModal(false);

    alert("User created successfully!");
  };

  // Update User
  const handleUpdateUser = (e) => {
    e.preventDefault();

    const form = e.target;

    const updatedUser = {
      ...editUser,
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      role: form.role.value,
      department: form.department.value,
      status: form.status.value,
    };

    setUserData((prev) =>
      prev.map((user) =>
        user.id === editUser.id
          ? updatedUser
          : user
      )
    );

    setEditUser(null);

    alert("User updated successfully!");
  };

  // Toggle Access
  const handleToggleAccess = (user) => {
    const newStatus =
      user.status === "Active"
        ? "Inactive"
        : "Active";

    setUserData((prev) =>
      prev.map((item) =>
        item.id === user.id
          ? { ...item, status: newStatus }
          : item
      )
    );

    if (selectedUser?.id === user.id) {
      setSelectedUser({
        ...user,
        status: newStatus,
      });
    }

    alert(
      `${user.name}'s account is now ${newStatus}.`
    );
  };

  // Delete User
  const handleDeleteUser = (user) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${user.name}?`
    );

    if (confirmDelete) {
      setUserData((prev) =>
        prev.filter(
          (item) => item.id !== user.id
        )
      );

      setSelectedUser(null);

      showToast("User deleted successfully!", "success");
    }
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setRoleFilter("");
    setDepartmentFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  return (
    <div className="users-page">

      {/* Page Header */}
      <div className="page-header">

        <div>
          <h1>User Management</h1>

          <p>
            Manage system users, roles and account access
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add User
        </button>

      </div>

      {/* Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search user by ID, name or email..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="filter-select"
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Roles
          </option>

          <option value="Admin">
            Admin
          </option>

          <option value="HOD">
            HOD
          </option>

          <option value="Faculty">
            Faculty
          </option>

          <option value="Student">
            Student
          </option>
        </select>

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

          <option value="Administration">
            Administration
          </option>

          <option value="Computer Science">
            Computer Science
          </option>

          <option value="Electronics">
            Electronics
          </option>

          <option value="Mechanical">
            Mechanical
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

          <option value="Active">
            Active
          </option>

          <option value="Inactive">
            Inactive
          </option>
        </select>

        {(search ||
          roleFilter ||
          departmentFilter ||
          statusFilter) && (
          <button
            className="secondary-button"
            onClick={resetFilters}
          >
            Clear
          </button>
        )}

      </div>

      {/* Summary */}
      <div className="attendance-summary">

        <div className="attendance-summary-card">
          <span>Total Users</span>
          <strong>
            {filteredUsers.length}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Admins</span>
          <strong>
            {adminCount}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Faculty & HOD</span>
          <strong>
            {facultyHodCount}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Students</span>
          <strong>
            {studentCount}
          </strong>
        </div>

      </div>

      {/* User Table */}
      <div className="student-table-card">

        <div className="table-header">

          <div>
            <h2>System Users</h2>

            <p>
              {filteredUsers.length} users found
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={() =>
              alert(
                "User report generated successfully!"
              )
            }
          >
            Generate Report
          </button>

        </div>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (

                  <tr key={user.id}>

                    <td>

                      <div className="student-name">

                        <div className="student-avatar">
                          {user.name.charAt(0)}
                        </div>

                        <div>

                          <strong>
                            {user.name}
                          </strong>

                          <div
                            style={{
                              fontSize: "11px",
                              color: "#6b7280",
                              marginTop: "3px",
                            }}
                          >
                            {user.id}
                          </div>

                        </div>

                      </div>

                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>

                      <span
                        className={`user-role ${getRoleClass(
                          user.role
                        )}`}
                      >
                        {user.role}
                      </span>

                    </td>

                    <td>
                      {user.department}
                    </td>

                    <td>

                      <span
                        className={`status ${
                          user.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {user.status}
                      </span>

                    </td>

                    <td>
                      {user.lastLogin}
                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            setSelectedUser(user)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            setEditUser(user)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleToggleAccess(user)
                          }
                        >
                          {user.status === "Active"
                            ? "Disable"
                            : "Enable"}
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
                    No users found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredUsers.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">

              Showing{" "}
              <strong>
                {startIndex + 1}
              </strong>

              {" - "}

              <strong>
                {Math.min(
                  startIndex + usersPerPage,
                  filteredUsers.length
                )}
              </strong>

              {" of "}

              <strong>
                {filteredUsers.length}
              </strong>

              {" users"}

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

      {/* Add User Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Add New User</h2>

                <p>
                  Create a system account and assign a role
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

            <form onSubmit={handleAddUser}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Full Name *</label>

                  <input
                    name="name"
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
                    placeholder="user@university.edu"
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
                  <label>Role *</label>

                  <select
                    name="role"
                    required
                  >
                    <option value="">
                      Select Role
                    </option>

                    <option value="Admin">
                      Admin
                    </option>

                    <option value="HOD">
                      HOD
                    </option>

                    <option value="Faculty">
                      Faculty
                    </option>

                    <option value="Student">
                      Student
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Department</label>

                  <select name="department">
                    <option value="">
                      Select Department
                    </option>

                    <option value="Administration">
                      Administration
                    </option>

                    <option value="Computer Science">
                      Computer Science
                    </option>

                    <option value="Electronics">
                      Electronics
                    </option>

                    <option value="Mechanical">
                      Mechanical
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Account Status</label>

                  <select
                    name="status"
                    defaultValue="Active"
                  >
                    <option value="Active">
                      Active
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Password *</label>

                  <input
                    name="password"
                    type="password"
                    placeholder="Create password"
                    minLength="6"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Confirm Password *</label>

                  <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm password"
                    minLength="6"
                    required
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
                  Create User
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View User Modal */}
      {selectedUser && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">

              <div>
                <h2>User Details</h2>

                <p>
                  Complete account information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedUser(null)
                }
              >
                ×
              </button>

            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                {selectedUser.name
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedUser.name}
                </h3>

                <p>
                  User ID{" "}
                  <strong>
                    {selectedUser.id}
                  </strong>
                </p>

                <span
                  className={`status ${
                    selectedUser.status === "Active"
                      ? "active"
                      : "inactive"
                  }`}
                >
                  {selectedUser.status}
                </span>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Account Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>User ID</span>
                  <strong>
                    {selectedUser.id}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Role</span>
                  <strong>
                    {selectedUser.role}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Email Address</span>
                  <strong>
                    {selectedUser.email}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Phone Number</span>
                  <strong>
                    {selectedUser.phone}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Department</span>
                  <strong>
                    {selectedUser.department}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Account Status</span>
                  <strong>
                    {selectedUser.status}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Access Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Last Login</span>
                  <strong>
                    {selectedUser.lastLogin}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Access Level</span>
                  <strong>
                    {selectedUser.role}
                  </strong>
                </div>

              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedUser(null)
                }
              >
                Close
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setEditUser(selectedUser);
                  setSelectedUser(null);
                }}
              >
                Edit User
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit User Modal */}
      {editUser && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit User</h2>

                <p>
                  Update account information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditUser(null)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleUpdateUser}>

              <div className="form-grid">

                <div className="form-field">
                  <label>User ID</label>

                  <input
                    value={editUser.id}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Full Name *</label>

                  <input
                    name="name"
                    defaultValue={editUser.name}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Email Address *</label>

                  <input
                    name="email"
                    type="email"
                    defaultValue={editUser.email}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Phone Number</label>

                  <input
                    name="phone"
                    defaultValue={editUser.phone}
                  />
                </div>

                <div className="form-field">
                  <label>Role *</label>

                  <select
                    name="role"
                    defaultValue={editUser.role}
                    required
                  >
                    <option value="Admin">
                      Admin
                    </option>

                    <option value="HOD">
                      HOD
                    </option>

                    <option value="Faculty">
                      Faculty
                    </option>

                    <option value="Student">
                      Student
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Department</label>

                  <select
                    name="department"
                    defaultValue={editUser.department}
                  >
                    <option value="Administration">
                      Administration
                    </option>

                    <option value="Computer Science">
                      Computer Science
                    </option>

                    <option value="Electronics">
                      Electronics
                    </option>

                    <option value="Mechanical">
                      Mechanical
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Account Status</label>

                  <select
                    name="status"
                    defaultValue={editUser.status}
                  >
                    <option value="Active">
                      Active
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>
                  </select>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditUser(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update User
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Users;