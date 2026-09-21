import { useState } from "react";
import { useToast } from "../context/ToastContext";

function Fees() {
  const { showToast } = useToast();
  const [showModal, setShowModal] = useState(false);
  const [selectedFee, setSelectedFee] = useState(null);
  const [editFee, setEditFee] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [feeTypeFilter, setFeeTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const feesPerPage = 5;

  const [feeData, setFeeData] = useState([
    {
      id: "FEE001",
      studentId: "SU2026001",
      student: "Aarav Sharma",
      department: "CSE",
      semester: "5",
      feeType: "Tuition Fee",
      total: 85000,
      paid: 85000,
      pending: 0,
      paymentMode: "Online Payment",
      transactionId: "TXN20260001",
      date: "2026-08-10",
      status: "Paid",
      remarks: "Full tuition fee paid",
    },
    {
      id: "FEE002",
      studentId: "SU2026002",
      student: "Priya Verma",
      department: "IT",
      semester: "5",
      feeType: "Tuition Fee",
      total: 85000,
      paid: 60000,
      pending: 25000,
      paymentMode: "UPI",
      transactionId: "TXN20260002",
      date: "2026-08-18",
      status: "Partial",
      remarks: "Remaining amount due",
    },
    {
      id: "FEE003",
      studentId: "SU2026003",
      student: "Rahul Kumar",
      department: "CSE",
      semester: "5",
      feeType: "Tuition Fee",
      total: 85000,
      paid: 40000,
      pending: 45000,
      paymentMode: "Bank Transfer",
      transactionId: "TXN20260003",
      date: "2026-08-25",
      status: "Partial",
      remarks: "Second installment pending",
    },
    {
      id: "FEE004",
      studentId: "SU2026004",
      student: "Ananya Singh",
      department: "CSE",
      semester: "5",
      feeType: "Examination Fee",
      total: 5000,
      paid: 5000,
      pending: 0,
      paymentMode: "Card",
      transactionId: "TXN20260004",
      date: "2026-09-01",
      status: "Paid",
      remarks: "Examination fee paid",
    },
  ]);

  // Calculate Payment Status
  const calculateStatus = (total, paid) => {
    if (paid >= total) return "Paid";
    if (paid > 0) return "Partial";
    return "Pending";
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
  const filteredFees = feeData.filter((fee) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      fee.id.toLowerCase().includes(searchText) ||
      fee.studentId.toLowerCase().includes(searchText) ||
      fee.student.toLowerCase().includes(searchText);

    const matchesDepartment =
      departmentFilter === "" ||
      fee.department === departmentFilter;

    const matchesFeeType =
      feeTypeFilter === "" ||
      fee.feeType === feeTypeFilter;

    const matchesStatus =
      statusFilter === "" ||
      fee.status === statusFilter;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesFeeType &&
      matchesStatus
    );
  });

  // Summary
  const totalCollected = filteredFees.reduce(
    (total, item) => total + item.paid,
    0
  );

  const totalPending = filteredFees.reduce(
    (total, item) => total + item.pending,
    0
  );

  const paidRecords = filteredFees.filter(
    (item) => item.status === "Paid"
  ).length;

  // Pagination
  const totalPages = Math.ceil(
    filteredFees.length / feesPerPage
  );

  const startIndex =
    (currentPage - 1) * feesPerPage;

  const currentFees = filteredFees.slice(
    startIndex,
    startIndex + feesPerPage
  );

  // Add Payment
  const handleAddPayment = (e) => {
    e.preventDefault();

    const form = e.target;

    const total = Number(form.totalFee.value);
    const paid = Number(form.paidAmount.value);

    if (paid > total) {
      alert("Paid amount cannot be greater than total fee.");
      return;
    }

    const pending = total - paid;

    const newFee = {
      id: `FEE${String(feeData.length + 1).padStart(3, "0")}`,
      studentId: form.studentId.value,
      student: form.student.value,
      department: form.department.value,
      semester: form.semester.value,
      feeType: form.feeType.value,
      total,
      paid,
      pending,
      paymentMode: form.paymentMode.value,
      transactionId:
        form.transactionId.value || "Not Available",
      date: form.paymentDate.value,
      status: calculateStatus(total, paid),
      remarks: form.remarks.value || "No remarks",
    };

    setFeeData((prev) => [...prev, newFee]);

    setCurrentPage(1);
    setShowModal(false);

    alert("Fee payment recorded successfully!");
  };

  // Delete Payment
  const handleDelete = (fee) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete fee record ${fee.id}?`
    );

    if (confirmDelete) {
      setFeeData((prev) =>
        prev.filter((item) => item.id !== fee.id)
      );

      setSelectedFee(null);

      showToast("Fee record deleted successfully!", "success");
    }
  };

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setDepartmentFilter("");
    setFeeTypeFilter("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  // Update Payment
  const handleUpdatePayment = (e) => {
    e.preventDefault();

    const form = e.target;

    const total = Number(form.totalFee.value);
    const paid = Number(form.paidAmount.value);

    if (paid > total) {
      alert("Paid amount cannot be greater than total fee.");
      return;
    }

    const pending = total - paid;

    const updatedFee = {
      ...editFee,
      student: form.student.value,
      department: form.department.value,
      semester: form.semester.value,
      feeType: form.feeType.value,
      total,
      paid,
      pending,
      paymentMode: form.paymentMode.value,
      transactionId:
        form.transactionId.value || "Not Available",
      date: form.paymentDate.value,
      status: calculateStatus(total, paid),
      remarks: form.remarks.value,
    };

    setFeeData((prev) =>
      prev.map((item) =>
        item.id === editFee.id
          ? updatedFee
          : item
      )
    );

    setEditFee(null);

    alert("Fee record updated successfully!");
  };

  return (
    <div className="fees-page">

      {/* Page Header */}
      <div className="page-header">

        <div>
          <h1>Fees Management</h1>

          <p>
            Manage student fees, payments and pending dues
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowModal(true)}
        >
          + Add Fee Payment
        </button>

      </div>

      {/* Filters */}
      <div className="student-toolbar">

        <input
          type="text"
          className="search-input"
          placeholder="Search fee ID, student or ID..."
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
          value={feeTypeFilter}
          onChange={(e) => {
            setFeeTypeFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Fee Types
          </option>

          <option value="Tuition Fee">
            Tuition Fee
          </option>

          <option value="Examination Fee">
            Examination Fee
          </option>

          <option value="Hostel Fee">
            Hostel Fee
          </option>

          <option value="Transport Fee">
            Transport Fee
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

          <option value="Paid">Paid</option>
          <option value="Partial">Partial</option>
          <option value="Pending">Pending</option>
        </select>

        {(search ||
          departmentFilter ||
          feeTypeFilter ||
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
          <span>Total Fee Records</span>
          <strong>
            {filteredFees.length}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Total Collected</span>

          <strong>
            ₹{totalCollected.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Total Pending</span>

          <strong>
            ₹{totalPending.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="attendance-summary-card">
          <span>Paid Records</span>

          <strong>
            {paidRecords}
          </strong>
        </div>

      </div>

      {/* Fee Table */}
      <div className="student-table-card">

        <div className="table-header">

          <div>
            <h2>Fee Records</h2>

            <p>
              {filteredFees.length} payment records found
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={() =>
              alert("Fee report generated successfully!")
            }
          >
            Generate Report
          </button>

        </div>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Fee ID</th>
                <th>Student</th>
                <th>Fee Type</th>
                <th>Total Fee</th>
                <th>Paid</th>
                <th>Pending</th>
                <th>Status</th>
                <th>Payment Date</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {currentFees.length > 0 ? (
                currentFees.map((fee) => (

                  <tr key={fee.id}>

                    <td>
                      <strong>{fee.id}</strong>
                    </td>

                    <td>

                      <div className="student-name">

                        <div className="student-avatar">
                          {fee.student.charAt(0)}
                        </div>

                        <div>
                          <strong>
                            {fee.student}
                          </strong>

                          <small>
                            {fee.studentId}
                          </small>
                        </div>

                      </div>

                    </td>

                    <td>
                      {fee.feeType}
                    </td>

                    <td>
                      ₹{fee.total.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <strong>
                        ₹{fee.paid.toLocaleString("en-IN")}
                      </strong>
                    </td>

                    <td>
                      ₹{fee.pending.toLocaleString("en-IN")}
                    </td>

                    <td>

                      <span
                        className={`status ${
                          fee.status === "Paid"
                            ? "active"
                            : fee.status === "Partial"
                            ? "completed"
                            : "inactive"
                        }`}
                      >
                        {fee.status}
                      </span>

                    </td>

                    <td>
                      {formatDate(fee.date)}
                    </td>

                    <td>

                      <div className="action-buttons">

                        <button
                          onClick={() =>
                            setSelectedFee(fee)
                          }
                        >
                          View
                        </button>

                        <button
                          onClick={() =>
                            setEditFee(fee)
                          }
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(fee)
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
                    colSpan="9"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "#6b7280",
                    }}
                  >
                    No fee records found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredFees.length > 0 && (
          <div className="pagination">

            <div className="pagination-info">

              Showing{" "}
              <strong>
                {startIndex + 1}
              </strong>

              {" - "}

              <strong>
                {Math.min(
                  startIndex + feesPerPage,
                  filteredFees.length
                )}
              </strong>

              {" of "}

              <strong>
                {filteredFees.length}
              </strong>

              {" records"}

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

      {/* Add Fee Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Add Fee Payment</h2>

                <p>
                  Record a student fee payment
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

            <form onSubmit={handleAddPayment}>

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
                  <label>Fee Type *</label>

                  <select
                    name="feeType"
                    required
                  >
                    <option value="">
                      Select Fee Type
                    </option>

                    <option value="Tuition Fee">
                      Tuition Fee
                    </option>

                    <option value="Examination Fee">
                      Examination Fee
                    </option>

                    <option value="Hostel Fee">
                      Hostel Fee
                    </option>

                    <option value="Transport Fee">
                      Transport Fee
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Total Fee *</label>

                  <input
                    name="totalFee"
                    type="number"
                    placeholder="Enter total fee"
                    min="0"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Paid Amount *</label>

                  <input
                    name="paidAmount"
                    type="number"
                    placeholder="Enter paid amount"
                    min="0"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Payment Mode *</label>

                  <select
                    name="paymentMode"
                    required
                  >
                    <option value="">
                      Select Payment Mode
                    </option>

                    <option value="Online Payment">
                      Online Payment
                    </option>

                    <option value="UPI">
                      UPI
                    </option>

                    <option value="Card">
                      Debit/Credit Card
                    </option>

                    <option value="Cash">
                      Cash
                    </option>

                    <option value="Bank Transfer">
                      Bank Transfer
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Payment Date *</label>

                  <input
                    name="paymentDate"
                    type="date"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Transaction ID</label>

                  <input
                    name="transactionId"
                    placeholder="Enter transaction ID"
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
                  Save Payment
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* View Fee Details */}
      {selectedFee && (
        <div className="modal-overlay">

          <div className="student-details-modal">

            <div className="modal-header">

              <div>
                <h2>Fee Payment Details</h2>

                <p>
                  Complete payment information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setSelectedFee(null)
                }
              >
                ×
              </button>

            </div>

            <div className="student-profile-header">

              <div className="large-student-avatar">
                ₹
              </div>

              <div className="student-profile-info">

                <h3>
                  {selectedFee.student}
                </h3>

                <p>
                  Student ID{" "}
                  <strong>
                    {selectedFee.studentId}
                  </strong>
                </p>

                <span
                  className={`status ${
                    selectedFee.status === "Paid"
                      ? "active"
                      : selectedFee.status === "Partial"
                      ? "completed"
                      : "inactive"
                  }`}
                >
                  {selectedFee.status}
                </span>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Fee Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Fee ID</span>
                  <strong>
                    {selectedFee.id}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Fee Type</span>
                  <strong>
                    {selectedFee.feeType}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Department</span>
                  <strong>
                    {selectedFee.department}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Semester</span>
                  <strong>
                    {selectedFee.semester}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Payment Information</h3>
              </div>

              <div className="student-details-grid">

                <div className="detail-item">
                  <span>Total Fee</span>
                  <strong>
                    ₹{selectedFee.total.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Paid Amount</span>
                  <strong>
                    ₹{selectedFee.paid.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Pending Amount</span>
                  <strong>
                    ₹{selectedFee.pending.toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Payment Mode</span>
                  <strong>
                    {selectedFee.paymentMode}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Transaction ID</span>
                  <strong>
                    {selectedFee.transactionId}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>Payment Date</span>
                  <strong>
                    {formatDate(selectedFee.date)}
                  </strong>
                </div>

              </div>

            </div>

            <div className="details-section">

              <div className="details-section-title">
                <h3>Remarks</h3>
              </div>

              <div className="detail-item">
                <strong>
                  {selectedFee.remarks || "No remarks"}
                </strong>
              </div>

            </div>

            <div className="modal-actions">

              <button
                className="cancel-button"
                onClick={() =>
                  setSelectedFee(null)
                }
              >
                Close
              </button>

              <button
                className="primary-button"
                onClick={() => {
                  setEditFee(selectedFee);
                  setSelectedFee(null);
                }}
              >
                Edit Payment
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Edit Fee Modal */}
      {editFee && (
        <div className="modal-overlay">

          <div className="student-modal">

            <div className="modal-header">

              <div>
                <h2>Edit Fee Payment</h2>

                <p>
                  Update payment information
                </p>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setEditFee(null)
                }
              >
                ×
              </button>

            </div>

            <form onSubmit={handleUpdatePayment}>

              <div className="form-grid">

                <div className="form-field">
                  <label>Fee ID</label>

                  <input
                    value={editFee.id}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Student ID</label>

                  <input
                    value={editFee.studentId}
                    disabled
                  />
                </div>

                <div className="form-field">
                  <label>Student Name *</label>

                  <input
                    name="student"
                    defaultValue={editFee.student}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Department *</label>

                  <select
                    name="department"
                    defaultValue={editFee.department}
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
                    defaultValue={editFee.semester}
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
                  <label>Fee Type *</label>

                  <select
                    name="feeType"
                    defaultValue={editFee.feeType}
                    required
                  >
                    <option value="Tuition Fee">
                      Tuition Fee
                    </option>

                    <option value="Examination Fee">
                      Examination Fee
                    </option>

                    <option value="Hostel Fee">
                      Hostel Fee
                    </option>

                    <option value="Transport Fee">
                      Transport Fee
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Total Fee *</label>

                  <input
                    name="totalFee"
                    type="number"
                    defaultValue={editFee.total}
                    min="0"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Paid Amount *</label>

                  <input
                    name="paidAmount"
                    type="number"
                    defaultValue={editFee.paid}
                    min="0"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Payment Mode *</label>

                  <select
                    name="paymentMode"
                    defaultValue={editFee.paymentMode}
                    required
                  >
                    <option value="Online Payment">
                      Online Payment
                    </option>

                    <option value="UPI">
                      UPI
                    </option>

                    <option value="Card">
                      Debit/Credit Card
                    </option>

                    <option value="Cash">
                      Cash
                    </option>

                    <option value="Bank Transfer">
                      Bank Transfer
                    </option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Payment Date *</label>

                  <input
                    name="paymentDate"
                    type="date"
                    defaultValue={editFee.date}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Transaction ID</label>

                  <input
                    name="transactionId"
                    defaultValue={editFee.transactionId}
                  />
                </div>

                <div className="form-field full-width">
                  <label>Remarks</label>

                  <textarea
                    name="remarks"
                    rows="3"
                    defaultValue={editFee.remarks}
                  ></textarea>
                </div>

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() =>
                    setEditFee(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Update Payment
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}

export default Fees;